---
title: Антифлуд
sidebar_label: Антифлуд
slug: /guides/antiflood
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Антифлуд помогает автоматически ограничивать повторяющиеся сообщения, слишком частую отправку текста и другие нарушения. Настройки задаются отдельно для каждого канала. Управлять ими может стример или модератор.


:::tip Полезно знать
Сначала проверьте текущие настройки командой `!af status`. Меняйте ограничения по одному и проверяйте результат.
:::

## Включить защиту

```text
!af on
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-af-on.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-af-on.svg')} alt="Демонстрационный пример: !af on" /></a>

Чтобы выключить фильтр, используйте `!af off`. Проверить активные настройки можно через `!af status`.

## Выбрать уровень проверки

```text
!af mode <1|2|3>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-af-mode.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-af-mode.svg')} alt="Демонстрационный пример: !af mode 2" /></a>

- Режим **1** отслеживает частоту отправки и повторы.
- Режим **2** дополнительно проверяет CAPS и ссылки.
- Режим **3** добавляет длину сообщения, слова и количество эмодзи.

Для более строгой проверки выберите `!af mode 2` или `!af mode 3`.

## Ограничить поток сообщений

```text
!af limit <сообщения> <секунды>
```

Лимит частоты задаётся количеством сообщений и окном в секундах. Для повторяющихся сообщений есть отдельная настройка:

```text
!af repeat <повторы> <секунды>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-af-rate.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-af-rate.svg')} alt="Демонстрационный пример: !af limit 5 10" /></a>

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-af-repeat.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-af-repeat.svg')} alt="Демонстрационный пример: !af repeat 3 20" /></a>

## Задать длительность блокировки

```text
!af timeout <секунды>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-af-timeout.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-af-timeout.svg')} alt="Демонстрационный пример: !af timeout 60" /></a>

После обнаружения нарушения бот применяет настроенное временное ограничение. Актуальные лимиты можно посмотреть через `!timeouts`.

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/timeouts.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/timeouts.jpg')} alt="Пример ответа SentrixCore на !timeouts" /></a>

## Настроить ссылки и слова

```text
!af links on
!af word add <слово>
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-af-links.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-af-links.svg')} alt="Демонстрационный пример: !af links on" /></a>

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-af-word.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-af-word.svg')} alt="Демонстрационный пример: !af word add спам_фраза" /></a>

Эти проверки действуют в соответствующих режимах антифлуда. Отдельное слово можно удалить через `!af word del <слово>`.

## Включать фильтр только во время эфира

```text
!af online
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-af-online.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-af-online.svg')} alt="Демонстрационный пример: !af online" /></a>

Для постоянной защиты используется `!af always`.

## Дополнительные настройки

Команды `!af similar`, `!af mentions`, `!af crowd` и `!af raid` позволяют настраивать похожие сообщения, массовые упоминания и реакции на волны нарушений. Для просмотра всех аргументов используйте:

```text
!af help
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/afhelp.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/afhelp.jpg')} alt="Пример ответа SentrixCore на !af" /></a>

:::warning Проверьте перед использованием
Слишком строгая фильтрация может затронуть обычные сообщения зрителей. Начните с мягких ограничений.
:::
