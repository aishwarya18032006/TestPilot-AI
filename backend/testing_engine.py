from playwright.async_api import async_playwright
import time
import os
from bs4 import BeautifulSoup
import uuid

async def _playwright_worker(url: str, test_id: str, screenshot_path: str):
    import sys
    if sys.platform == "win32":
        asyncio.set_event_loop_policy(asyncio.WindowsProactorEventLoopPolicy())
    new_loop = asyncio.new_event_loop()
    asyncio.set_event_loop(new_loop)
    try:
        return await new_loop.create_task(_async_playwright_worker(url, test_id, screenshot_path))
    finally:
        new_loop.close()

async def _async_playwright_worker(url: str, test_id: str, screenshot_path: str):
    results = {
        "url": url,
        "health_score": 100,  # Starts at 100
        "status": "Passed",
        "broken_links": None,
        "load_time": None,
        "issues_found": 0,
        "screenshot_path": f"/screenshots/{test_id}.png",
        "images_checked": None,
        "forms_checked": None,
        "buttons_checked": None,
        "console_errors": None,
        "http_status": None,
        "seo_score": 100,
        "accessibility_score": 100,
        "details": []
    }
    start_time = time.time()
    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            print("[LOG] Playwright browser launched")
            page = await browser.new_page()
            
            # 1. Reachability & Load Time
            try:
                response = await page.goto(url, wait_until="domcontentloaded", timeout=15000)
                print(f"[LOG] URL opened: {url}")
                if response:
                    results["http_status"] = response.status
                    print(f"[LOG] HTTP status captured: {response.status}")
                if not response or not response.ok:
                    results["status"] = "Failed"
                    results["health_score"] -= 50
                    results["details"].append(f"Reachability Error: Status {response.status if response else 'Unknown'}")
            except Exception as e:
                results["status"] = "Failed"
                results["health_score"] = 0
                results["details"].append(f"Failed to reach URL: {str(e)}")
                await browser.close()
                return results
                
            # Capture load time
            results["load_time"] = round(time.time() - start_time, 2)
            if results["load_time"] > 3.0:
                results["health_score"] -= 10
                results["issues_found"] += 1
                results["details"].append(f"Slow load time: {results['load_time']}s")

            # 2. Console Error Detection
            console_errors = []
            page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
            
            # Wait for idle
            await page.wait_for_load_state("networkidle", timeout=10000)
            
            results["console_errors"] = len(console_errors)
            if console_errors:
                results["health_score"] -= min(len(console_errors) * 5, 20)
                results["issues_found"] += len(console_errors)
                results["details"].append(f"Found {len(console_errors)} console errors.")

            # Extract content for BS4 checks
            content = await page.content()
            soup = BeautifulSoup(content, 'html.parser')
            
            # 3. Broken Link Detection
            links = soup.find_all('a')
            empty_links = 0
            for link in links:
                href = link.get('href')
                if not href or href.strip() == '' or href == '#':
                    empty_links += 1
            
            results["broken_links"] = empty_links
            if empty_links > 0:
                results["health_score"] -= min(empty_links * 2, 20)
                results["issues_found"] += empty_links
                results["details"].append(f"Found {empty_links} empty or '#' links.")

            # 4. Image Validation & Accessibility
            images = soup.find_all('img')
            results["images_checked"] = len(images)
            print(f"[LOG] Images counted: {len(images)}")
            missing_alt = 0
            for img in images:
                if not img.get('alt'):
                    missing_alt += 1
                    
            if missing_alt > 0:
                results["health_score"] -= min(missing_alt * 2, 10)
                results["accessibility_score"] -= int((missing_alt / max(len(images), 1)) * 100)
                results["issues_found"] += missing_alt
                results["details"].append(f"Found {missing_alt} images missing 'alt' attributes.")
            results["accessibility_score"] = max(0, results["accessibility_score"])

            # 5 & 6. Form & Button Validation
            forms = soup.find_all('form')
            buttons = soup.find_all('button')
            results["forms_checked"] = len(forms)
            results["buttons_checked"] = len(buttons)
            print(f"[LOG] Forms counted: {len(forms)}")
            print(f"[LOG] Buttons counted: {len(buttons)}")
            if len(forms) == 0 and len(buttons) == 0:
                results["details"].append("No interactive forms or buttons found. May not require deep interaction testing.")
                
            # 7. SEO Basic Checks
            title = soup.title
            h1 = soup.find('h1')
            meta_desc = soup.find('meta', attrs={'name': 'description'})
            
            if not title:
                results["health_score"] -= 5
                results["seo_score"] -= 33
                results["issues_found"] += 1
                results["details"].append("Missing <title> tag.")
            if not h1:
                results["health_score"] -= 5
                results["seo_score"] -= 33
                results["issues_found"] += 1
                results["details"].append("Missing <h1> tag.")
            if not meta_desc:
                results["health_score"] -= 5
                results["seo_score"] -= 34
                results["issues_found"] += 1
                results["details"].append("Missing meta description.")
                
            results["seo_score"] = max(0, results["seo_score"])

            # Take Screenshot
            await page.screenshot(path=screenshot_path, full_page=True)
            print(f"[LOG] Screenshot saved: {screenshot_path}")
            
            await browser.close()
    except Exception as e:
        import traceback
        print(f"Playwright engine execution error:\n{traceback.format_exc()}")
        return {
            "success": False,
            "error": repr(e)
        }
        
    # Ensure score doesn't drop below 0
    results["health_score"] = max(0, results["health_score"])
    if results["health_score"] < 50:
        results["status"] = "Critical"
    elif results["health_score"] < 80:
        results["status"] = "Needs Work"

    return results

def _sync_wrapper(url: str, test_id: str, screenshot_path: str):
    import sys
    import asyncio
    if sys.platform == "win32":
        asyncio.set_event_loop_policy(asyncio.WindowsProactorEventLoopPolicy())
    new_loop = asyncio.new_event_loop()
    asyncio.set_event_loop(new_loop)
    try:
        return new_loop.run_until_complete(_async_playwright_worker(url, test_id, screenshot_path))
    finally:
        new_loop.close()

async def run_website_test(url: str):
    import asyncio
    screenshot_dir = os.path.join(os.getcwd(), "screenshots")
    os.makedirs(screenshot_dir, exist_ok=True)
    test_id = str(uuid.uuid4())
    screenshot_path = os.path.join(screenshot_dir, f"{test_id}.png")
    
    # Run playwright entirely in a background thread to prevent NotImplementedError
    return await asyncio.to_thread(_sync_wrapper, url, test_id, screenshot_path)
