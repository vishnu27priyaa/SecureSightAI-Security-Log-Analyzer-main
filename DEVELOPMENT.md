# Development Guide

## Project Architecture

### Frontend (React + Vite)
- **React 18.3**: UI library
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Recharts**: Data visualization library
- **TypeScript**: Type safety

### Backend (FastAPI)
- **FastAPI**: Web framework
- **Uvicorn**: ASGI server
- **Pydantic**: Data validation
- **SQLAlchemy**: ORM (optional)

### Machine Learning
- **Pandas & NumPy**: Data processing
- **Scikit-learn**: ML algorithms
- **XGBoost**: Gradient boosting
- **SHAP**: Model explainability
- **Drain3**: Log template extraction

## Development Setup

### Prerequisites
- Python 3.8+
- Node.js 16+
- Git

### Backend Development

1. **Create virtual environment**
   ```bash
   cd backend
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .\.venv\Scripts\activate.bat
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run development server**
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

4. **Test endpoints**
   - Open http://localhost:8000/docs for interactive API docs
   - Use Postman or curl for testing

### Frontend Development

1. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

## Adding New Features

### Adding a New API Endpoint

1. Create a new router file in `backend/api/`
2. Define your endpoint with proper validation
3. Import and include router in `backend/main.py`

Example:
```python
# backend/api/new_feature.py
from fastapi import APIRouter

router = APIRouter()

@router.get("/status")
def get_status():
    return {"status": "ok"}
```

```python
# backend/main.py
from backend.api import new_feature
app.include_router(new_feature.router, prefix="/feature", tags=["feature"])
```

### Adding a New Frontend Page

1. Create component in `frontend/src/pages/YourPage.tsx`
2. Import API functions from `frontend/src/api.ts`
3. Add navigation item in `frontend/src/App.tsx`

Example:
```typescript
// frontend/src/pages/YourPage.tsx
import { useEffect, useState } from 'react'

const YourPage = () => {
  const [data, setData] = useState(null)

  useEffect(() => {
    // Fetch data
  }, [])

  return <div>{/* Your component */}</div>
}

export default YourPage
```

### Adding ML Models

1. Create training script in `backend/training/`
2. Create model loader in `backend/models/`
3. Create preprocessing functions in `backend/preprocessing/`
4. Add API endpoint for training/prediction

## Code Style

### Python
- Follow PEP 8
- Use type hints
- Write docstrings for functions

### TypeScript/React
- Use functional components
- Use hooks for state management
- Prop types with TypeScript
- Component names in PascalCase

## Testing

### Backend
```bash
cd backend
pytest tests/
```

### Frontend
```bash
cd frontend
npm test
```

## File Structure Best Practices

- Keep API files small and focused
- Use separate files for data processing
- Group related components together
- Use index files for clean exports

## Common Tasks

### Running Full Stack
Terminal 1:
```bash
cd backend && python -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt && uvicorn main:app --reload
```

Terminal 2:
```bash
cd frontend && npm install && npm run dev
```

### Debugging
- Backend: Use FastAPI docs at http://localhost:8000/docs
- Frontend: Use browser DevTools
- Use VS Code debugger for both

### Environment Variables
Create `.env` files if needed:
```
# backend/.env
DATABASE_URL=sqlite:///./test.db
```

```
# frontend/.env.local
VITE_API_URL=http://localhost:8000
```

## Performance Tips

1. Lazy load components in React
2. Use memoization for expensive computations
3. Batch API requests
4. Cache predictions when possible
5. Use async/await properly

## Troubleshooting

### Port Already in Use
```bash
# Find and kill process on port 8000
lsof -i :8000
kill -9 <PID>

# On Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### Module Not Found
- Ensure virtual environment is activated
- Run pip install -r requirements.txt
- Check Python path in IDE

### Frontend Not Connecting to Backend
- Ensure backend is running on port 8000
- Check CORS settings in backend/main.py
- Verify API_BASE in frontend/src/api.ts
