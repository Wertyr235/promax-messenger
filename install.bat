@echo off
echo Installing ProMax dependencies...
echo.

set PATH=%PATH%;C:\Program Files\nodejs\

echo [1/3] Installing backend dependencies...
call npm install

echo.
echo [2/3] Installing frontend dependencies...
cd client
call npm install
cd ..

echo.
echo [3/3] Done!
echo.
echo To run ProMax, execute: run.bat
pause
