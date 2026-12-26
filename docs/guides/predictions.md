---
title: Прогнозы
sidebar_label: Прогнозы
slug: /guides/predictions
---

import useBaseUrl from '@docusaurus/useBaseUrl';

Для работы с прогнозами нужны соответствующие разрешения платформы.


:::tip Полезно знать
Объявите варианты исхода до начала прогноза и объясните, когда будет подведён итог.
:::

## Подготовить прогноз

Прогнозы требуют авторизации стримера с соответствующими правами. Сначала можно проверить формат команды без публикации.

```text
!testpred <время> <заголовок> / <исход> / <исход>
```

Команда проверяет синтаксис и не создаёт прогноз.

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/testpred.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/testpred.jpg')} alt="Пример ответа SentrixCore на !testpred" /></a>

## Проверить состояние

Модератор или стример может запросить состояние текущего прогноза и его исходов.

```text
!statuspred
```

<a className="sentrix-chat-example-link" href={useBaseUrl('/img/examples/statuspred.jpg')} target="_blank" rel="noopener noreferrer"><img className="sentrix-chat-example" src={useBaseUrl('/img/examples/statuspred.jpg')} alt="Пример ответа SentrixCore на !statuspred" /></a>

Фактическая доступность зависит от платформы и разрешений канала.

:::warning Проверьте перед использованием
Перед подтверждением результата проверьте выбранный исход: это влияет на участников.
:::
