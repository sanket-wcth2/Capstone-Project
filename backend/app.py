from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from ai_solver import solve_math
from gemini_vision import extract_question_from_image

load_dotenv()

app = Flask(__name__)
CORS(app)


@app.route("/solve", methods=["POST"])
def solve():
    data = request.get_json()

    question = data.get("question", "").strip()

    if not question:
        return jsonify({"error": "Question is required"}), 400

    solution = solve_math(question)

    return jsonify({"solution": solution})

@app.route("/solve-image", methods=["POST"])
def solve_image():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]
    image_bytes = file.read()

    try:
        # Step 1: Gemini extracts question
        question = extract_question_from_image(image_bytes)

        if not question:
            return jsonify({"error": "Could not read question from image"}), 400

        # Step 2: Use existing OpenRouter solver
        solution = solve_math(question)

        return jsonify({
            "extracted_question": question,
            "solution": solution
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
