# User Guide

## Getting Started

### Step 1: Install the Application

**Windows:**
```powershell
cd "e:\sai\ai log"
.\setup.bat
```

**Linux/macOS:**
```bash
cd "e/sai/ai log"
chmod +x setup.sh
./setup.sh
```

### Step 2: Start the Application

**Windows (Automated):**
```powershell
cd "e:\sai\ai log"
.\start.ps1 -Both
```

**Manual (All Platforms):**

Terminal 1 - Backend:
```bash
cd backend
source .venv/bin/activate  # Windows: .\.venv\Scripts\activate.bat
uvicorn main:app --reload
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

### Step 3: Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## Features

### 1. Landing Page
The home page provides an overview of SecureSight AI features and architecture.

**Key Sections:**
- Hero banner
- Feature highlights
- System architecture overview
- Dataset support information

### 2. Dashboard
Real-time security metrics and visualization.

**Cards:**
- Total Logs Processed
- Total Threats Detected
- Total Anomalies Detected
- High Risk Alerts

**Charts:**
- Threat Trend (Last 7 Days)
- Attack Distribution
- Alert Severity Distribution
- Anomaly Timeline

### 3. Dataset Upload

#### CICIDS2017 Network Dataset
Used for network intrusion detection training.

**Steps:**
1. Click "Upload Datasets" in sidebar
2. Select "CICIDS2017" tab
3. Click upload area and select a CSV file
4. Click "Upload Dataset"
5. View dataset preview and statistics

**Sample Data:** See `datasets/sample_cicids.csv`

#### HDFS Logs
Used for log anomaly detection training.

**Steps:**
1. Click "Upload Datasets" in sidebar
2. Select "HDFS Logs" tab
3. Click upload area and select a log file
4. Click "Upload Log File"
5. View extracted log templates

**Sample Data:** See `datasets/sample_hdfs.log`

### 4. Model Training

#### Network Threat Detection

**Models Available:**
- XGBoost Classifier (default)
- Random Forest Classifier

**Steps:**
1. Click "Train Models" in sidebar
2. Select "Network Threat Detection" tab
3. Choose model type (XGBoost or Random Forest)
4. Click "Start Training"
5. View training metrics:
   - Accuracy
   - Precision
   - Recall
   - F1 Score
   - ROC-AUC
   - Confusion Matrix

#### Log Anomaly Detection

**Model:** Isolation Forest

**Steps:**
1. Click "Train Models" in sidebar
2. Select "Log Anomaly Detection" tab
3. Click "Start Training"
4. View anomaly statistics:
   - Total Events
   - Anomalies Detected
   - Mean Anomaly Score

### 5. Threat Detection

Predict network threats on new traffic data.

**Steps:**
1. Click "Threat Detection" in sidebar
2. Select model type (XGBoost or Random Forest)
3. Upload a CSV file with network traffic data
4. Click "Run Threat Detection"

**Results Display:**
- Source IP
- Destination IP
- Attack Type (Normal/Intrusion)
- Confidence Score (0-100%)
- Severity (Low/Medium/High)

**Severity Colors:**
- 🟢 Green: Low Risk
- 🟡 Yellow: Medium Risk
- 🔴 Red: High Risk

### 6. Anomaly Detection

Detect anomalies in HDFS logs.

**Steps:**
1. Click "Anomaly Detection" in sidebar
2. Upload a log file
3. Click "Run Anomaly Detection"

**Results Display:**
- Log Template
- Event Frequency
- Anomaly Score
- Status (Normal/Suspicious/Critical)

**Statistics:**
- Total Events processed
- Normal logs count
- Critical logs count

### 7. Alert Center

Prioritized security alerts with risk scoring.

**Risk Scoring Formula:**
```
Risk Score = 0.5 × Attack Probability
           + 0.3 × Anomaly Score
           + 0.2 × Severity Weight

Categories:
- Low (0–30)
- Medium (31–70)
- High (71–100)
```

**Alert Table:**
- Alert ID
- Event Type
- Risk Score
- Priority
- Status

**Statistic Cards:**
- Total Alerts
- High Priority Count
- Medium Priority Count
- Low Priority Count

### 8. Explainability

SHAP-powered explanations for model predictions.

**Tabs:**
1. **Feature Importance**
   - Global model feature importance
   - Shows which network characteristics influence threats most

2. **SHAP Summary**
   - Average impact of each feature on predictions
   - Percentage contribution visualization

3. **Prediction Breakdown**
   - Detailed explanation for individual predictions
   - Human-readable contributing factors
   - Example: "Flow Bytes/s increased 340% above baseline"

## Dataset Formats

### CICIDS2017 CSV Format
Required columns (minimum):
- Destination Port
- Flow Duration
- Packet counts and lengths
- Protocol information
- Connection statistics
- Label (Normal/Attack type)

Example:
```csv
Destination Port,Flow Duration,Total Fwd Packets,...,Label
80,123456,45,23,12340,...,BENIGN
443,234567,78,56,34567,...,BENIGN
22,345678,123,89,56789,...,DoS
```

### HDFS Log Format
Standard log format with timestamps and messages:

```
2023-01-15 10:15:23,789 [INFO] Heartbeat from 192.168.1.100
2023-01-15 10:15:24,234 [INFO] Heartbeat from 192.168.1.101
2023-01-15 10:15:25,567 [WARN] Slow block recovery from 10.0.0.5:50010
```

## Workflow Example

### Complete Threat Detection Workflow

1. **Start Application**
   ```powershell
   .\start.ps1 -Both
   ```

2. **Upload Dataset**
   - Go to Upload Datasets
   - Upload CICIDS CSV sample
   - Review preview and statistics

3. **Train Model**
   - Go to Train Models
   - Select Network Threat Detection
   - Choose XGBoost
   - Click Start Training
   - Review metrics

4. **Make Predictions**
   - Go to Threat Detection
   - Upload new network traffic CSV
   - Select same model (XGBoost)
   - Click Run Threat Detection

5. **Review Alerts**
   - Go to Alert Center
   - View prioritized alerts
   - Check risk scores and severity

6. **Understand Decisions**
   - Go to Explainability
   - View feature importance
   - Read prediction explanations

## Tips & Tricks

### Performance
- Use smaller datasets for faster training
- Sample large log files before uploading
- Clear browser cache if UI becomes sluggish

### Data Quality
- Remove headers from raw data
- Ensure consistent column names
- Handle missing values before upload
- Encode categorical variables

### Model Training
- Use larger datasets for better accuracy
- Try both model types and compare metrics
- Monitor training progress
- Save trained models for later use

### Results Interpretation
- High confidence scores indicate strong predictions
- Review False Positives carefully
- Adjust alert thresholds based on business needs
- Investigate critical anomalies immediately

## Troubleshooting

### Backend Won't Start
```
Error: Port 8000 already in use
Solution: 
  Windows: netstat -ano | findstr :8000
           taskkill /PID <PID> /F
  Linux:   lsof -i :8000 && kill -9 <PID>
```

### Frontend Won't Connect to Backend
- Ensure backend is running (check terminal)
- Verify port 8000 is accessible
- Check browser console for CORS errors
- Try http://localhost:8000/docs in browser

### Dataset Upload Fails
- Check file format (CSV for CICIDS, LOG/TXT for HDFS)
- Verify file isn't corrupted
- Ensure file size < 100MB
- Check file encoding (UTF-8 recommended)

### Models Train But Predictions Fail
- Verify training dataset matches prediction format
- Check for null/inf values in prediction data
- Ensure model was successfully saved
- Review error message in browser console

### Charts Not Displaying
- Refresh page (F5)
- Check browser console for errors
- Verify data is being returned from API
- Clear browser cache

## Sample Datasets

Sample files are provided in `datasets/`:
- `sample_cicids.csv` - Network traffic data
- `sample_hdfs.log` - HDFS logs

Use these to test the application without your own data.

## Security Considerations

### Important Notes
- This is a local development application
- No authentication/authorization implemented
- All data stored locally
- Models saved to `saved_models/` directory
- Uploaded files stored in `datasets/` directory

### Production Checklist
- [ ] Add authentication
- [ ] Implement authorization
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Implement logging
- [ ] Add input validation
- [ ] Sanitize user inputs
- [ ] Backup models and data
- [ ] Set up monitoring

## Advanced Usage

### Using Sample Data
```bash
cd "e:\sai\ai log"
# Copy sample data to datasets
copy datasets\sample_cicids.csv datasets\data.csv
copy datasets\sample_hdfs.log datasets\logs.log
```

### Command Line Model Training
```python
cd backend
python -c "
from backend.training.network import train_network_model
metrics = train_network_model('xgboost')
print(metrics)
"
```

### Custom API Requests
```python
import requests

# Get all alerts
response = requests.get('http://localhost:8000/alerts')
alerts = response.json()

for alert in alerts:
    if alert['risk_score'] > 70:
        print(f"CRITICAL: {alert['event_type']}")
```

## Support & Documentation

- **API Reference**: See `API.md`
- **Development Guide**: See `DEVELOPMENT.md`
- **Backend API Docs**: http://localhost:8000/docs
- **FastAPI Docs**: https://fastapi.tiangolo.com/

## Feedback & Issues

To report issues or suggest features:
1. Check existing documentation
2. Review code comments
3. Check browser console for errors
4. Review backend terminal output
