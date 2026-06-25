from fastapi import APIRouter, File, UploadFile, HTTPException
from backend.models.network_model import load_network_model
from backend.models.anomaly_model import load_anomaly_model
from backend.preprocessing.cicids import preprocess_cicids_for_prediction
from backend.preprocessing.hdfs import preprocess_hdfs_for_prediction
import os
import pandas as pd

router = APIRouter()

@router.post("/network-threat")
async def predict_network_threat(file: UploadFile = File(...), model_type: str = "xgboost"):
    contents = await file.read()
    local_path = os.path.join(os.path.dirname(__file__), "..", "..", "datasets", file.filename)
    with open(local_path, "wb") as f:
        f.write(contents)

    df = pd.read_csv(local_path)
    X = preprocess_cicids_for_prediction(df)
    model = load_network_model(model_type)
    predictions = model.predict(X)
    scores = model.predict_proba(X)[:, 1] if hasattr(model, "predict_proba") else model.decision_function(X)

    output = []
    for idx, row in df.iterrows():
        output.append({
            "src_ip": row.get("Source IP", "unknown"),
            "dst_ip": row.get("Destination IP", "unknown"),
            "attack_type": "Intrusion" if predictions[idx] == 1 else "Normal",
            "confidence": float(scores[idx]),
            "severity": "High" if scores[idx] > 0.75 else "Medium" if scores[idx] > 0.4 else "Low"
        })

    return {"predictions": output}

@router.post("/log-anomaly")
async def predict_log_anomaly(file: UploadFile = File(...)):
    contents = await file.read()
    local_path = os.path.join(os.path.dirname(__file__), "..", "..", "datasets", file.filename)
    with open(local_path, "wb") as f:
        f.write(contents)

    logs, features = preprocess_hdfs_for_prediction(local_path)
    model = load_anomaly_model()
    scores = model.decision_function(features)
    predictions = model.predict(features)

    output = []
    for idx, log in enumerate(logs):
        status = "Normal" if predictions[idx] == 1 else "Critical"
        output.append({
            "log_template": log["template"],
            "frequency": log["event_count"],
            "anomaly_score": float(scores[idx]),
            "status": status
        })

    return {"results": output}
