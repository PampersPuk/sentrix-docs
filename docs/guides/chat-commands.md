---
title: Свои команды
sidebar_label: Свои команды
slug: /guides/chat-commands
---

import useBaseUrl from '@docusaurus/useBaseUrl';

С помощью собственных команд можно быстро отвечать зрителям, делиться ссылками и добавлять полезные сообщения для чата.

## Создать команду

Придумайте короткое название и укажите ответ, который бот должен отправлять в чат.

```text
!link тг Мой тг: https://t.me/username
```

Замените `username` на своё имя пользователя в Telegram. После создания зрители смогут вызвать команду `!тг`.

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/link.jpg?v=2')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/link.jpg?v=2')} alt="Создание и вызов команды !тг" /></a>

## Посмотреть команды

```text
!links
```

Список поможет проверить, какие команды уже существуют на канале.

## Добавить другое название

Алиас позволяет вызывать одну и ту же команду по нескольким именам.

```text
!alias тг add telegram
```

В этом примере `telegram` становится дополнительным названием команды `тг`.

## Ограничить доступ

Если команда предназначена только модераторам, настройте её доступ.

```text
!private тг on
```

Вернуть обычный доступ можно с помощью `!private тг off`.

:::note Доступ
Создание, удаление и изменение команд доступно стримеру и модераторам с соответствующими правами.
:::

## Удалить команду

```text
!del тг
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/del.jpg?v=2')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/del.jpg?v=2')} alt="Удаление команды !тг" /></a>

:::warning Перед удалением
Проверьте название: команда с таким именем будет удалена. Если нужно изменить только дополнительное название, используйте управление алиасами.
:::

## Команды этого раздела

- [Создание и настройка команды](/docs/commands/channel/link)
- [Дополнительные названия](/docs/commands/channel/alias)
- [Доступ к командам](/docs/commands/channel/private)
- [Удаление команды](/docs/commands/channel/del)
- [Переменные в ответах](/docs/guides/variables)
