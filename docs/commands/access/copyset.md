---
title: "!copyset"
description: "Только владелец бота: перенос команд !link вместе с таймерами и кд (link), элиасов категорий (alias), банвордов…"
sidebar_label: "!copyset — Только владелец бота: перенос команд !link "
slug: /commands/access/copyset
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Только владелец бота: перенос команд !link вместе с таймерами и кд (link), элиасов категорий (alias), банвордов (bw), мутвордов (mw), групп мутфраз (mg), антифлуда (af) и аска (ask) с другого канала; all — всё сразу. replace — заменить, а не добавить.

## Как использовать

```text
!copyset <link|alias|bw|mw|mg|af|ask|all> from <канал> [to <канал>] [replace]
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-copyset.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-copyset.svg')} alt="Демонстрационный пример команды !copyset" /></a>

## Кому доступно

Владелец бота
