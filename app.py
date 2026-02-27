from flask import Flask, render_template, request, jsonify
import pdfplumber
import json
import re

app = Flask(__name__)

# Load medical benchmark data
with open("medical_data.json") as f:
    medical_data = json.load(f)

# Load translations
with open("translations.json") as f:
    translations = json.load(f)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


# -------- PDF Upload & Analysis --------
@app.route("/analyze", methods=["POST"])
def analyze():
    file = request.files["file"]

    text = ""
    with pdfplumber.open(file) as pdf:
        for page in pdf.pages:
            text += page.extract_text()

    results = []
    detected_conditions = []

    for test in medical_data:
        pattern = rf"{test['name']}.*?(\d+)"
        match = re.search(pattern, text, re.IGNORECASE)

        if match:
            value = int(match.group(1))
            status = "Normal"

            if value < test["min"]:
                status = "Low"
            elif value > test["max"]:
                status = "High"
                detected_conditions.append(test["condition"])

            results.append({
                "name": test["name"],
                "value": value,
                "range": f"{test['min']} - {test['max']}",
                "status": status
            })

    summary = generate_summary(results)

    return jsonify({
        "results": results,
        "summary": summary,
        "conditions": detected_conditions
    })


# -------- Advice Section --------
@app.route("/advice", methods=["POST"])
def advice():
    condition = request.json["condition"]

    advice_data = {
        "High Cholesterol": {
            "do": ["Exercise daily", "Eat fruits & vegetables", "Drink more water"],
            "dont": ["Avoid fried food", "Avoid junk food"]
        },
        "High BP": {
            "do": ["Practice yoga", "Reduce salt intake"],
            "dont": ["Avoid stress", "Avoid salty foods"]
        }
    }

    return jsonify(advice_data.get(condition, {}))


# -------- Simple Summary Generator --------
def generate_summary(results):
    summary = "Lab Report Summary:\n"
    for r in results:
        summary += f"{r['name']} is {r['status']}.\n"
    return summary


if __name__ == "__main__":
    app.run(debug=True)