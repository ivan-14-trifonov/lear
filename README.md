# Приложение Lear

Это полнофункциональное приложение с фронтендом на React/TypeScript и бэкендом на Node.js.

## Требования

- Node.js (v16 или выше)
- npm или yarn

## Настройка локальной разработки

### 1. Клонирование репозитория

```bash
git clone https://github.com/ivan-14-trifonov/lear.git
cd lear
```

### 2. Установка зависимостей

#### Фронтенд:

```bash
cd lear-frontend
npm install
```

#### Бэкенд:

```bash
cd lear-backend
npm install
```

### 3. Переменные окружения

Если ваше приложение требует переменные окружения, создайте файл `.env` в директории бэкенда:

```bash
# В lear-backend/
cp .env.example .env
# Затем отредактируйте файл .env с вашими значениями
```

### 4. Запуск приложения

#### Вариант A: Запуск фронтенда и бэкенда отдельно

1. **Запуск сервера бэкенда:**

   ```bash
   cd lear-backend
   npm start
   ```
   
   Сервер бэкенда будет работать на `http://localhost:5000`.

2. **Запуск сервера разработки фронтенда:**

   ```bash
   cd lear-frontend
   npm start
   ```
   
   Фронтенд будет работать на `http://localhost:3000` и будет проксировать API-запросы на сервер бэкенда.

#### Вариант B: Использование Concurrently (рекомендуется для разработки)

Если вы хотите запустить оба сервера одновременно, установите `concurrently` глобально и используйте скрипт:

```bash
npm install -g concurrently
```

Затем в корневой директории запустите:

```bash
concurrently "cd lear-backend && npm start" "cd lear-frontend && npm start"
```

### 5. Сборка для продакшена

#### Сборка фронтенда:

```bash
cd lear-frontend
npm run build
```

#### Бэкенд:

Бэкенд готов к запуску со сборкой фронтенда. Убедитесь, что вы обслуживаете файлы сборки фронтенда с бэкенда.

## Структура проекта

```
lear/
├── lear-frontend/          # Фронтенд на React/TypeScript
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.tsx
│   ├── package.json
│   └── tsconfig.json
├── lear-backend/           # Бэкенд на Node.js
│   ├── src/
│   │   └── server.js
│   └── package.json
└── README.md
```

## Доступные скрипты

### Фронтенд (`lear-frontend`)

- `npm start` - Запуск фронтенда в режиме разработки
- `npm run build` - Сборка приложения для продакшена
- `npm test` - Запуск тестов в режиме слежения
- `npm run eject` - Выгрузка зависимостей Create React App (необратимо)

### Бэкенд (`lear-backend`)

- `npm start` - Запуск продакшн сервера
- `npm run dev` - Запуск сервера разработки с nodemon
- `npm test` - Запуск тестов с Jest

## API-эндпоинты

- GET `/api` - Базовый API-эндпоинт, возвращающий приветственное сообщение

## Устранение неполадок

Если вы столкнетесь с проблемами во время настройки:

1. Убедитесь, что у вас установлена последняя LTS-версия Node.js
2. Очистите кэш npm: `npm cache clean --force`
3. Удалите `node_modules` и переустановите: `rm -rf node_modules package-lock.json && npm install`