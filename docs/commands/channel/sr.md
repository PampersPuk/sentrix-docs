---
title: "!sr"
description: "Заказ музыки за баллы канала: зритель активирует награду «Заказ музыки» и пишет в поле ввода ссылку на трек…"
sidebar_label: "!sr — Заказ музыки за баллы канала: зритель актив"
slug: /commands/channel/sr
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Заказ музыки за баллы канала: зритель активирует награду «Заказ музыки» и пишет в поле ввода ссылку на трек YouTube (с ключом YOUTUBE_API_KEY — и название). Трек встаёт в очередь и играет в оверлее OBS (источник «Браузер»), там же плашка «сейчас играет». !song и !sr — что играет и очередь (всем); управление — модераторам и редакторам бота; !sr on\|off включает и выключает награду. Мини-приложение Telegram: /music.

## Как использовать

```text
!sr [queue] | on|off | reward <цена> | skip | pause | play | vol <0-100> | add <ссылка> | del <№|ник> | top <№|ник> | clear | link | max <N> | user <N> | time <мин> | announce <on|off>; !song
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-sr.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-sr.svg')} alt="Демонстрационный пример команды !sr" /></a>

## Другие названия

`!music, !музыка, !song, !трек`

## Кому доступно

Зрители и модераторы (по действию)
