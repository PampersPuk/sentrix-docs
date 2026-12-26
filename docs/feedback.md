---
title: Идеи и ошибки
sidebar_label: Идеи и ошибки
slug: /feedback
description: Как предложить функцию или сообщить об ошибке SentrixCore.
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Идеи и ошибки

Помочь развитию SentrixCore можно прямо в чате через команды обратной связи.

## Предложить идею

Опишите, какую функцию хотите добавить и чем она будет полезна.

```text
!idea <текст идеи>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-idea.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-idea.svg')} alt="Демонстрационный пример команды !idea" /></a>

Поддерживается также команда `!идея`.

## Сообщить об ошибке

Напишите, какую команду использовали, что произошло и какой результат ожидали.

```text
!bug <что случилось, какая команда, что ожидали>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-bug.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-bug.svg')} alt="Демонстрационный пример команды !bug" /></a>

Можно воспользоваться общей командой:

```text
!feedback [баг|идея] <текст>
```

:::tip Как описать проблему
Укажите название команды, последовательность действий и результат. Такой отчёт проще воспроизвести и исправить.
:::

## Ограничения отправки

Текст должен содержать от **10 до 600 символов**. Между сообщениями действует пауза **2 минуты**. Для идей и ошибок общий лимит — **10 сообщений за сутки**.

Доступ предусмотрен для стримера, модераторов и доверенных пользователей.

:::warning Безопасность
Не отправляйте токены, пароли, закрытые ссылки и персональные данные других людей.
:::

## Куда отправляется сообщение

Сообщения из команд `!idea` и `!bug` передаются владельцу бота в Telegram согласно описанию этих команд.

Подробности: [`!idea`](/docs/commands/bot/idea) и [`!bug`](/docs/commands/bot/bug).
