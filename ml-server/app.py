# ml-server/app.py

from flask import Flask, request, jsonify
import pickle, json, os
import numpy as np
from flask_cors import CORS
from collections import defaultdict
from tensorflow.keras.models import load_model
from utils.preprocess_disease import preprocess_image   # helper for image input

# ---------------------------------------------------------------------
# 🌱 INITIAL SETUP
# ---------------------------------------------------------------------

app = Flask(__name__)
CORS(app)  # enable CORS so Node.js frontend can access Flask API

# Define folders
MODELS_DIR = "models"
DATA_DIR = "data"

# ---------------------------------------------------------------------
# 🌾 LOAD CROP PREDICTION MODELS & METADATA
# ---------------------------------------------------------------------
# These models are trained using your existing crop prediction pipeline.

full_model = pickle.load(open(os.path.join(MODELS_DIR, "crop_model_full.pkl"), "rb"))
reduced_model = pickle.load(open(os.path.join(MODELS_DIR, "crop_model_reduced.pkl"), "rb"))
state_encoder = pickle.load(open(os.path.join(MODELS_DIR, "state_encoder.pkl"), "rb"))
district_encoder = pickle.load(open(os.path.join(MODELS_DIR, "district_encoder.pkl"), "rb"))
medians = json.load(open(os.path.join(MODELS_DIR, "medians.json"), "r"))
metadata = json.load(open(os.path.join(MODELS_DIR, "metadata.json"), "r"))

numeric_cols = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]

# ---------------------------------------------------------------------
# 🧩 HELPER FUNCTIONS FOR CROP PREDICTION
# ---------------------------------------------------------------------

def get_short_term_suggestions(state):
    """Return top short-term crop suggestions based on state popularity."""
    if state in metadata.get("state_top", {}):
        return metadata["state_top"][state][:3]
    return metadata.get("top_overall", [])[:3]


def prepare_numeric_features(input_json):
    """Validate numeric features and fill missing values with medians."""
    provided = {}
    for col in numeric_cols:
        if col in input_json and input_json[col] is not None:
            try:
                provided[col] = float(input_json[col])
            except:
                pass

    if len(provided) < 5:
        return None, f"Provide at least 5 numeric features among: {', '.join(numeric_cols)}"

    # Fill missing columns using medians
    features = []
    for col in numeric_cols:
        if col in provided:
            features.append(float(provided[col]))
        else:
            features.append(float(medians.get(col, 0)))

    return features, None


# ---------------------------------------------------------------------
# 🌾 API: CROP PREDICTION
# ---------------------------------------------------------------------

@app.route("/predict-crop", methods=["POST"])
def predict_crop():
    """
    POST request → JSON body with numeric + state/district info.
    Example:
    {
        "N": 40, "P": 30, "K": 50, "temperature": 25, "humidity": 60,
        "ph": 6.5, "rainfall": 100, "state": "Maharashtra", "district": "Pune"
    }
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "Invalid JSON body"}), 400

        # 1️⃣ Prepare numeric features
        num_features, err = prepare_numeric_features(data)
        if err:
            return jsonify({"error": err}), 400

        # 2️⃣ Determine whether to use full or reduced model
        state = data.get("state")
        district = data.get("district")
        explain_msgs = []
        use_full = False

        if state and district:
            try:
                state_enc = state_encoder.transform([str(state)])[0]
                district_enc = district_encoder.transform([str(district)])[0]
                use_full = True
            except Exception:
                explain_msgs.append("Unseen state/district — using reduced model.")
                use_full = False
        else:
            explain_msgs.append("State or district missing — using reduced model.")

        # 3️⃣ Make prediction
        if use_full:
            final = num_features + [int(state_enc), int(district_enc)]
            X = np.array(final).reshape(1, -1)
            probs = full_model.predict_proba(X)[0]
            classes = list(full_model.classes_)
        else:
            X = np.array(num_features).reshape(1, -1)
            probs = reduced_model.predict_proba(X)[0]
            classes = list(reduced_model.classes_)

        # 4️⃣ Top-3 predictions
        idxs = np.argsort(probs)[::-1][:3]
        preds = [{"crop": classes[i], "confidence": float(round(probs[i], 4))} for i in idxs]

        # 5️⃣ Short-term crop suggestions
        st_suggestions = get_short_term_suggestions(state) if state else metadata.get("top_overall", [])[:3]

        response = {
            "model_used": "full" if use_full else "reduced",
            "predictions": preds,
            "short_term_suggestions": st_suggestions,
            "explain": "; ".join(explain_msgs) if explain_msgs else "Predicted using available features."
        }

        return jsonify(response)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------------------------------------------------------------------
# 🌿 LOAD CROP DISEASE MODEL
# ---------------------------------------------------------------------

DISEASE_MODEL_PATH = os.path.join(MODELS_DIR, "crop_disease_model.keras")
CLASS_INDEX_PATH = os.path.join(MODELS_DIR, "class_indices.json")

# Load the disease detection model
try:
    disease_model = load_model(DISEASE_MODEL_PATH)
    with open(CLASS_INDEX_PATH, "r") as f:
        CLASS_INDICES = json.load(f)
    CLASS_NAMES = [CLASS_INDICES[str(i)] for i in range(len(CLASS_INDICES))]
    print(f"✅ Disease model loaded successfully with {len(CLASS_NAMES)} classes.")
except Exception as e:
    disease_model = None
    CLASS_NAMES = []
    print("⚠️ Disease model not loaded:", e)


# ---------------------------------------------------------------------
# 🌿 API: CROP DISEASE PREDICTION
# ---------------------------------------------------------------------

@app.route("/predict-disease", methods=["POST"])
def predict_disease():
    """
    POST request → form-data with 'image' file
    Example via Thunder Client:
    Key: image (type=File)
    """
    if disease_model is None:
        return jsonify({"error": "Disease model not loaded"}), 500

    if "image" not in request.files:
        return jsonify({"error": "No image file provided"}), 400

    try:
        file = request.files["image"]
        img_bytes = file.read()
        img_array = preprocess_image(img_bytes)

        preds = disease_model.predict(img_array)
        idx = int(np.argmax(preds[0]))
        confidence = float(np.max(preds[0]))

        return jsonify({
            "disease": CLASS_NAMES[idx],
            "confidence": round(confidence, 3),
            "suggestion": "Consult agricultural expert or use recommended pesticide."
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------------------------------------------------------------------
# 🚀 ROOT ROUTE
# ---------------------------------------------------------------------

@app.route("/")
def home():
    """Simple health check endpoint."""
    return jsonify({"message": "SmartCrop ML Server is running!"})


# ---------------------------------------------------------------------
# ⚙️ APP ENTRY POINT
# ---------------------------------------------------------------------

if __name__ == "__main__":
    # Run both crop & disease prediction services on same Flask server
    app.run(host="0.0.0.0", port=8000, debug=True)
