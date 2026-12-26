---
title: "!7tv"
description: "Найти смайл 7TV (набор канала, затем весь 7TV: ссылка и автор)."
sidebar_label: "!7tv — Найти смайл 7TV (набор канала, затем весь 7"
slug: /commands/channel/7tv
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Найти смайл 7TV (набор канала, затем весь 7TV: ссылка и автор). Модераторам: add — добавить в набор, del — удалить, rename — переименовать; sets — наборы канала, set — сделать набор активным, newset — создать набор; copy &lt;канал&gt; — скопировать набор другого канала целиком в новый набор «Копия &lt;канал&gt;» (merge — добавить в активный набор). Нужен SEVENTV_TOKEN.

## Как использовать

```text
!7tv <смайл> | !7add <ссылка|название> [имя] | !7del <имя> | !7rename <старое> <новое> | !7sets | !7set <набор|№> | !7newset <набор> | !7copy <канал> [merge]
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-7tv.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-7tv.svg')} alt="Демонстрационный пример команды !7tv" /></a>

## Другие названия

`!7add, !7del, !7rename, !7sets, !7set, !7newset, !7copy, !7find`

## Кому доступно

Модераторы и стример
