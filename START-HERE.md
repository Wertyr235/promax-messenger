# 🚀 Начните здесь - Деплой ProMax

## Что нужно сделать (по порядку):

### 1️⃣ Установите Git
📥 Скачайте: https://git-scm.com/download/win  
Установите с настройками по умолчанию

### 2️⃣ Зарегистрируйтесь на GitHub
🌐 Зайдите: https://github.com  
Создайте бесплатный аккаунт

### 3️⃣ Создайте репозиторий
На GitHub:
- Нажмите "+" → "New repository"
- Название: `promax-messenger`
- Public
- Create repository

### 4️⃣ Загрузите код
Откройте терминал в папке ProMax:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/ВАШ_USERNAME/promax-messenger.git
git branch -M main
git push -u origin main
```

### 5️⃣ Зарегистрируйтесь на Render
🌐 Зайдите: https://render.com  
Войдите через GitHub

### 6️⃣ Создайте Web Service
- New + → Web Service
- Выберите репозиторий `promax-messenger`
- Build Command: `npm install && cd client && npm install && npm run build && cd ..`
- Start Command: `npm start`
- Environment Variables:
  - `NODE_ENV` = `production`
  - `JWT_SECRET` = `любая_секретная_строка`

### 7️⃣ Деплой!
Нажмите "Create Web Service" и ждите 5-10 минут

### 8️⃣ Готово! 🎉
Render даст вам URL типа: `https://promax.onrender.com`

**Отправьте этот URL другу!**

---

## 📖 Подробные инструкции:
Откройте файл **RENDER-DEPLOY.md**

## ❓ Нужна помощь?
Пишите - помогу на каждом шаге!
