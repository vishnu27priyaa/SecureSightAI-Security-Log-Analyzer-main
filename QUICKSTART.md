# SecureSight AI - Quick Start Guide

## 🚀 Start in 3 Steps

### Step 1: Clone/Extract to Project Directory
```powershell
cd "e:\sai\ai log"
```

### Step 2: Run Setup
**Windows:**
```powershell
.\setup.bat
```

**Linux/macOS:**
```bash
chmod +x setup.sh
./setup.sh
```

### Step 3: Start Application
**Windows (Auto):**
```powershell
.\start.ps1 -Both
```

**Manual (All Platforms):**

Terminal 1:
```bash
cd backend
source .venv/bin/activate  # Windows: .\.venv\Scripts\activate.bat
uvicorn main:app --reload
```

Terminal 2:
```bash
cd frontend
npm run dev
```

## 🌐 Access the App

Open browser: **http://localhost:5173**

---

## 📚 First Steps

1. **Dashboard** - View security metrics
2. **Dataset Upload** - Use sample data from `datasets/`
3. **Train Models** - Click "Start Training" with sample data
4. **Make Predictions** - Upload new data for threat detection
5. **View Alerts** - Check the Alert Center for prioritized threats
6. **Understand Decisions** - Use Explainability page for SHAP insights

---

## 📖 Documentation

| Document | Purpose |
|----------|---------|
| [README.md](README.md) | Project overview |
| [USER_GUIDE.md](USER_GUIDE.md) | Complete usage guide |
| [API.md](API.md) | API reference |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Developer guide |
| [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) | Technical summary |

---

## ✅ What's Included

### Frontend (8 Pages)
- 🏠 Landing Page
- 📊 Dashboard
- 📁 Dataset Upload
- 🤖 Model Training
- ⚔️ Threat Detection
- 🔍 Anomaly Detection
- 🚨 Alert Center
- 💡 Explainability

### Backend (5 API Modules)
- 📤 Upload endpoints
- 🎓 Training endpoints
- 🔮 Prediction endpoints
- 📈 Dashboard statistics
- 🚨 Alert management

### ML Capabilities
- 🌳 XGBoost & Random Forest for threats
- 🏝️ Isolation Forest for anomalies
- 📊 SHAP explainability
- 🔍 Drain3 log parsing

---

## 🎯 Sample Workflow

```
1. Open http://localhost:5173
2. Go to "Dataset Upload"
3. Upload sample_cicids.csv
4. Review preview and stats
5. Go to "Train Models"
6. Select XGBoost and click Train
7. Review metrics
8. Go to "Threat Detection"
9. Upload same CSV for prediction
10. View threat results
11. Go to "Alert Center"
12. See prioritized alerts with risk scores
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 8000 already in use | Kill process: `netstat -ano \| findstr :8000` then `taskkill /PID <id> /F` |
| Frontend can't connect | Ensure backend is running, check console |
| Models fail to train | Use sample data first, check file format |
| Charts not showing | Refresh page, check browser console |

---

## 🔗 Useful Links

- **API Docs**: http://localhost:8000/docs
- **FastAPI**: https://fastapi.tiangolo.com/
- **React**: https://react.dev/
- **Tailwind**: https://tailwindcss.com/

---

## 📝 Requirements

- Python 3.8+
- Node.js 16+
- 500MB disk space
- Modern web browser

---

## 🎓 Learn More

Check the [USER_GUIDE.md](USER_GUIDE.md) for:
- Detailed feature explanations
- Dataset format specifications
- Model training details
- API usage examples
- Troubleshooting tips

---

## ✨ Features

✅ AI-powered threat detection
✅ HDFS log anomaly detection
✅ Interactive dashboards
✅ Alert prioritization
✅ SHAP explainability
✅ Local data processing
✅ No cloud dependencies
✅ Responsive UI
✅ Dark cybersecurity theme
✅ Real-time charts

---

**Ready? Open http://localhost:5173 and start securing!** 🔒
