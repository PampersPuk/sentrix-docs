---
title: "!af"
description: "Новое: !af show — все настройки списком (ссылка в личку); !af test on — тестовый режим (нарушения только пишутся в…"
sidebar_label: "!af — Новое: !af show — все настройки списком (сс"
slug: /commands/moderation/af
---

Новое: !af show — все настройки списком (ссылка в личку); !af test on — тестовый режим (нарушения только пишутся в !modlog, без наказаний); !af warn on — первое нарушение только удаляет сообщение; !af vip on / !af sub on — не наказывать VIP / подписчиков (доверенных не наказывает всегда); !af symbols &lt;0.3–1&gt; — мусор из знаков; !af zalgo on. Антифлуд. Параметры: size, main size\|messages\|time, percent, spam, lang, video, unique, caps, emotes, emojis, word, max_word, links. Справка простым языком: !af help &lt;тема&gt;. Статистика: !af stats. Новое: !af commands on (команды в лимите спама), !af similar 0.85 (похожие сообщения), !af mentions 4, !af crowd users 4 time 15 (один текст от разных людей), !af raid users 5 time 20 mode strict for 10m (автоматический режим чата при волне нарушений). Таймауты: !timeouts. Полное описание: docs/ANTIFLOOD.md.

## Как использовать

```text
!af <on|off|mode 1-3|online|always|show|reset|…>
```

## Пример

```text
!af help caps
```


<img className="sentrix-chat-example" src={require('@site/static/img/examples/afhelp.jpg').default} alt="Пример ответа SentrixCore на !af" />

## Кому доступно

Модераторы и стример
