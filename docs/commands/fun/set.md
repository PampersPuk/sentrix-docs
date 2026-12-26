---
title: "!set"
description: "Личные настройки зрителя (действуют на всех каналах бота): город для {weather} и знак зодиака для {horoscope}."
sidebar_label: "!set — Личные настройки зрителя (действуют на всех"
slug: /commands/fun/set
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Личные настройки зрителя (действуют на всех каналах бота): город для \{weather\} и знак зодиака для \{horoscope\}. Без значения покажет сохранённое. Если город или знак не заданы, бот попросит указать их этой командой. Модератор создаёт команду погоды через `!link <название> {weather}` и гороскопа через `!link <название> {horoscope}`. При вызове команды можно передать город или знак зодиака; без аргумента используется личная настройка зрителя.

## Как использовать

```text
!set weather <город> | !set horoscope <знак зодиака>
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-set.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-set.svg')} alt="Демонстрационный пример команды !set" /></a>

## Кому доступно

Для всех
