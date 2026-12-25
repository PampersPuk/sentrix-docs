---
title: "!link"
description: "Создать или изменить команду с текстом для вызова зрителями или спама. !links — список команд."
sidebar_label: "!link — Создать или изменить команду с текстом для "
slug: /commands/channel/link
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Создать или изменить команду с текстом для вызова зрителями или спама. !links — список команд.

## Как использовать

```text
!link <название> <текст> | !links <public|private|offline|always>
```

## Пример

```text
!link тг Мой тг: https://t.me/username
```

Замените `username` на своё имя пользователя. Для вызова команды напишите `!тг`.

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/link.jpg?v=2')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/link.jpg?v=2')} alt="Пример ответа SentrixCore на !link" /></a>

Список публичных команд:

```text
!links public
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/links.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/links.jpg')} alt="Пример ответа SentrixCore на !links" /></a>


## Другие названия

`!links`

## Кому доступно

Модераторы и стример
