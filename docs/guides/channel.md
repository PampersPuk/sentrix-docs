---
title: Свои команды
sidebar_label: Свои команды
slug: /guides/channel
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Создавайте собственные команды, назначайте альтернативные названия и управляйте их доступностью.


:::tip Полезно знать
Проверьте название и категорию трансляции перед изменением настроек канала.
:::

## Создать ответ на команду

Модератор или стример может создать текстовую команду для зрителей.

```text
!link <название> <текст>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/link.jpg?v=2')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/link.jpg?v=2')} alt="Пример ответа SentrixCore на !link" /></a>

Пользователь вызывает сохранённую команду по её названию.

## Добавить короткое имя

У одной команды могут быть дополнительные названия — алиасы.

```text
!alias <команда> add <алиас>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/alias.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/alias.jpg')} alt="Пример ответа SentrixCore на !alias" /></a>

Удалить алиас можно через `!alias <команда> del <алиас>`.

## Настроить доступ

Можно ограничить команду модераторами или разрешить её только вне эфира.

```text
!private <команда> <on|off>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/private.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/private.jpg')} alt="Пример ответа SentrixCore на !private" /></a>

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/offline.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/offline.jpg')} alt="Пример ответа SentrixCore на !offline" /></a>

`!offline <команда> on` — команда работает только офлайн.

## Удалить команду

Ненужные команды и их названия можно удалить из чата.

```text
!del <команда>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/del.jpg?v=2')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/del.jpg?v=2')} alt="Пример ответа SentrixCore на !del" /></a>

Перед удалением проверьте название — это действие меняет настройки канала.

:::warning Проверьте перед использованием
Для части команд нужны разрешения платформы и соответствующие права.
:::
