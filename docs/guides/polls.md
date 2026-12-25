---
title: Опросы
slug: /guides/polls
---

Опрос помогает быстро узнать мнение зрителей во время трансляции.



## Создать опрос

Укажите длительность, вопрос и варианты через `/`.

```text
!poll 60 Во что играем? / Minecraft / Terraria
```

Если время не указано, используется 60 секунд; варианты по умолчанию — «Да» и «Нет».

:::tip Подсказка
Сделайте варианты короткими, чтобы они помещались в интерфейсе голосования.
:::

## Завершить опрос

```text
!delpoll
```

:::note Доступ
Создавать и завершать опросы могут модераторы и стример при наличии нужных прав Twitch.
:::

## Результаты

После завершения результаты отображаются средствами Twitch.

<div className="sentrix-visual" aria-label="Опрос Twitch">
  <div className="sentrix-visual__top"><span>Опрос Twitch</span><span className="sentrix-visual__mark" /></div>
  <div className="sentrix-visual__canvas" />
</div>

## Команды этого раздела

- [`!poll`](/docs/commands/stream/poll)
- [`!delpoll`](/docs/commands/stream/delpoll)

:::warning Проверьте перед использованием
Для опросов необходимы соответствующие права и доступность функции в Twitch.
:::
