---
title: Доступ и роли
slug: /guides/access
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Некоторые действия может выполнять только стример, модератор или редактор бота. Права на платформе и права SentrixCore могут отличаться.


:::tip Полезно знать
Выдавайте доступ только тем пользователям, которым действительно нужно управление ботом.
:::

## Подключить канал

Пройдите авторизацию на платформе для SentrixCore.

```text
https://api.nightsentinel.ru/auth/streamer
```

## Проверить команду

Откройте справку конкретной команды, чтобы увидеть её назначение.

```text
!help <команда>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/help.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/help.jpg')} alt="Пример ответа SentrixCore на !help" /></a>

## Связать Telegram

Если у вас есть код привязки, используйте соответствующую команду на платформе.

```text
!tglink <код>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-tglink.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-tglink.svg')} alt="Демонстрационный пример команды !tglink" /></a>

:::warning Проверьте перед использованием
Не публикуйте коды привязки и токены доступа в общем чате.
:::
