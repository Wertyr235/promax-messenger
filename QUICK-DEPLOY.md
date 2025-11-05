# 🚀 Быстрый деплой ProMax

## ✅ Что уже сделано:

- ✅ Сервер настроен для продакшена
- ✅ Клиент автоматически определяет URL
- ✅ CORS настроен
- ✅ Статические файлы будут раздаваться сервером

## 🎯 Самый простой способ - Render.com (БЕСПЛАТНО)

### Шаг 1: Подготовка

1. Создайте аккаунт на GitHub (если нет)
2. Создайте новый репозиторий на GitHub
3. Загрузите код ProMax:

```bash
cd C:\Users\werty\Documents\ProMax
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ВАШ_USERNAME/promax.git
git push -u origin main
```

### Шаг 2: Деплой на Render

1. Зайдите на https://render.com
2. Нажмите "New +" → "Web Service"
3. Подключите GitHub репозиторий
4. Настройки:
   - **Name:** promax
   - **Build Command:** `npm install && cd client && npm install && npm run build && cd ..`
   - **Start Command:** `npm start`
   - **Environment Variables:**
     - `NODE_ENV` = `production`
     - `JWT_SECRET` = (любая случайная строка)

5. Нажмите "Create Web Service"

### Шаг 3: Готово!

Через 5-10 минут ваше приложение будет доступно по адресу:
`https://promax.onrender.com` (или другой URL который даст Render)

Отправьте этот URL другу - он сможет зарегистрироваться и общаться с вами!

---

## 🔥 Альтернатива - Railway.app (ЕЩЁ ПРОЩЕ)

1. Зайдите на https://railway.app
2. Нажмите "Start a New Project"
3. Выберите "Deploy from GitHub repo"
4. Выберите ваш репозиторий ProMax
5. Railway автоматически определит настройки и развернет!

---

## ⚡ Для теста - ngrok (БЕЗ GITHUB)

Если не хотите возиться с GitHub:

1. Скачайте ngrok: https://ngrok.com/download
2. Запустите ProMax: `run.bat`
3. В другом терминале: `ngrok http 3001`
4. Скопируйте URL (например `https://abc123.ngrok.io`)
5. Отправьте другу

**Минус:** URL меняется при каждом запуске

---

## 📝 Нужна помощь?

Скажите какой вариант выбрали, помогу с настройкой!
