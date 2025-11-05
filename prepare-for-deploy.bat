@echo off
echo ========================================
echo   ProMax - Подготовка к деплою
echo ========================================
echo.

echo Проверка Git...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [!] Git не установлен!
    echo.
    echo Скачайте Git: https://git-scm.com/download/win
    echo После установки перезапустите этот скрипт
    echo.
    pause
    exit /b 1
)

echo [OK] Git установлен
echo.

echo Инициализация Git репозитория...
git init

echo Добавление файлов...
git add .

echo Создание коммита...
git commit -m "Initial commit - ProMax Messenger"

echo.
echo ========================================
echo   Готово!
echo ========================================
echo.
echo Следующие шаги:
echo.
echo 1. Создайте репозиторий на GitHub
echo 2. Выполните команды:
echo.
echo    git remote add origin https://github.com/YOUR_USERNAME/promax-messenger.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 3. Откройте RENDER-DEPLOY.md для дальнейших инструкций
echo.
pause
