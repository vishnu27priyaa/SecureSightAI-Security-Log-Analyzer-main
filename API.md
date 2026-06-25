# API Reference

## Base URL
```
http://localhost:8000
```

## Authentication
Currently, the API does not require authentication. This should be added for production use.

## Endpoints

### Upload Endpoints

#### Upload CICIDS2017 Dataset
```http
POST /upload/cicids
Content-Type: multipart/form-data

{
  "file": <CSV file>
}
```

**Response:**
```json
{
  "filename": "cicids.csv",
  "preview": [
    {
      "Destination Port": 80,
      "Flow Duration": 123456,
      ...
    }
  ],
  "summary": {
    "columns": ["Destination Port", "Flow Duration", ...],
    "shape": [1000, 85],
    "missing_values": {},
    "dtypes": {}
  }
}
```

#### Upload HDFS Log File
```http
POST /upload/hdfs
Content-Type: multipart/form-data

{
  "file": <LOG file>
}
```

**Response:**
```json
{
  "filename": "hdfs.log",
  "preview": [
    "[INFO] Heartbeat from 192.168.1.100",
    ...
  ],
  "templates": ["...", "..."],
  "event_counts": {...}
}
```

### Training Endpoints

#### Train Network Threat Model
```http
POST /train/network-model?model_type=xgboost
```

**Parameters:**
- `model_type` (string): `xgboost` or `random_forest`

**Response:**
```json
{
  "model_type": "xgboost",
  "metrics": {
    "accuracy": 0.95,
    "precision": 0.93,
    "recall": 0.92,
    "f1_score": 0.925,
    "roc_auc": 0.97,
    "confusion_matrix": [[850, 50], [40, 60]]
  }
}
```

#### Train Anomaly Detection Model
```http
POST /train/anomaly-model
```

**Response:**
```json
{
  "status": "trained",
  "stats": {
    "total_events": 5000,
    "anomalies_detected": 145,
    "mean_score": -0.234
  }
}
```

### Prediction Endpoints

#### Predict Network Threats
```http
POST /predict/network-threat?model_type=xgboost
Content-Type: multipart/form-data

{
  "file": <CSV file>
}
```

**Response:**
```json
{
  "predictions": [
    {
      "src_ip": "192.168.1.50",
      "dst_ip": "10.0.0.1",
      "attack_type": "Intrusion",
      "confidence": 0.87,
      "severity": "High"
    }
  ]
}
```

#### Predict Log Anomalies
```http
POST /predict/log-anomaly
Content-Type: multipart/form-data

{
  "file": <LOG file>
}
```

**Response:**
```json
{
  "results": [
    {
      "log_template": "Heartbeat from <IP>",
      "frequency": 45,
      "anomaly_score": -0.12,
      "status": "Normal"
    },
    {
      "log_template": "ERROR Connection refused",
      "frequency": 2,
      "anomaly_score": 0.89,
      "status": "Critical"
    }
  ]
}
```

### Dashboard Endpoints

#### Get Dashboard Statistics
```http
GET /dashboard/stats
```

**Response:**
```json
{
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
```

### Alert Endpoints

#### Get All Alerts
```http
GET /alerts
```

**Response:**
```json
[
  {
    "alert_id": "A-1001",
    "event_type": "Suspicious Login",
    "risk_score": 68,
    "priority": "Medium",
    "status": "Investigate"
  },
  {
    "alert_id": "A-1002",
    "event_type": "Data Exfiltration",
    "risk_score": 92,
    "priority": "High",
    "status": "Critical"
  }
]
```

## Error Handling

All errors follow this format:

```json
{
  "detail": "Error message describing what went wrong"
}
```

**Common HTTP Status Codes:**
- `200`: Success
- `400`: Bad Request (invalid parameters)
- `404`: Not Found (resource doesn't exist)
- `422`: Unprocessable Entity (validation error)
- `500`: Internal Server Error

## Rate Limiting
Currently disabled. Recommended for production.

## CORS
Enabled for `http://localhost:5173` (frontend dev server).

For production, update CORS settings in `backend/main.py`.

## File Upload Limits
- Maximum file size: 100MB
- Supported formats:
  - CICIDS: `.csv`
  - HDFS: `.log`, `.txt`

## Testing API

### Using cURL
```bash
# Get dashboard stats
curl http://localhost:8000/dashboard/stats

# Upload CICIDS file
curl -X POST -F "file=@data.csv" http://localhost:8000/upload/cicids

# Train model
curl -X POST http://localhost:8000/train/network-model
```

### Using Postman
1. Import the provided Postman collection
2. Set environment variable: `{{base_url}}` = `http://localhost:8000`
3. Test endpoints

### Using Python Requests
```python
import requests

# Upload file
files = {'file': open('data.csv', 'rb')}
response = requests.post('http://localhost:8000/upload/cicids', files=files)
print(response.json())

# Get stats
response = requests.get('http://localhost:8000/dashboard/stats')
print(response.json())
```

## Webhooks
Not currently implemented. Can be added for real-time alert notifications.

## Pagination
Not currently implemented. Large result sets are returned in full.

## Caching
Dashboard statistics are computed fresh on each request. Consider caching for production.
