@echo off
title ProMax + ngrok
color 0B

echo.
echo  ========================================
echo    ProMax - Запуск для удаленного доступа
echo  ========================================
echo.

set PATH=%PATH%;C:\Program Files\nodejs\

REM Check ngrok
if not exist "C:\ngrok\ngrok.exe" (
    echo [!] ngrok не найден!
    echo.
    echo Скачайте ngrok:
    echo https://ngrok.com/download
    echo.
    echo Распакуйте в C:\ngrok\
    echo.
    pause
    exit /b 1
)

echo [1/2] Запуск сервера ProMax...
start "ProMax Server" /MIN cmd /c "npm run server"

timeout /t 3 /nobreak >nul

echo [2/2] Запуск ngrok...
echo.
echo  ========================================
echo   ВАЖНО! Скопируйте URL из ngrok
echo  ========================================
echo.
echo  Отправьте этот URL другу!
echo  Он откроет его в браузере
echo.
echo  Для остановки нажмите Ctrl+C
echo  ========================================
echo.

C:\ngrok\ngrok.exe http 3001
