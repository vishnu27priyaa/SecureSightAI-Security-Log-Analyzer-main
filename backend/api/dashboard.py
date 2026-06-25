from fastapi import APIRouter

router = APIRouter()

@router.get("/stats")
def get_dashboard_stats():
    return {
        "total_logs_processed": 124520,
        "total_threats_detected": 1024,
        "total_anomalies_detected": 178,
        "high_risk_alerts": 45,
        "threat_trend": [12, 18, 16, 24, 20, 28, 32],
        "attack_distribution": {
            "DoS": 42,
            "Brute Force": 18,
            "Web Attack": 27,
            "Infiltration": 10,
            "Botnet": 7
        },
        "alert_severity_distribution": {
            "Low": 38,
            "Medium": 54,
            "High": 8
        },
        "anomaly_timeline": [5, 7, 6, 8, 11, 12, 9]
    }
