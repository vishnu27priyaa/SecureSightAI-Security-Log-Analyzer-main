import os
import joblib
import shap
import pandas as pd
from backend.preprocessing.cicids import load_cicids_dataset

MODEL_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "saved_models")


def explain_network_model(model_type: str = "xgboost"):
    model_path = os.path.join(MODEL_DIR, f"network_{model_type}.joblib")
    model = joblib.load(model_path)
    path = os.path.join(os.path.dirname(__file__), "..", "..", "datasets", "cicids.csv")
    X, y = load_cicids_dataset(path)
    explainer = shap.Explainer(model, X)
    shap_values = explainer(X)
    return {
        "feature_importance": dict(zip(X.columns.tolist(), list(abs(shap_values.values).mean(axis=0)))),
        "summary_values": shap_values.values.tolist()[:5],
        "waterfall_expected_value": float(shap_values.base_values[0]),
        "feature_names": X.columns.tolist()
    }
