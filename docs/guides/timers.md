---
title: Таймеры
slug: /guides/timers
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Таймеры автоматически отправляют заданные сообщения в чат. Интервал и условия отправки определяются настройками команды.


:::tip Полезно знать
Создайте один таймер и убедитесь, что сообщение появляется с нужным интервалом.
:::

## Создать таймер {#create}

Выберите уже существующую команду и задайте интервал отправки.

```text
!timer <команда> <интервал в минутах> <кол-во сообщений бота>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/timer.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/timer.jpg')} alt="Пример ответа SentrixCore на !timer" /></a>

## Посмотреть таймеры {#manage}

Проверьте, какие таймеры включены и с каким режимом работают.

```text
!timers
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/timers-live.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/timers-live.jpg')} alt="Пример ответа SentrixCore на !timers" /></a>

## Изменить режим

При необходимости переключите отправку на время эфира или на постоянную работу.

```text
!timer <команда> <online|always>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-timer-always.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-timer-always.svg')} alt="Демонстрационный пример: !timer тг always" /></a>

## Удалить таймер

Используйте команду удаления таймера с именем сохранённой команды.

```text
!delt <команда>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/delt.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/delt.jpg')} alt="Пример ответа SentrixCore на !delt" /></a>

:::warning Проверьте перед использованием
Не выбирайте слишком короткие интервалы — автоматические сообщения могут мешать чату.
:::
