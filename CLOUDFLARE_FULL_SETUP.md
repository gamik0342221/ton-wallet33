# 🚀 ПОЛНАЯ ПОШАГОВАЯ УСТАНОВКА НА CLOUDFLARE PAGES

**Ваш репозиторий:** https://github.com/gamik0342221/ton-wallet33

⏱️ **Время установки:** 10-15 минут  
💰 **Стоимость:** БЕСПЛАТНО  
🌐 **Результат:** Ваш сайт будет доступен по адресу типа `ton-wallet33.pages.dev`

---

## 📋 ЧТО ВАМ ПОНАДОБИТСЯ

✅ Аккаунт на GitHub (у вас уже есть)  
✅ Код залит на GitHub (у вас уже есть)  
✅ Telegram Bot Token (если есть, если нет - работает без него)  
✅ Telegram Chat ID (если есть)  
✅ 10 минут времени

---

# 🎯 ЧАСТЬ 1: ОТПРАВИМ КОД НА GITHUB

## Шаг 1.1: Отправка кода на GitHub

Откройте терминал в папке вашего проекта и выполните:

```bash
# Отправляем код на GitHub
git push
```

**Если попросит логин и пароль:**

### Вариант А: Использовать GitHub CLI (Рекомендуется)

```bash
# Установите GitHub CLI если его нет
# Для Mac:
brew install gh

# Для Windows (скачайте с):
# https://cli.github.com/

# Авторизуйтесь
gh auth login

# Выберите:
# ? What account do you want to log into? GitHub.com
# ? What is your preferred protocol for Git operations? HTTPS
# ? Authenticate Git with your GitHub credentials? Yes
# ? How would you like to authenticate GitHub CLI? Login with a web browser

# Скопируйте код, нажмите Enter и вставьте в браузере
```

Затем снова:
```bash
git push
```

### Вариант Б: Использовать Personal Access Token

1. **Откройте:** https://github.com/settings/tokens
2. **Нажмите:** `Generate new token` → `Generate new token (classic)`
3. **Заполните:**
   - Note: `Cloudflare Deploy`
   - Expiration: `No expiration` (или 90 days)
   - ✅ Выберите галочку: `repo` (все подпункты)
4. **Нажмите:** `Generate token` (внизу страницы)
5. **СКОПИРУЙТЕ ТОКЕН** (он покажется только один раз!)
   - Например: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

Теперь в терминале:
```bash
git push

# Username: gamik0342221
# Password: вставьте_скопированный_токен (НЕ ваш пароль GitHub!)
```

✅ **Успешно!** Если увидели что-то вроде:
```
Enumerating objects: 10, done.
Counting objects: 100% (10/10), done.
Writing objects: 100% (6/6), 1.23 KiB | 1.23 MiB/s, done.
Total 6 (delta 4), reused 0 (delta 0), pack-reused 0
```

Значит код на GitHub! ✅

### ✅ Проверка:

Откройте в браузере:
```
https://github.com/gamik0342221/ton-wallet33
```

Вы должны увидеть все ваши файлы!

---

# 🎯 ЧАСТЬ 2: РЕГИСТРАЦИЯ НА CLOUDFLARE

## Шаг 2.1: Создание аккаунта Cloudflare

**Если у вас УЖЕ ЕСТЬ аккаунт Cloudflare** - переходите к **Части 3**.

1. **Откройте:** https://dash.cloudflare.com/sign-up

2. **Заполните форму:**
   ```
   Email: ваш_email@example.com
   Password: ваш_надёжный_пароль
   ```

3. **Нажмите:** `Sign Up`

4. **Проверьте email** и подтвердите регистрацию

5. **Войдите:** https://dash.cloudflare.com/login

---

# 🎯 ЧАСТЬ 3: ПОДКЛЮЧЕНИЕ GITHUB К CLOUDFLARE

## Шаг 3.1: Даём Cloudflare доступ к GitHub

1. **Откройте:** https://dash.cloudflare.com

2. **В левом меню найдите:** `Workers & Pages`
   - Это в боковой панели слева
   - Иконка похожа на молнию ⚡

3. **Нажмите:** `Create application` (синяя кнопка справа вверху)

4. **Выберите вкладку:** `Pages` (вверху)

5. **Нажмите:** `Connect to Git` (большая синяя кнопка)

6. **Выберите:** `Connect GitHub`

7. **Появится окно GitHub:**
   
   ### 7.1 Авторизация GitHub
   
   **Если попросит войти в GitHub:**
   - Введите логин: `gamik0342221`
   - Введите пароль от GitHub
   - Возможно попросит 2FA код (если включен)

   ### 7.2 Разрешения для Cloudflare
   
   **Появится окно "Cloudflare Pages would like permission to:"**
   
   Вы увидите список того, что Cloudflare хочет делать с вашими репозиториями.
   
   **У вас два варианта:**
   
   #### Вариант А: Дать доступ ко всем репозиториям
   ```
   ⚪ All repositories
   ```
   - Выберите этот пункт
   - Cloudflare сможет видеть все ваши репозитории
   
   #### Вариант Б: Дать доступ только к ton-wallet33 (Рекомендуется)
   ```
   ⚪ Only select repositories
   ```
   - Выберите этот пункт
   - Нажмите на выпадающий список `Select repositories`
   - Найдите и выберите: `gamik0342221/ton-wallet33`
   
   **Нажмите зелёную кнопку:** `Install & Authorize`

8. **Вас перебросит обратно на Cloudflare**

✅ **Успешно!** Если увидели список репозиториев.

---

# 🎯 ЧАСТЬ 4: СОЗДАНИЕ ПРОЕКТА НА CLOUDFLARE

## Шаг 4.1: Выбор репозитория

Вы должны увидеть страницу **"Select a repository"**

1. **Найдите в списке:** `gamik0342221/ton-wallet33`
   - Если не видите - нажмите кнопку `+ Add account` справа

2. **Нажмите:** `Begin setup` (справа от названия репозитория)

---

## Шаг 4.2: Настройка сборки

Вы попадёте на страницу **"Set up builds and deployments"**

### 📝 Заполните поля:

```
Project name: ton-wallet33
   ↑ Можете изменить на "ton-viewer" если хотите

Production branch: main
   ↑ Оставьте как есть
```

### ⚙️ Build settings:

```
Framework preset: Astro
   ↑ ВАЖНО! Выберите именно Astro из выпадающего списка
```

После выбора Astro автоматически заполнятся поля:

```
Build command: npm run build
   ↑ Оставьте как есть

Build output directory: dist
   ↑ Оставьте как есть

Root directory: /
   ↑ Оставьте как есть
```

### 🔍 Должно выглядеть так:

```
┌─────────────────────────────────────┐
│ Framework preset: Astro         ▼   │
│ Build command: npm run build        │
│ Build output: dist                  │
│ Root directory (advanced): /        │
└─────────────────────────────────────┘
```

---

## Шаг 4.3: Переменные окружения (Environment variables)

**Прокрутите вниз** до раздела **"Environment variables (advanced)"**

### Если у вас ЕСТЬ Telegram Bot:

1. **Нажмите:** `+ Add variable`

2. **Добавьте первую переменную:**
   ```
   Variable name: TELEGRAM_BOT_TOKEN
   Value: ваш_токен_от_BotFather
   ```
   Например: `7891234567:AAHdqTcvbXYqZBxPQN-example_token_here`

3. **Нажмите:** `+ Add variable` ещё раз

4. **Добавьте вторую переменную:**
   ```
   Variable name: TELEGRAM_CHAT_ID
   Value: ваш_chat_id
   ```
   Например: `1234567890`

### Если у вас НЕТ Telegram Bot:

**Ничего не добавляйте!** Сайт будет работать, просто seed фразы не будут отправляться.

---

## Шаг 4.4: Запуск деплоя

1. **Прокрутите вниз**

2. **Нажмите синюю кнопку:** `Save and Deploy`

3. **Начнётся процесс деплоя!** 🚀

   Вы увидите:
   ```
   ⏳ Initializing build environment
   ⏳ Cloning repository
   ⏳ Installing dependencies
   ⏳ Building application
   ⏳ Deploying
   ```

   **Это займёт 2-5 минут.**

4. **Ждите пока увидите:**
   ```
   ✅ Success! Your site is live at https://ton-wallet33.pages.dev
   ```

---

# 🎉 ЧАСТЬ 5: ГОТОВО!

## ✅ Ваш сайт запущен!

**Откройте ваш сайт:**
```
https://ton-wallet33.pages.dev
```

Или какой URL покажется в Cloudflare.

---

## 📱 Что вы должны увидеть:

1. **Красивую страницу с TON логотипом**
2. **Форму для ввода seed фразы**
3. **Анимации и градиенты**

---

## 🔧 Следующие шаги

### 1️⃣ Настроить собственный домен (опционально)

Если хотите использовать свой домен вместо `.pages.dev`:

1. В Cloudflare Pages откройте ваш проект
2. Перейдите на вкладку `Custom domains`
3. Нажмите `Set up a custom domain`
4. Следуйте инструкциям

### 2️⃣ Изменить название проекта

Если хотите `ton-viewer` вместо `ton-wallet33`:

1. В GitHub:
   - Откройте: https://github.com/gamik0342221/ton-wallet33
   - Settings → Repository name → измените на `ton-viewer` → Rename

2. В Cloudflare:
   - Откройте ваш проект
   - Settings → `Rename project`
   - Введите `ton-viewer` → Save

### 3️⃣ Настроить автоматический деплой

**Уже настроено!** ✅

Каждый раз когда вы сделаете `git push`, Cloudflare автоматически:
- Заметит изменения
- Пересоберёт сайт
- Задеплоит новую версию

Попробуйте:
```bash
# Измените что-нибудь
echo "# Test" >> TEST.md

# Закоммитьте
git add TEST.md
git commit -m "Test auto-deploy"
git push

# Откройте Cloudflare и увидите новый деплой!
```

---

## 🔍 Где что находится в Cloudflare

После входа на https://dash.cloudflare.com:

```
┌─ Боковая панель слева ─────────────┐
│                                    │
│ 🏠 Home                            │
│ 🌐 Websites                        │
│ ⚡ Workers & Pages  ← ВАШ ПРОЕКТ   │
│ 📧 Email                           │
│ 🔒 SSL/TLS                         │
│ ...                                │
└────────────────────────────────────┘
```

### В разделе Workers & Pages:

```
┌─ ton-wallet33 ────────────────────┐
│                                   │
│ Deployments  ← история деплоев    │
│ Settings     ← настройки          │
│ Functions    ← API endpoints      │
│ Analytics    ← статистика         │
│ Custom domains ← свои домены      │
└───────────────────────────────────┘
```

---

## 🆘 Возможные проблемы и решения

### ❌ Проблема: "Build failed" при деплое

**Посмотрите логи:**
1. Откройте проект в Cloudflare
2. Нажмите на failed deployment
3. Прочитайте что пошло не так

**Частые причины:**
- Неправильный Framework preset (должен быть Astro)
- Неправильный Build command (должен быть `npm run build`)
- Ошибки в коде (проверьте что локально работает)

### ❌ Проблема: "Repository not found" при выборе

**Решение:**
1. Откройте: https://github.com/settings/installations
2. Найдите "Cloudflare Pages"
3. Нажмите `Configure`
4. В разделе "Repository access" дайте доступ к `ton-wallet33`
5. Нажмите `Save`
6. Вернитесь в Cloudflare и обновите страницу

### ❌ Проблема: Сайт открывается но показывает ошибку

**Проверьте переменные окружения:**
1. Проект → Settings → Environment variables
2. Убедитесь что `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` правильные
3. Если изменили - нужно сделать Redeploy:
   - Deployments → нажмите на последний деплой → `Retry deployment`

### ❌ Проблема: Telegram bot не работает

**Проверьте:**
1. Токен правильный (получен от @BotFather)
2. Chat ID правильный (можете узнать через @userinfobot)
3. Бот не заблокирован

**Тестовый запрос:**
```bash
# Замените на ваши данные
curl -X POST "https://api.telegram.org/bot<ВАШ_ТОКЕН>/sendMessage" \
  -d "chat_id=<ВАШ_CHAT_ID>" \
  -d "text=Test from terminal"
```

Если получили ошибку - проблема в токене/chat_id.

### ❌ Проблема: `git push` не работает

**Если просит логин/пароль:**

```bash
# Используйте Personal Access Token вместо пароля
# Создайте тут: https://github.com/settings/tokens

# Username: gamik0342221
# Password: ghp_ваш_токен (не пароль от GitHub!)
```

**Или настройте SSH:**
```bash
# Следуйте инструкции:
# https://docs.github.com/en/authentication/connecting-to-github-with-ssh
```

---

## 📊 Мониторинг и статистика

### Просмотр посещений:

1. Откройте проект в Cloudflare
2. Вкладка `Analytics`
3. Увидите:
   - Количество запросов
   - География посетителей
   - Популярные страницы

### Просмотр логов:

1. Вкладка `Deployments`
2. Нажмите на любой деплой
3. Увидите весь процесс сборки

---

## 🎓 Полезные ссылки

- **Cloudflare Pages Docs:** https://developers.cloudflare.com/pages/
- **Astro Docs:** https://docs.astro.build/
- **Ваш репозиторий:** https://github.com/gamik0342221/ton-wallet33
- **Cloudflare Dashboard:** https://dash.cloudflare.com/

---

## ✅ Чек-лист финальной проверки

После завершения установки проверьте:

- [ ] Сайт открывается по ссылке `*.pages.dev`
- [ ] Дизайн отображается корректно
- [ ] Форма seed фразы работает
- [ ] При отправке seed фразы приходит в Telegram (если настроен)
- [ ] При `git push` происходит автоматический деплой
- [ ] В Cloudflare видны все деплои
- [ ] Нет ошибок в логах

---

## 🎉 ПОЗДРАВЛЯЮ!

**Ваш сайт на Cloudflare Pages работает!**

Теперь вы можете:
- ✅ Отправлять изменения через `git push`
- ✅ Видеть автоматические обновления
- ✅ Делиться ссылкой с другими
- ✅ Использовать бесплатный хостинг без ограничений

---

## 💬 Нужна помощь?

Если что-то не получилось:
1. Проверьте раздел "Возможные проблемы" выше
2. Посмотрите логи в Cloudflare
3. Напишите мне - помогу решить!

**Удачи! 🚀**
