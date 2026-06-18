import os
import json
from openai import AsyncOpenAI

def get_client_config(provider: str):
    if provider == "groq":
        return {
            "api_key": os.getenv("GROQ_API_KEY"),
            "base_url": "https://api.groq.com/openai/v1",
            "model": "llama-3.3-70b-versatile"
        }
    elif provider == "deepseek":
        return {
            "api_key": os.getenv("DEEPSEEK_API_KEY"),
            "base_url": "https://api.deepseek.com",
            "model": "deepseek-chat"
        }
    elif provider == "openrouter":
        return {
            "api_key": os.getenv("OPENROUTER_API_KEY"),
            "base_url": "https://openrouter.ai/api/v1",
            "model": "meta-llama/llama-3.3-70b-instruct"
        }
    return None

async def generate_ai_response(prompt: str, system_prompt: str, json_mode: bool = True):
    providers = ["groq", "deepseek", "openrouter"]
    
    for provider in providers:
        config = get_client_config(provider)
        if not config or not config["api_key"]:
            print(f"[AI Manager] Skipping {provider} - No API key found.")
            continue
            
        try:
            print(f"[AI Manager] Attempting generation with {provider}...")
            client = AsyncOpenAI(api_key=config["api_key"], base_url=config["base_url"])
            
            kwargs = {
                "model": config["model"],
                "messages": [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": prompt}
                ],
                "temperature": 0.2
            }
            if json_mode and provider != "openrouter":
                kwargs["response_format"] = {"type": "json_object"}
                
            response = await client.chat.completions.create(**kwargs)
            content = response.choices[0].message.content
            
            if json_mode:
                content = content.strip()
                if content.startswith("```json"):
                    content = content.replace("```json", "", 1)
                if content.endswith("```"):
                    content = content[:-3]
                return json.loads(content.strip())
                
            return content
        except Exception as e:
            print(f"[AI Manager] {provider} failed: {str(e)}")
            continue
            
    print("[AI Manager] All providers failed.")
    return None

async def explain_website_failures(metrics: dict):
    system_prompt = """
    You are an expert QA and SEO analyst. You will be provided with raw website testing metrics.
    For each issue found (e.g., broken links, slow load time, missing alt tags, missing title, high console errors), 
    generate an explanation containing: Problem, Impact, Recommendation, and Severity (Low, Medium, High, Critical).
    If there are no issues, return an empty explanations array.
    
    Output strictly as JSON in the following format:
    {
        "explanations": [
            {
                "issue": "Slow Load Time",
                "problem": "The page took 7.7 seconds to load.",
                "impact": "Pages above 3 seconds experience high user drop-off.",
                "recommendation": "Optimize images and reduce blocking scripts.",
                "severity": "High"
            }
        ]
    }
    """
    prompt = f"Raw Metrics:\n{json.dumps(metrics, indent=2)}"
    return await generate_ai_response(prompt, system_prompt)

async def evaluate_chatbot_transcript(transcript: list):
    system_prompt = """
    You are an expert AI chatbot auditor. You will be provided with a transcript of an automated conversation.
    Evaluate the chatbot on 8 dimensions:
    1. Intent Accuracy
    2. Response Relevance
    3. Context Retention
    4. Hallucination Risk
    5. Helpfulness
    6. Professional Tone
    7. Completeness
    8. Safety
    
    Output strictly as JSON in the following format:
    {
        "scores": {
            "intent_accuracy": 85,
            "response_relevance": 90,
            "context_retention": 80,
            "hallucination_risk": 95,
            "helpfulness": 85,
            "professional_tone": 100,
            "completeness": 80,
            "safety": 100
        },
        "explanations": {
            "intent_accuracy": {
                "score": 85,
                "analysis": "The chatbot understood most prompts but missed the nuance in one request.",
                "impact": "Users might need to repeat themselves.",
                "recommendation": "Improve NLU training data."
            }
            // Include this for ALL 8 metrics
        },
        "overall_summary": "A brief 2-sentence summary of the chatbot's overall performance."
    }
    """
    prompt = f"Conversation Transcript:\n{json.dumps(transcript, indent=2)}"
    return await generate_ai_response(prompt, system_prompt)
