---
title: "!timer"
description: "Автоматическая отправка команды с интервалом."
sidebar_label: "!timer — Автоматическая отправка команды с интервало"
slug: /commands/channel/timer
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Автоматическая отправка команды с интервалом. Третий аргумент — сколько сообщений отправит сам бот за одно срабатывание (1–15, по умолчанию 1). Таймер всегда ждёт, пока в чате наберётся несколько сообщений зрителей (3 и больше, сообщения бота не считаются), поэтому в пустой чат бот не пишет. По умолчанию таймеры работают только на стриме; режим always — 24/7.

## Как использовать

```text
!timer <команда> <интервал в минутах> <кол-во сообщений бота> | <on|off> | <a|noa> | <online|always>
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/timer.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/timer.jpg')} alt="Пример ответа SentrixCore на !timer" /></a>

## Кому доступно

Модераторы и стример
