@echo off
echo Starting ProMax as Desktop App...
echo.

set PATH=%PATH%;C:\Program Files\nodejs\

echo Starting Electron application...
call npm run electron:dev

pause
