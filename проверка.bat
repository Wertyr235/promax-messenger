@echo off
title Проверка ProMax
color 0E

echo.
echo  ========================================
echo         Проверка ProMax
echo  ========================================
echo.

set PATH=%PATH%;C:\Program Files\nodejs\

echo [1/4] Проверка Node.js...
node --version
if %errorlevel% neq 0 (
    echo [ОШИБКА] Node.js не найден!
    pause
    exit /b 1
)
echo [OK] Node.js установлен

echo.
echo [2/4] Проверка зависимостей сервера...
if not exist "node_modules" (
    echo [!] Зависимости не установлены
    echo Установка...
    call npm install
)
echo [OK] Зависимости сервера

echo.
echo [3/4] Проверка зависимостей клиента...
if not exist "client\node_modules" (
    echo [!] Зависимости клиента не установлены
    echo Установка...
    cd client
    call npm install
    cd ..
)
echo [OK] Зависимости клиента

echo.
echo [4/4] Проверка сборки клиента...
if not exist "client\dist" (
    echo [!] Клиент не собран
    echo Сборка...
    cd client
    call npm run build
    cd ..
)
echo [OK] Клиент собран

echo.
echo  ========================================
echo   Все проверки пройдены!
echo  ========================================
echo.
echo Теперь запустите ProMax.bat
echo.
pause
