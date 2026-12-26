---
title: "!access"
description: "Только владелец бота: выдать или отозвать каналу доступ к функции. all — сразу все функции, канал all — все каналы…"
sidebar_label: "!access — Только владелец бота: выдать или отозвать к"
slug: /commands/access/access
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Только владелец бота: выдать или отозвать каналу доступ к функции. all — сразу все функции, канал all — все каналы бота (!access all all on). autog — автосмена категории (!autog), mg — включение групп мутфраз (!&lt;группа&gt; on/off), tg — посты в Telegram. Без on/off показывает статус. Прежние !autogaccess, !mgaccess, !tgaccess работают так же.

## Как использовать

```text
!access <autog|mg|tg|auc|music|all> [канал|all] <on|off>
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-access.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-access.svg')} alt="Демонстрационный пример команды !access" /></a>

## Кому доступно

Владелец бота
