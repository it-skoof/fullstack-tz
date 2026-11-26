# Fastify Backend

Backend для тестового задания: Fastify + TypeScript + PostgreSQL + pg-promise + Zod.

## Стек

- **Fastify 5** — HTTP-сервер и REST API.
- **TypeScript** — строгая типизация.
- **PostgreSQL** — реляционная база данных.
- **pg-promise** — работа с БД и параметризованные SQL-запросы.
- **Zod** — валидация входящих данных и DTO.
- **Helmet, CORS, Rate Limit** — базовые меры защиты HTTP API.

## Структура проекта (MVC)

```text
fastify-backend/
├── init-db.sql
├── package.json
├── tsconfig.json
├── .env.example
└── src/
    ├── app.ts
    ├── server.ts
    ├── config/
    │   └── env.ts
    ├── db/
    │   └── index.ts
    ├── models/
    │   ├── category.model.ts
    │   └── product.model.ts
    ├── controllers/
    │   ├── category.controller.ts
    │   └── product.controller.ts
    ├── routes/
    │   ├── category.routes.ts
    │   └── product.routes.ts
    ├── dto/
    │   ├── category.dto.ts
    │   └── product.dto.ts
    └── shared/
        ├── errors/
        │   └── app-error.ts
        └── http/
            ├── pagination.ts
            └── validate.ts
```

### Разделение ответственности

- **Models** — SQL-запросы, взаимодействие с PostgreSQL и преобразование записей БД в DTO ответа.
- **Controllers** — обработка HTTP-запроса, Zod-валидация входных данных, вызов моделей и формирование HTTP-ответа.
- **Routes** — только регистрация HTTP-методов и привязка URL к контроллерам.
- **DTO** — Zod-схемы входных данных, параметров, query и структуры ответа.
- **Config / DB / Shared** — конфигурация окружения, подключение к БД и общие HTTP/error-утилиты.

Контроллеры не содержат SQL, модели не зависят от Fastify, а роуты не содержат бизнес-логики.

## Запуск

Требования: Node.js 20+, npm и PostgreSQL.

1. Установить зависимости:

   ```bash
   npm install
   ```

2. Создать `.env` на основе примера:

   ```bash
   cp .env.example .env
   ```

   При необходимости изменить `DATABASE_URL`.

3. Создать базу и заполнить её начальными данными:

   ```bash
   psql -U postgres -f init-db.sql
   ```

   Скрипт создаёт базу `fastify_backend`, таблицы `categories` и `products`, внешний ключ и демонстрационные записи.

4. Запустить сервер в режиме разработки:

   ```bash
   npm run dev
   ```

5. Проверить:

   ```text
   GET http://localhost:3000/health
   ```

Сборка и production-запуск:

```bash
npm run typecheck
npm run build
npm start
```

## Модель данных

### categories

| Поле | Тип | Описание |
|---|---|---|
| id | SERIAL | Первичный ключ |
| name | VARCHAR(120) | Название, уникальное |
| description | VARCHAR(500) | Описание |
| discount | NUMERIC(5,2) | Скидка от 0 до 100 |
| created_at | DATE | Дата создания |
| sort_order | INTEGER | Порядок сортировки |

### products

| Поле | Тип | Описание |
|---|---|---|
| id | SERIAL | Первичный ключ |
| category_id | INTEGER | FK на categories.id |
| name | VARCHAR(160) | Название |
| sku | VARCHAR(64) | Артикул, уникальный |
| price | NUMERIC(12,2) | Цена |
| created_at | DATE | Дата создания |
| stock | INTEGER | Остаток |

Связь: одна категория содержит много товаров. Удаление категории, на которую ссылаются товары, запрещено ограничением `ON DELETE RESTRICT`.

## REST API

Базовый URL: `http://localhost:3000/api`.

| Метод | URL | Назначение |
|---|---|---|
| GET | `/categories` | Список категорий |
| GET | `/categories/:id` | Категория по ID |
| POST | `/categories` | Создать категорию |
| PATCH | `/categories/:id` | Изменить категорию |
| DELETE | `/categories/:id` | Удалить категорию |
| GET | `/products` | Список товаров |
| GET | `/products/:id` | Товар по ID |
| POST | `/products` | Создать товар |
| PATCH | `/products/:id` | Изменить товар |
| DELETE | `/products/:id` | Удалить товар |

### Пагинация

Для обоих списков доступны `limit` и `offset`. Для товаров также доступен фильтр `category_id`.

```http
GET /api/products?limit=20&offset=0
GET /api/products?limit=10&offset=20&category_id=1
GET /api/categories?limit=20&offset=0
```

Ответ списка:

```json
{
  "data": [],
  "meta": {
    "limit": 20,
    "offset": 0,
    "total": 4
  }
}
```

Значение `limit` ограничено диапазоном 1–100. В SQL используются `LIMIT` и `OFFSET`.

### Примеры DTO

Создание категории:

```json
{
  "name": "Книги",
  "description": "Печатные издания",
  "discount": 5,
  "created_at": "2026-03-01",
  "sort_order": 4
}
```

Создание товара:

```json
{
  "category_id": 1,
  "name": "Монитор 27 дюймов",
  "sku": "EL-MON-003",
  "price": 24990,
  "created_at": "2026-03-10",
  "stock": 8
}
```

Обновление использует `PATCH` и принимает только переданные поля. Пустое тело отклоняется.

## Валидация и обработка ошибок

- DTO определены через Zod и используются для проверки `body`, `params` и `query`.
- Для числовых query-параметров используется `z.coerce`.
- Проверяются длина строк, диапазоны чисел, целочисленные ID, даты в формате `YYYY-MM-DD`.
- Ошибки валидации возвращаются с HTTP 400.
- Не найденная запись — 404.
- Дубликаты уникальных значений и нарушения внешнего ключа — 409.
- Необработанные ошибки — 500; внутренние сообщения не раскрываются в production.
- SQL-запросы используют параметризацию, а не конкатенацию пользовательского ввода.

## DTO и слои

- `*.dto.ts` — Zod-схемы входных DTO, схемы параметров и типы ответов.
- `*.routes.ts` — описание REST-маршрутов.
- `*.controller.ts` — разбор и валидация запроса, вызов модели, HTTP-ответ.
- `*.model.ts` — SQL-запросы и преобразование строк БД в response DTO.

Frontend в этот репозиторий не включён.
