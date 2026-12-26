---
title: Переменные команд
sidebar_label: Переменные команд
slug: /guides/variables
---

import useBaseUrl from '@docusaurus/useBaseUrl';

В собственных командах можно подставлять данные о пользователе, канале и трансляции. Такие вставки называются переменными.


:::tip Полезно знать
Начните с одной переменной, проверьте результат и только затем добавляйте остальные.
:::

## Создать команду с переменной

```text
!link <название> <текст с {sender}>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-variable-sender.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-variable-sender.svg')} alt="Демонстрационный пример: !link привет Привет, {sender}!" /></a>

Когда зритель вызовет созданную команду, SentrixCore подставит имя отправителя вместо `{sender}`.

## Что можно подставлять

| Переменная | Что она показывает |
| --- | --- |
| `{sender}` | Отправитель команды |
| `{channel}` | Канал трансляции |
| `{uptime}` | Время текущей трансляции |
| `{followage}` | Длительность подписки на канал как фолловера |
| `{followcount}` | Количество фолловеров |
| `{subage}` | Срок платной подписки |
| `{weather}` | Погода |
| `{horoscope}` | Гороскоп |
| `{randint}` | Случайное число |
| `{query}` | Переданный текст после команды |

Существуют и другие переменные: `accountage`, `chatter`, `commands`, `countdown`, `countup`, `emote`, `fromindex`, `index`, `math`, `pick`, `subcount`.

## Использовать аргумент

```text
!link <название> <текст с {query}>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-variable-query.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-variable-query.svg')} alt="Демонстрационный пример: !link эхо Вы написали: {query}" /></a>

После вызова команды с текстом бот использует переданный аргумент для `{query}`.

## Почему некоторые значения не появляются

Для данных о фолловерах бот должен иметь права модератора и разрешение платформы на чтение фолловеров. Данные о платных подписках требуют соответствующих разрешений стримера. Переменная погоды использует внешний сервис.

Если часть данных недоступна, проверьте, что канал и бот авторизованы с нужными разрешениями.

:::warning Проверьте перед использованием
Неверно написанное имя переменной может отобразиться как обычный текст.
:::
