---
title: "!tgchat"
description: "Привязать Telegram-канал к каналу трансляций (владелец бота — на любом канале, владелец канала и редакторы — на своём,…"
sidebar_label: "!tgchat — Привязать Telegram-канал к каналу трансляций (в"
slug: /commands/channel/tgchat
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Привязать Telegram-канал к каналу трансляций (владелец бота — на любом канале, владелец канала и редакторы — на своём, когда доступ выдан через !tgaccess) (бот должен быть администратором Telegram-канала) или отвязать (off).

## Как использовать

```text
!tgchat [канал] <@имя_канала|https://t.me/имя|ID|off>
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-tgchat.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-tgchat.svg')} alt="Демонстрационный пример команды !tgchat" /></a>

## Кому доступно

Модераторы и стример
