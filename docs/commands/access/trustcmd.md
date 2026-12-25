---
title: "!trustcmd"
description: "Команды, доступные доверенным пользователям."
sidebar_label: "!trustcmd — Команды, доступные доверенным пользователям"
slug: /commands/access/trustcmd
---

Команды, доступные доверенным пользователям. По умолчанию: !ping, !mute, !help, !ban; остальные добавляются командой (например !trustcmd add who), лишние убираются через !trustcmd del. Нельзя выдавать: !unbanall, !vip, !bword/!mword и связанные, !gb, !af, !shield, !mode/!panic, !bterm, !set.

## Как использовать

```text
!trustcmd <add|del> <команда>
```

## Пример

```text
!trustcmd add ping
```

## Кому доступно

Модераторы и стример
