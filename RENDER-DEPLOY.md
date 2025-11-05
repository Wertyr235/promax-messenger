# 🚀 Деплой ProMax на Render.com

## ✅ Преимущества:
- 🔒 **Бесплатный HTTPS** (безопасное соединение)
- 🌐 **Постоянный URL** (не меняется)
- 🛡️ **Защита от атак**
- 💾 **Автоматическое сохранение данных**
- ⚡ **Быстрый деплой** (5-10 минут)

---

## 📝 Пошаговая инструкция:

### Шаг 1: Установите Git (если нет)

Скачайте и установите: https://git-scm.com/download/win

### Шаг 2: Создайте GitHub аккаунт

1. Зайдите на https://github.com
2. Нажмите "Sign up"
3. Зарегистрируйтесь (бесплатно)

### Шаг 3: Создайте репозиторий на GitHub

1. Войдите в GitHub
2. Нажмите "+" → "New repository"
3. Название: `promax-messenger`
4. Выберите "Public"
5. Нажмите "Create repository"

### Шаг 4: Загрузите код на GitHub

Откройте терминал в папке ProMax и выполните:

```bash
cd C:\Users\werty\Documents\ProMax

# Инициализация Git
git init

# Добавить все файлы
git add .

# Создать коммит
git commit -m "Initial commit - ProMax Messenger"

# Добавить удаленный репозиторий (замените YOUR_USERNAME на ваш username)
git remote add origin https://github.com/YOUR_USERNAME/promax-messenger.git

# Отправить код
git branch -M main
git push -u origin main
```

**Важно:** GitHub попросит ввести логин и пароль (или токен)

### Шаг 5: Создайте аккаунт на Render

1. Зайдите на https://render.com
2. Нажмите "Get Started"
3. Войдите через GitHub (это проще)

### Шаг 6: Создайте Web Service

1. В Render нажмите "New +" → "Web Service"
2. Нажмите "Connect account" для GitHub
3. Выберите репозиторий `promax-messenger`
4. Нажмите "Connect"

### Шаг 7: Настройте сервис

**Name:** `promax` (или любое другое)

**Region:** `Frankfurt (EU Central)` (ближе к России)

**Branch:** `main`

**Build Command:**
```
npm install && cd client && npm install && npm run build && cd ..
```

**Start Command:**
```
npm start
```

**Instance Type:** `Free`

### Шаг 8: Добавьте переменные окружения

Нажмите "Advanced" → "Add Environment Variable"

Добавьте:
- **Key:** `NODE_ENV` **Value:** `production`
- **Key:** `JWT_SECRET` **Value:** `promax_secret_key_2024_change_this_in_production`
- **Key:** `PORT` **Value:** `3001`

### Шаг 9: Деплой!

1. Нажмите "Create Web Service"
2. Подождите 5-10 минут
3. Render покажет URL типа: `https://promax.onrender.com`

### Шаг 10: Готово! 🎉

Ваш ProMax доступен по адресу из шага 9!

**Отправьте этот URL другу** - он сможет:
1. Открыть ссылку
2. Зарегистрироваться
3. Общаться с вами в реальном времени!

---

## 🔧 Обновление приложения

Когда захотите обновить код:

```bash
cd C:\Users\werty\Documents\ProMax
git add .
git commit -m "Update"
git push
```

Render автоматически обновит приложение!

---

## ⚠️ Важно:

**Бесплатный план Render:**
- Сервис "засыпает" после 15 минут неактивности
- Первый запуск после сна займет ~30 секунд
- Для постоянной работы нужен платный план ($7/месяц)

**Данные:**
- Пользователи и сообщения сохраняются в файлах
- При обновлении приложения данные НЕ теряются
- Для надежности лучше потом подключить базу данных

---

## 🆘 Проблемы?

Если что-то не работает, проверьте:
1. Все команды выполнены правильно
2. В Render нет ошибок в логах
3. URL открывается в браузере

Нужна помощь - пишите!
