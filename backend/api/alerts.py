from fastapi import APIRouter

router = APIRouter()

@router.get("")
def get_alerts():
    return [
        {"alert_id": "A-1001", "event_type": "Suspicious Login", "risk_score": 68, "priority": "Medium", "status": "Investigate"},
        {"alert_id": "A-1002", "event_type": "Data Exfiltration", "risk_score": 92, "priority": "High", "status": "Critical"},
        {"alert_id": "A-1003", "event_type": "Anomalous Process", "risk_score": 49, "priority": "Medium", "status": "Monitor"},
        {"alert_id": "A-1004", "event_type": "Network Scan", "risk_score": 28, "priority": "Low", "status": "Normal"}
    ]
