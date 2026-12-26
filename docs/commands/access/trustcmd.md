---
title: "!trustcmd"
description: "Команды, доступные доверенным пользователям."
sidebar_label: "!trustcmd — Команды, доступные доверенным пользователям"
slug: /commands/access/trustcmd
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Команды, доступные доверенным пользователям. По умолчанию: !ping, !mute, !help, !ban; остальные добавляются через !trustcmd add, лишние убираются через !trustcmd del. Нельзя выдавать: !unbanall, !vip, !bword/!mword и связанные, !gb, !af, !shield, !mode/!panic, !bterm, !set.

## Как использовать

```text
!trustcmd <add|del> <команда>
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-trustcmd.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-trustcmd.svg')} alt="Демонстрационный пример команды !trustcmd" /></a>

## Кому доступно

Модераторы и стример
