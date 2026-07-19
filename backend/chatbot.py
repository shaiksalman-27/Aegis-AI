import os
import json
import requests
from fastapi import APIRouter
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/interactions"


# ================= FALLBACK (used only if AI call fails) =================

def fallback_analysis(message):
    msg = message.lower()

    if any(w in msg for w in ["flood", "water", "rain"]):
        return {
            "emergency_type": "Flood",
            "severity": "High",
            "risk_score": 75,
            "action": "Move to higher ground and avoid flood water."
        }
    if any(w in msg for w in ["fire", "smoke", "burning"]):
        return {
            "emergency_type": "Fire",
            "severity": "Critical",
            "risk_score": 90,
            "action": "Evacuate immediately and contact fire services."
        }
    if any(w in msg for w in ["medical", "injury", "accident", "bleeding"]):
        return {
            "emergency_type": "Medical",
            "severity": "High",
            "risk_score": 80,
            "action": "Provide first aid and call an ambulance."
        }

    return {
        "emergency_type": "General",
        "severity": "Low",
        "risk_score": 20,
        "action": "Stay alert and monitor the situation."
    }


# ================= REAL AI ANALYSIS (Gemini) =================

def analyze_emergency(message):

    if not GEMINI_API_KEY:
        return fallback_analysis(message)

    prompt = f"""You are an emergency response AI for a crisis management platform called Aegis AI.

Analyze this message from a person reporting a possible emergency:
"{message}"

Classify it and respond with ONLY a JSON object (no extra text) in this exact shape:
{{
  "emergency_type": one of ["Flood", "Fire", "Medical", "Earthquake", "Accident", "General"],
  "severity": one of ["Low", "Medium", "High", "Critical"],
  "risk_score": integer from 0 to 100,
  "action": a short, clear, actionable safety instruction (2-4 sentences) specific to this situation
}}"""

    schema = {
        "type": "object",
        "properties": {
            "emergency_type": {"type": "string"},
            "severity": {"type": "string"},
            "risk_score": {"type": "integer"},
            "action": {"type": "string"}
        },
        "required": ["emergency_type", "severity", "risk_score", "action"]
    }

    try:
        response = requests.post(
            GEMINI_URL,
            headers={
                "x-goog-api-key": GEMINI_API_KEY,
                "Content-Type": "application/json"
            },
            json={
                "model": "gemini-3.5-flash",
                "input": prompt,
                "response_format": {
                    "type": "text",
                    "mime_type": "application/json",
                    "schema": schema
                }
            },
            timeout=15
        )

        data = response.json()

        output_text = None
        for step in data.get("steps", []):
            if step.get("type") == "model_output":
                for block in step.get("content", []):
                    if block.get("type") == "text":
                        output_text = block.get("text")

        if not output_text:
            return fallback_analysis(message)

        result = json.loads(output_text)

        return {
            "emergency_type": result.get("emergency_type", "General"),
            "severity": result.get("severity", "Low"),
            "risk_score": int(result.get("risk_score", 20)),
            "action": result.get("action", "Stay alert and monitor the situation.")
        }

    except Exception as e:
        print("Gemini AI error, using fallback:", e)
        return fallback_analysis(message)


# ================= CHAT API =================

@router.post("/chat")
def chat(message: str):

    analysis = analyze_emergency(message)

    response = f"""

🤖 Aegis AI Emergency Analysis


🚨 Emergency Type:

{analysis['emergency_type']}



⚠️ Severity:

{analysis['severity']}



📊 Risk Score:

{analysis['risk_score']}%



Recommended Action:

{analysis['action']}

"""

    return {

        "reply": response,

        "analysis": analysis

    }