import os
import joblib
import pandas as pd
from sklearn.ensemble import IsolationForest
from backend.preprocessing.hdfs import preprocess_hdfs_for_prediction

MODEL_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "saved_models")


def train_anomaly_model():
    path = os.path.join(os.path.dirname(__file__), "..", "..", "datasets", "hdfs.log")
    _, features = preprocess_hdfs_for_prediction(path)

    model = IsolationForest(n_estimators=100, contamination=0.05, random_state=42)
    model.fit(features)

    os.makedirs(MODEL_DIR, exist_ok=True)
    model_path = os.path.join(MODEL_DIR, "anomaly_isolation_forest.joblib")
    joblib.dump(model, model_path)

    scores = model.decision_function(features)
    predictions = model.predict(features)
    anomalous = int((predictions == -1).sum())

    return {
        "total_events": len(features),
        "anomalies_detected": anomalous,
        "mean_score": float(scores.mean())
    }
