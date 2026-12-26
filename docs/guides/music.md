---
title: Музыка
sidebar_label: Музыка
slug: /guides/music
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Заказы музыки позволяют зрителям формировать очередь через награду за баллы канала. Управление доступно стримеру и пользователям с нужными правами.



## Как устроены заказы {#orders}

Зрители заказывают музыку через награду за баллы канала, прикладывая ссылку YouTube. Бот собирает очередь, а стример управляет воспроизведением.

```text
!sr
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-sr-now.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-sr-now.svg')} alt="Демонстрационный пример: !sr" /></a>

Для зрителей: !sr показывает текущий трек, ближайшие позиции и доступность заказов.

## Включить приём заказов {#setup}

Модератор или редактор бота включает музыку и настраивает награду за баллы канала. Если функция запрещена владельцем бота, включить её самостоятельно нельзя.

```text
!sr on
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-sr-on.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-sr-on.svg')} alt="Демонстрационный пример: !sr on" /></a>

Стоимость награды: `!sr reward <цена>`. Удалить награду: !sr reward del.

## Посмотреть очередь {#queue}

Зритель может увидеть первые позиции и узнать, что играет прямо сейчас.

```text
!sr queue
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-sr.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-sr.svg')} alt="Демонстрационный пример команды !sr" /></a>

Дополнительно: !song или !трек.

## Управлять воспроизведением {#playback}

Модератор или редактор бота может пропустить трек, поставить на паузу, продолжить и изменить громкость.

```text
!sr skip
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-sr-skip.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-sr-skip.svg')} alt="Демонстрационный пример: !sr skip" /></a>

Также: !sr pause, !sr play, `!sr vol <0-100>`.

## Настроить ограничения {#limits}

Ограничьте общую очередь, число треков на пользователя и максимальную длительность заказа.

```text
!sr max <число>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-sr-max.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-sr-max.svg')} alt="Демонстрационный пример: !sr max 20" /></a>

`!sr user <число>` — лимит на зрителя; `!sr time <минуты>` — максимальная длительность в минутах.

## Добавить и изменить порядок {#edit}

Модератор может вручную добавить ссылку, удалить позицию или поднять её наверх.

```text
!sr add <ссылка>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-sr-add.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-sr-add.svg')} alt="Демонстрационный пример: !sr add &lt;ссылка YouTube&gt;" /></a>

`!sr del <позиция|ник>` — удалить позицию; `!sr top <позиция|ник>` — поднять её в начало.

## Вывести плеер в OBS {#obs}

Команда выдаёт персональную ссылку на оверлей. Её нужно добавить в OBS как источник «Браузер».

```text
!sr link
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-sr-link.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-sr-link.svg')} alt="Демонстрационный пример: !sr link" /></a>

Ссылку оверлея не публикуйте. Если личное сообщение недоступно, бот направит в Telegram Mini App (/music).

## Команды музыки

Для просмотра текущего трека и очереди используйте `!sr` и `!sr queue`. Команды управления описаны в шагах выше.

:::warning Проверьте перед использованием
Управление очередью и воспроизведением должно оставаться доступно только участникам с нужными правами.
:::
