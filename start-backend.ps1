# PowerShell script to start the FastAPI backend
Set-Location backend
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000

