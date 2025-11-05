@echo off
echo Starting ProMax Messenger...
echo.

set PATH=%PATH%;C:\Program Files\nodejs\

echo Starting server and client...
call npm run dev

pause
