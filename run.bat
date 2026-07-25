@echo off
echo Starting ScolioVis Backend Server...
start "ScolioVis Backend" cmd /k "cd src\backend && .\venv\Scripts\activate && python -m uvicorn main:app --port 8000"

echo Starting ScolioVis Frontend Server...
start "ScolioVis Frontend" cmd /k "cd src\frontend && npm run dev"

echo.
echo ========================================================
echo ScolioVis is starting up!
echo.
echo The Frontend will be available at: http://localhost:3000
echo The Backend will be available at:  http://127.0.0.1:8000
echo ========================================================
echo.
echo You can close this window. The servers are running in the new windows.
