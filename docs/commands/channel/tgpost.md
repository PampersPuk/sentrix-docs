---
title: "!tgpost"
description: "Пост в Telegram-канал о начале стрима: превью стрима и ссылка на канал; после конца стрима пост удаляется. !tg…"
sidebar_label: "!tgpost — Пост в Telegram-канал о начале стрима: прев"
slug: /commands/channel/tgpost
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Пост в Telegram-канал о начале стрима: превью стрима и ссылка на канал; после конца стрима пост удаляется. !tg on/off — включить или выключить, !tg preview on/off — картинка-превью, !tg test — тестовый пост, !tg text &lt;текст&gt; — свой текст (переменные \{channel\} \{title\} \{game\} \{url\}), !tg text reset — вернуть стандартный. Telegram-канал привязывает владелец бота командой !tgchat.

## Как использовать

```text
!tgpost <on|off|test|status> | !tgpost preview <on|off> | !tgpost text <текст|reset>
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/tgpost.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/tgpost.jpg')} alt="Пример ответа SentrixCore на !tgpost" /></a>

## Кому доступно

Модераторы и стример (с доступом)
