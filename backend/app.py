from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.models import load_model
from PIL import Image
import numpy as np
import os

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "..", "alzheimer_model.h5")

print("Loading model from:", MODEL_PATH)
model = load_model(MODEL_PATH)

classes = ["Normal", "MCI", "Alzheimer"]

def preprocess_image(image):
    image = image.resize((128, 128))
    image = np.array(image) / 255.0
    image = np.expand_dims(image, axis=0)
    return image

@app.route("/predict", methods=["POST"])
def predict():
    print("🔵 Request received")

    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    image_file = request.files['image']
    image = Image.open(image_file).convert("RGB")
    img = preprocess_image(image)

    prediction = model.predict(img)
    result = classes[np.argmax(prediction)]

    print("✅ Prediction:", result)
    return jsonify({"prediction": result})

if __name__ == "__main__":
    # 🔥 IMPORTANT FIX
    app.run(host="127.0.0.1", port=5000, debug=False)
