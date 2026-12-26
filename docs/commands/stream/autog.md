---
title: "!autog"
description: "Автосмена категории по игре: из Steam (в приоритете) или из статуса Discord. !autog status показывает, что бот…"
sidebar_label: "!autog — Автосмена категории по игре: из Steam (в пр"
slug: /commands/stream/autog
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Автосмена категории по игре: из Steam (в приоритете) или из статуса Discord. !autog status показывает, что бот сейчас видит в Steam и Discord. Minecraft и его лаунчеры (TLauncher, Prism и др.) распознаются сами; для остальных названий, которые бот не находит, задайте соответствие через !autog map. Не работает, если в Steam стоит невидимка.

## Как использовать

```text
!autog <on|off|status> | !autog map <название в Steam/Discord> = <категория трансляции> | !autog unmap <название>
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/autog.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/autog.jpg')} alt="Пример ответа SentrixCore на !autog" /></a>

## Кому доступно

Модераторы и стример
