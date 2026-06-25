from fastapi import APIRouter, File, UploadFile, HTTPException
from fastapi.responses import JSONResponse
from backend.preprocessing.cicids import process_cicids_csv
from backend.preprocessing.hdfs import parse_hdfs_logs
import os
import shutil

router = APIRouter()

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "datasets")

@router.post("/cicids")
async def upload_cicids(file: UploadFile = File(...)):
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are supported for CICIDS upload.")

    contents = await file.read()
    local_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(local_path, "wb") as f:
        f.write(contents)

    training_path = os.path.join(UPLOAD_DIR, "cicids.csv")
    if os.path.abspath(local_path) != os.path.abspath(training_path):
        shutil.copyfile(local_path, training_path)

    preview, summary = process_cicids_csv(local_path)
    return JSONResponse({"filename": file.filename, "preview": preview, "summary": summary})

@router.post("/hdfs")
async def upload_hdfs(file: UploadFile = File(...)):
    if not file.filename.endswith(".log") and not file.filename.endswith(".txt"):
        raise HTTPException(status_code=400, detail="Only log or txt files are supported for HDFS upload.")

    contents = await file.read()
    local_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(local_path, "wb") as f:
        f.write(contents)

    training_path = os.path.join(UPLOAD_DIR, "hdfs.log")
    if os.path.abspath(local_path) != os.path.abspath(training_path):
        shutil.copyfile(local_path, training_path)

    logs, templates, event_counts = parse_hdfs_logs(local_path)
    return JSONResponse({
        "filename": file.filename,
        "preview": logs[:20],
        "templates": templates,
        "event_counts": event_counts
    })
