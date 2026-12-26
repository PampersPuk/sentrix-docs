---
title: Защита чата
sidebar_label: Защита чата
slug: /guides/moderation
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Используйте режимы защиты, чтобы быстро ограничивать нарушения в чате и возвращать настройки после указанного времени.


:::tip Полезно знать
Перед использованием автоматических наказаний убедитесь, что правила канала настроены правильно.
:::

## Быстро защитить чат {#modes}

Режимы чата позволяют одной командой переключить настройки платформы и автоматически вернуть прежнее состояние через заданное время.

```text
!mode <режим> [время]
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-mode.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-mode.svg')} alt="Демонстрационный пример команды !mode" /></a>

Доступно модераторам и стримеру при наличии у бота нужных прав.

## Выбрать режим {#settings}

В коде предусмотрены calm, strict, lockdown, subs и emote. Выберите нужный уровень ограничений.

```text
!mode <calm|strict|lockdown|subs|emote> [время]
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-mode-lockdown.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-mode-lockdown.svg')} alt="Демонстрационный пример: !mode lockdown 10m" /></a>

`!panic [время]` — быстрый режим защиты; !mode off — завершение режима.

## Проверить доступ

Если команда не сработала, проверьте права модератора и разрешения самого бота на изменение параметров чата.

```text
!help mode
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/demo-guide-help-mode.svg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/demo-guide-help-mode.svg')} alt="Демонстрационный пример: !help mode" /></a>

В справочнике ниже доступны остальные команды модерации и точный синтаксис.

:::warning Проверьте перед использованием
Перед удалением правила убедитесь, что выбрана нужная фраза: настройка влияет на сообщения зрителей.
:::
