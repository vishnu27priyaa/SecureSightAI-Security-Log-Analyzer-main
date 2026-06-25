import os
import joblib

MODEL_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "saved_models")


def load_network_model(model_type: str = "xgboost"):
    model_path = os.path.join(MODEL_DIR, f"network_{model_type}.joblib")
    if not os.path.exists(model_path):
        raise FileNotFoundError(f"Model not found: {model_path}")
    return joblib.load(model_path)
