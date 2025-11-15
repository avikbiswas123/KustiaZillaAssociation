"""
Simple script to run the FastAPI server
Run with: python backend/run.py
"""
import uvicorn

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

