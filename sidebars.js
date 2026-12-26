const group = (label, items, docId) => ({
  type: 'category',
  label,
  collapsed: true,
  ...(docId ? {link: {type: 'doc', id: docId}} : {}),
  items,
});
const section = (doc, heading, label) => ({
  type: 'link',
  key: doc + '-' + heading,
  label,
  href: '/docs/' + doc + '#' + heading,
});
module.exports = {
  documentation: [
    'start',
    {type: 'link', label: 'Добавить бота', href: 'https://api.sentrix-matrix.ru/auth/streamer'},
    'commands/index',
    {type: 'html', value: '<span class="sentrix-nav-section">РАЗДЕЛЫ</span>'},
    group('Свои команды', [
      'guides/variables',
      'commands/channel-index',
    ], 'guides/chat-commands'),
    group('Модерация', [
      'guides/antiflood',
      'commands/moderation-index',
    ], 'guides/moderation'),
    group('Музыка', [
      section('guides/music', 'setup', 'Включение заказов'),
      section('guides/music', 'queue', 'Очередь'),
      section('guides/music', 'playback', 'Воспроизведение'),
      section('guides/music', 'limits', 'Ограничения'),
      section('guides/music', 'obs', 'Плеер в OBS'),
    ], 'guides/music'),
    'guides/polls',
    'guides/predictions',
    group('Баллы и игры', [
      {type: 'doc', id: 'guides/entertainment', label: 'Игры в чате'},
      {type: 'link', label: 'Игровые команды', href: '/docs/commands/fun'},
    ], 'guides/points'),
    group('Таймеры', [
      section('guides/timers', 'create', 'Создание'),
      section('guides/timers', 'manage', 'Управление'),
    ], 'guides/timers'),
    group('Управление стримом', ['commands/stream-index'], 'guides/channel'),
    group('Права и доступ', ['commands/access-index'], 'guides/access'),
    'commands/bot-index',
    {type: 'html', value: '<span class="sentrix-nav-section">ИНФОРМАЦИЯ</span>'},
    'limits',
    'updates',
    'feedback',
  ],
};