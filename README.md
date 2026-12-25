# SentrixCore — документация

Документация Twitch-бота SentrixCore на Docusaurus. В репозитории только публичная документация и интерфейс сайта.

## Разработка
Требуется Node.js 20 или новее (в CI используется Node.js 22).

```sh
npm ci
npm run start
```

## Структура

- `docs/guides` — руководства.
- `docs/commands` — справочник команд.
- `sidebars.js` — меню документации.
- `src/css/custom.css` — оформление документации.
- `src/pages` — главная страница.
- `src/components` — компоненты интерфейса.
- `static` — изображения и публичные ресурсы.
- `i18n` — локализация интерфейса.

## Публикация

GitHub Actions автоматически собирает сайт из ветки main.

Для локальной проверки сборки с адресом GitHub Pages:

```sh
SENTRIX_SITE_URL=https://pamperspuk.github.io SENTRIX_BASE_URL=/sentrix-docs/ npm run build
```

При будущем подключении собственного домена нужно изменить переменные репозитория (Actions variables):
- SENTRIX_SITE_URL: https://sentrix-matrix.ru
- SENTRIX_BASE_URL: /

Код Twitch-бота, токены и закрытые данные не входят в этот репозиторий. Статус и авторизация обращаются к существующему API; на тестовом домене статус может быть ограничен политикой CORS.
