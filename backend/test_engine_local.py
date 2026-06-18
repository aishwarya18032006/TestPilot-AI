import asyncio
from testing_engine import run_website_test
import sys

if sys.platform == "win32":
    asyncio.set_event_loop_policy(asyncio.WindowsProactorEventLoopPolicy())

async def main():
    print("Running website test on http://example.com...")
    result = await run_website_test("http://example.com")
    print(result)

if __name__ == "__main__":
    asyncio.run(main())
