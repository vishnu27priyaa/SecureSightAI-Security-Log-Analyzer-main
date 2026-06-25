from fastapi import APIRouter, HTTPException
from backend.training.network import train_network_model
from backend.training.anomaly import train_anomaly_model

router = APIRouter()

@router.post("/network-model")
def train_network_model_endpoint(model_type: str = "xgboost"):
    if model_type not in ["xgboost", "random_forest"]:
        raise HTTPException(status_code=400, detail="Unsupported model type")

    metrics = train_network_model(model_type)
    return {"model_type": model_type, "metrics": metrics}

@router.post("/anomaly-model")
def train_anomaly_model_endpoint():
    stats = train_anomaly_model()
    return {"status": "trained", "stats": stats}
