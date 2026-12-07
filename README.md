# architecture-sprint-8: единый вход через Keycloak

Учебный спринт по SSO: фронтенд BionicPRO получает токен в Keycloak и ходит с ним
в API отчётов. В репозитории — рабочая связка «фронтенд + Keycloak + PostgreSQL»
в Docker Compose и экспорт настроенного realm с ролями и тестовыми пользователями.

> Репозиторий создан как форк шаблона курса Яндекс Практикума
> (`Yandex-Practicum/architecture-bionicpro`); здесь — моя часть работы по
> интеграции с Keycloak.

## Что внутри

```
docker-compose.yaml   Keycloak 21, PostgreSQL и фронтенд
keycloak/             realm-export.json: realm reports-realm, роли, клиенты, пользователи
frontend/             React + @react-keycloak/web, страница отчётов, nginx, Dockerfile
```

- Realm `reports-realm`, клиенты `reports-frontend` (public, SPA) и `reports-api`.
- Роли `user`, `administrator`, `prothetic_user` и тестовые пользователи
  (`user1`, `user2`, `admin1`, `prothetic1`…`prothetic3`).
- Токен хранится на клиенте; запрос отчёта уходит с заголовком
  `Authorization: Bearer <access_token>`.
- Фронтенд собирается в образ с nginx, `try_files` отдаёт `index.html` для
  клиентских маршрутов.

## Запуск

```bash
docker compose up -d
```

| Адрес | Что там |
| --- | --- |
| `http://localhost:3000` | фронтенд |
| `http://localhost:8080` | консоль Keycloak, вход `admin` / `admin` |
| `http://localhost:8080/realms/reports-realm` | настройки realm |

Realm импортируется автоматически при первом старте (`--import-realm`).
API отчётов в репозиторий не входит: адрес задаётся переменной
`REACT_APP_API_URL` и по умолчанию указывает на `http://localhost:8000`.

## Ограничения

- Кнопка скачивания отчёта запрашивает данные и проверяет токен, но разбор ответа
  и сохранение файла не завершены — спринт сдавался именно как интеграция с SSO.
- Пароль администратора Keycloak (`admin`/`admin`) и пароли тестовых
  пользователей — учебные; для чего-то большего их нужно выносить в секреты.
- HTTPS не настроен: Keycloak работает в `start-dev`.
