@echo off
title ProMax - Запуск для друга
color 0B

echo.
echo  ========================================
echo      ProMax - Доступ для друга
echo  ========================================
echo.

REM Проверка ngrok
if not exist "C:\ngrok\ngrok.exe" (
    echo [!] Ngrok не найден!
    echo.
    echo Установите ngrok:
    echo 1. Скачайте: https://ngrok.com/download
    echo 2. Распакуйте в C:\ngrok\
    echo 3. Зарегистрируйтесь на ngrok.com
    echo 4. Выполните: ngrok.exe config add-authtoken ВАШ_ТОКЕН
    echo.
    pause
    exit /b 1
)

echo [1/3] Запуск сервера ProMax...
start "ProMax Server" /MIN cmd /c "cd /d %~dp0 && npm run server"
timeout /t 3 /nobreak >nul

echo [2/3] Запуск ngrok...
start "Ngrok Tunnel" cmd /c "C:\ngrok\ngrok.exe http 3001"
timeout /t 3 /nobreak >nul

echo [3/3] Запуск клиента...
start "ProMax Client" /MIN cmd /c "cd /d %~dp0\client && npm run dev"
timeout /t 5 /nobreak >nul

echo.
echo  ========================================
echo   ProMax запущен!
echo  ========================================
echo.
echo  1. Откройте окно Ngrok
echo  2. Скопируйте ссылку (https://...ngrok-free.app)
echo  3. Отправьте другу
echo.
echo  Вы открываете: http://localhost:5173
echo  Друг открывает: ссылку от ngrok
echo.
echo  Создайте комнату - отправьте код другу!
echo.
echo  Для остановки закройте это окно
echo.
pause

REM Остановка
taskkill /F /FI "WINDOWTITLE eq ProMax Server" >nul 2>&1
taskkill /F /FI "WINDOWTITLE eq ProMax Client" >nul 2>&1
taskkill /F /FI "WINDOWTITLE eq Ngrok Tunnel" >nul 2>&1
echo Остановлено!
