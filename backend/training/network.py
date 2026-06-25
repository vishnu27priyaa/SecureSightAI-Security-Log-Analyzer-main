import os
import joblib
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score, confusion_matrix
from backend.preprocessing.cicids import load_cicids_dataset

MODEL_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "saved_models")


def train_network_model(model_type: str = "xgboost"):
    path = os.path.join(os.path.dirname(__file__), "..", "..", "datasets", "cicids.csv")
    X, y = load_cicids_dataset(path)
    if y is None:
        raise ValueError("Label column not found in CICIDS dataset.")

    if model_type == "xgboost":
        model = XGBClassifier(use_label_encoder=False, eval_metric="logloss", verbosity=0)
    else:
        model = RandomForestClassifier(n_estimators=100, random_state=42)

    model.fit(X, y)
    predictions = model.predict(X)
    proba = model.predict_proba(X)[:, 1] if hasattr(model, "predict_proba") else model.decision_function(X)

    os.makedirs(MODEL_DIR, exist_ok=True)
    model_path = os.path.join(MODEL_DIR, f"network_{model_type}.joblib")
    joblib.dump(model, model_path)

    return {
        "accuracy": accuracy_score(y, predictions),
        "precision": precision_score(y, predictions, zero_division=0),
        "recall": recall_score(y, predictions, zero_division=0),
        "f1_score": f1_score(y, predictions, zero_division=0),
        "roc_auc": roc_auc_score(y, proba),
        "confusion_matrix": confusion_matrix(y, predictions).tolist()
    }
