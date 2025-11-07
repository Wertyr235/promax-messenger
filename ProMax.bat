@echo off
title ProMax Messenger
color 0A

echo.
echo  ========================================
echo         ProMax Messenger v1.0
echo  ========================================
echo.

set PATH=%PATH%;C:\Program Files\nodejs\

REM Check if node_modules exists
if not exist "node_modules" (
    echo [1/3] Установка зависимостей сервера...
    call npm install
    echo.
)

if not exist "client\node_modules" (
    echo [2/3] Установка зависимостей клиента...
    cd client
    call npm install
    cd ..
    echo.
)

echo [3/3] Запуск ProMax...
echo.
echo  Приложение запускается...
echo  Подождите 5-10 секунд
echo.

REM Start server in background
start "ProMax Server" /MIN cmd /c "npm run server"
timeout /t 3 /nobreak >nul

REM Start client dev server in background
start "ProMax Client" /MIN cmd /c "cd client && npm run dev"
timeout /t 8 /nobreak >nul

REM Wait for services to start
echo  Открытие приложения...
timeout /t 2 /nobreak >nul

REM Open in default browser
start http://localhost:5173

echo.
echo  ========================================
echo   ProMax запущен!
echo  ========================================
echo.
echo  Приложение открыто в браузере
echo  Для остановки закройте это окно
echo.
echo  Нажмите любую клавишу для остановки...
pause >nul

REM Kill processes
echo Остановка ProMax...
taskkill /F /FI "WINDOWTITLE eq ProMax Server" >nul 2>&1
taskkill /F /FI "WINDOWTITLE eq ProMax Client" >nul 2>&1
echo Готово!
