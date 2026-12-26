---
title: "!m"
description: "Длительность: 600, 10m, 2h, 2w (число — секунды); можно писать и перед фразой, и после неё."
sidebar_label: "!m — Длительность: 600, 10m, 2h, 2w (число — сек"
slug: /commands/moderation/m
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Длительность: 600, 10m, 2h, 2w (число — секунды); можно писать и перед фразой, и после неё. Массмут по фразе: берёт сообщения за последний час (до 2000 последних в чате) и всех новых в течение 5 минут (по умолчанию 300 сек.). Поддерживает r'regex'.

## Как использовать

```text
!m <длительность> <фраза> | !m <фраза> <длительность>
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-m.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-m.svg')} alt="Демонстрационный пример команды !m" /></a>

## Кому доступно

Модераторы и стример
