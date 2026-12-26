---
title: "!memes"
description: "Мем-алерты за баллы: !memes даёт ссылку на страницу мемов канала (список, звук, как заказать). !memes ask <вопрос>…"
sidebar_label: "!memes — Мем-алерты за баллы: !memes даёт ссылку на "
slug: /commands/channel/memes
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Мем-алерты за баллы: !memes даёт ссылку на страницу мемов канала (список, звук, как заказать). !memes ask &lt;вопрос&gt; отправляет вопрос владельцу бота в Telegram (от 10 символов, пауза 2 минуты). Модераторам: add &lt;прямая https-ссылка на файл&gt; [название] — добавить мем (файлом — на странице /memes в Telegram); on/off — включить/выключить награду, clear — очистить очередь, skip — пропустить показ. Мемы создаёт стример в Telegram: /memes. Включает владелец бота: !access meme &lt;on\|off&gt;.

## Как использовать

```text
!memes | ask <вопрос> | add <ссылка> [название] | on|off | clear | skip
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-memes.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-memes.svg')} alt="Демонстрационный пример команды !memes" /></a>

## Другие названия

`!мемы, !meme, !мем`

## Кому доступно

Зрители и модераторы (по действию)
