---
title: Баллы зрителей
sidebar_label: Баллы зрителей
slug: /guides/points
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Зрители могут получать баллы, сравнивать результаты и тратить их на игры или платные команды. Настройки баллов зависят от конкретного канала.


:::tip Полезно знать
Проверьте текущие правила начисления баллов до изменения экономики канала.
:::

## Проверить баланс {#points}

```text
!points
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/points.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/points.jpg')} alt="Пример ответа SentrixCore на !points" /></a>

Чтобы посмотреть баланс другого зрителя, используйте `!points <ник>`.

## Посмотреть рейтинг {#settings}

```text
!top
```

Команда показывает рейтинг зрителей по баллам. Чтобы посмотреть рейтинг только текущего канала, используется аргумент `here`.

```text
!top [число до 10] here
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-top.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-top.svg')} alt="Демонстрационный пример команды !top" /></a>

Своё место можно узнать через `!rank`.

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/rank.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/rank.jpg')} alt="Пример ответа SentrixCore на !rank" /></a>

## Получить ежедневный бонус

```text
!daily
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-daily.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-daily.svg')} alt="Демонстрационный пример команды !daily" /></a>

Бонус доступен, если он включён в настройках канала. Повторное получение возможно через 20 часов.

## Передать баллы

```text
!give <ник> <число | all>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-give.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-give.svg')} alt="Демонстрационный пример команды !give" /></a>

Команда переводит часть ваших баллов другому пользователю.

## Сыграть на баллы

```text
!gamble <ставка | all>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-gamble.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-gamble.svg')} alt="Демонстрационный пример команды !gamble" /></a>

Другие варианты — `!slots`, `!roulette` и `!duel`. Результат может быть как выигрышным, так и проигрышным.

## Настройки для стримера

```text
!economy <on|off>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-economy-on.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-economy-on.svg')} alt="Демонстрационный пример: !economy on" /></a>

Управление начислениями, ежедневным бонусом и доступностью системы баллов выполняется через `!economy`. Некоторые действия могут требовать дополнительных прав.

:::warning Проверьте перед использованием
При изменении баланса убедитесь, что выбрали нужного пользователя и указали правильное число.
:::
