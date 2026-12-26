---
title: Опросы
slug: /guides/polls
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Опрос помогает быстро узнать мнение зрителей во время трансляции.



## Создать опрос

Укажите длительность, вопрос и варианты через `/`.

```text
!poll <длительность> <заголовок> / <вариант> / <вариант>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-poll.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-poll.svg')} alt="Демонстрационный пример команды !poll" /></a>

Если время не указано, используется 60 секунд; варианты по умолчанию — «Да» и «Нет».

:::tip Подсказка
Сделайте варианты короткими, чтобы они помещались в интерфейсе голосования.
:::

## Завершить опрос

```text
!delpoll
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-delpoll.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-delpoll.svg')} alt="Демонстрационный пример команды !delpoll" /></a>

:::note Доступ
Создавать и завершать опросы могут модераторы и стример при наличии нужных прав на платформе.
:::

## Результаты

После завершения результаты отображаются средствами платформы.

<div className="sentrix-visual" aria-label="Опрос">
  <div className="sentrix-visual__top"><span>Опрос</span><span className="sentrix-visual__mark" /></div>
  <div className="sentrix-visual__canvas" />
</div>

## Команды этого раздела

- [`!poll`](/docs/commands/stream/poll)
- [`!delpoll`](/docs/commands/stream/delpoll)

:::warning Проверьте перед использованием
Для опросов необходимы соответствующие права и доступность функции на платформе.
:::
