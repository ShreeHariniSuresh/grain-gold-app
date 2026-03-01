import os
import yaml
import requests
from flask import Flask, request, jsonify
from flask_cors import CORS
from ultralytics import YOLO
from PIL import Image
from urllib.parse import unquote
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

# -------------------------------
# Flask Setup (ONLY ONCE)
# -------------------------------
app = Flask(__name__)
CORS(app)

# -------------------------------
# Load YOLO Model
# -------------------------------
pest_model = YOLO("models/best.pt")

# -------------------------------
# Load YAML Pest Data
# -------------------------------
with open("models/pests.yaml", "r", encoding="utf-8") as f:
    pests_data = yaml.safe_load(f)

print("✅ Pest YAML loaded successfully")

# -------------------------------
# HuggingFace OpenAI Client
# -------------------------------
client = OpenAI(
    base_url="https://router.huggingface.co/v1",
    api_key=os.getenv("HF_TOKEN"),
)

# -------------------------------
# Health Check
# -------------------------------
@app.route("/", methods=["GET"])
def health():
    return "Backend running ✅"

# -------------------------------
# Detect Pest
# -------------------------------
@app.route("/detect-pest", methods=["POST"])
def detect_pest():
    if "file" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["file"]

    try:
        img = Image.open(file.stream).convert("RGB")
        results = pest_model(img, conf=0.25)

        detections = []
        for box in results[0].boxes:
            pest_name = pest_model.names[int(box.cls)]
            confidence = float(box.conf)

            detections.append({
                "class": pest_name,
                "confidence": confidence
            })

        return jsonify({
            "results": [{"detections": detections}]
        })

    except Exception as e:
        print("❌ DETECTION ERROR:", e)
        return jsonify({"error": str(e)}), 500


# -------------------------------
# Pest Info
# -------------------------------
@app.route("/pest-info/<path:pest_name>", methods=["GET"])
def pest_info(pest_name):
    pest_name = unquote(pest_name).lower().strip()
    pest_name = pest_name.replace("_", " ")

    pest_info = pests_data.get(pest_name)

    if not pest_info:
        return jsonify({
            "cause": "Information not available.",
            "treatment": ["No data available."],
            "prevention": ["No data available."]
        })

    return jsonify(pest_info)


# -------------------------------
# Tamil Detection
# -------------------------------
def is_tamil(text: str) -> bool:
    return any("\u0B80" <= ch <= "\u0BFF" for ch in text)


# -------------------------------
# Chat API
# -------------------------------
@app.route("/api/chat", methods=["POST"])
def chat():
    try:
        data = request.json
        message = data.get("message", "")
        image_base64 = data.get("image")

        tamil = is_tamil(message)

        system_prompt = (
            "You are an expert AI farming assistant. "
            "Give clear, practical advice for farmers. "
            "Do NOT use tables or markdown. "
        )

        if tamil:
            system_prompt += "Reply fully in simple Tamil."
        else:
            system_prompt += "Reply in simple English."

        # IMAGE + TEXT
        if image_base64:
            completion = client.chat.completions.create(
                model="Qwen/Qwen2-VL-7B-Instruct",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {
                        "role": "user",
                        "content": [
                            {"type": "text", "text": message},
                            {
                                "type": "image_url",
                                "image_url": {
                                    "url": f"data:image/jpeg;base64,{image_base64}"
                                }
                            }
                        ]
                    }
                ],
                max_tokens=300,
                temperature=0.4,
            )
        else:
            completion = client.chat.completions.create(
                model="meta-llama/Meta-Llama-3-8B-Instruct",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": message}
                ],
                max_tokens=250,
                temperature=0.6,
            )

        # Remove accidental reasoning text if present
        reply = completion.choices[0].message.content
        if "Key points to cover:" in reply:
            reply = reply.split("Key points to cover:")[0].strip()
        return jsonify({"reply": reply})

    except Exception as e:
        print("CHAT ERROR:", e)
        return jsonify({
            "reply": "⚠️ சேவை தற்போது கிடைக்கவில்லை. பின்னர் முயற்சிக்கவும்."
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)