---
title: "!af"
description: "Новое: !af show — все настройки списком (ссылка в личку); !af test on — тестовый режим (нарушения только пишутся в…"
sidebar_label: "!af — Новое: !af show — все настройки списком (сс"
slug: /commands/moderation/af
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Новое: !af show — все настройки списком (ссылка в личку); !af test on — тестовый режим (нарушения только пишутся в !modlog, без наказаний); !af warn on — первое нарушение только удаляет сообщение; !af vip on / !af sub on — не наказывать VIP / подписчиков (доверенных не наказывает всегда); !af symbols &lt;0.3–1&gt; — мусор из знаков; !af zalgo on. Антифлуд. Параметры: size, main size\|messages\|time, percent, spam, lang, video, unique, caps, emotes, emojis, word, max_word, links. Справка простым языком: !af help &lt;тема&gt;. Статистика: !af stats. Новое: !af commands on (команды в лимите спама), !af similar 0.85 (похожие сообщения), !af mentions 4, !af crowd users 4 time 15 (один текст от разных людей), !af raid users 5 time 20 mode strict for 10m (автоматический режим чата при волне нарушений). Таймауты: !timeouts. Полное описание: docs/ANTIFLOOD.md.

## Как использовать

```text
!af <on|off|mode 1-3|online|always|show|reset|…>
```

## Пример

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/af-on.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/af-on.jpg')} alt="Ответ SentrixCore на !af on" /></a>

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/af-status.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/af-status.jpg')} alt="Ответ SentrixCore на !af status" /></a>

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/af-off.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/af-off.jpg')} alt="Ответ SentrixCore на !af off" /></a>

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/afhelp.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/afhelp.jpg')} alt="Пример ответа SentrixCore на !af" /></a>

## Кому доступно

Модераторы и стример
