@echo off
title Сборка ProMax
color 0A

echo.
echo  ========================================
echo         Сборка ProMax приложения
echo  ========================================
echo.

set PATH=%PATH%;C:\Program Files\nodejs\

echo [1/3] Проверка зависимостей клиента...
cd client
call npm install
if %errorlevel% neq 0 (
    echo.
    echo [ОШИБКА] Не удалось установить зависимости!
    pause
    exit /b 1
)

echo.
echo [2/3] Сборка клиента...
call npm run build
if %errorlevel% neq 0 (
    echo.
    echo [ОШИБКА] Не удалось собрать клиент!
    pause
    exit /b 1
)

echo.
echo [3/3] Сборка Electron приложения...
cd ..
call npm run dist
if %errorlevel% neq 0 (
    echo.
    echo [ОШИБКА] Не удалось собрать приложение!
    pause
    exit /b 1
)

echo.
echo  ========================================
echo   Готово!
echo  ========================================
echo.
echo  Файл находится в папке:
echo  dist-electron\ProMax Setup 1.0.0.exe
echo.
echo  Отправьте этот файл друзьям!
echo.
pause
