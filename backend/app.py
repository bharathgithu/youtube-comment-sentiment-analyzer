from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import pipeline

app = Flask(__name__)
CORS(app)

sentiment_pipeline = pipeline("sentiment-analysis")


@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.json
    comments = data["comments"]

    positive = negative = neutral = 0

    for comment in comments:
        result = sentiment_pipeline(comment[:512])[0]
        label = result["label"]

        if label == "POSITIVE":
            positive += 1
        elif label == "NEGATIVE":
            negative += 1
        else:
            neutral += 1

    return jsonify({
        "total": len(comments),
        "positive": positive,
        "negative": negative,
        "neutral": neutral
    })

if __name__ == "__main__":
    app.run(debug=True)

