import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import StatusCard from '../components/StatusCard';
import styles from './index.module.css';

const features = [
  {title: 'Свои команды', description: 'Создание ответов, алиасы и доступ к командам.', to: '/docs/guides/chat-commands'},
  {title: 'Модерация', description: 'Настройка защиты чата и управление ограничениями.', to: '/docs/guides/moderation'},
  {title: 'Музыка', description: 'Заказы зрителей, очередь и управление плеером.', to: '/docs/guides/music'},
  {title: 'Таймеры', description: 'Автоматические сообщения по расписанию.', to: '/docs/guides/timers'},
  {title: 'Опросы и прогнозы', description: 'Голосования, варианты ответа и результаты.', to: '/docs/guides/polls'},
  {title: 'Баллы и игры', description: 'Баланс зрителей и интерактивы в чате.', to: '/docs/guides/points'},
];

export default function Home() {
  return (
    <Layout title="Документация" description="Руководства и команды Twitch-бота SentrixCore">
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Twitch-бот SentrixCore</p>
            <h1>Документация<br/>Sentrix<span>Core</span></h1>
            <p className={styles.lead}>Настраивайте команды, модерируйте чат и управляйте интерактивами своего канала. Все инструкции и синтаксис в одном месте.</p>
            <div className={styles.actions}>
              <Link className={styles.primary} to="/docs/start">Начать работу <span aria-hidden="true">→</span></Link>
              <Link className={styles.secondary} to="/docs/commands">Все команды</Link>
            </div>
          </div>
          <aside className={styles.quick} aria-label="Быстрый старт">
            <h2>Быстрый старт</h2>
            <p>Подключите бота к каналу и проверьте доступные команды.</p>
            <div className={styles.example}>
              <code>!help</code>
              <span>Список доступных команд</span>
            </div>
            <Link className={styles.quickLink} to="https://api.nightsentinel.ru/auth/streamer">Подключить бота <span aria-hidden="true">↗</span></Link>
            <div className={styles.statusWrap}><StatusCard/></div>
          </aside>
        </section>

        <section className={styles.content} aria-label="Разделы документации">
          <div className={styles.sectionHeading}>
            <h2>Руководства</h2>
            <Link to="/docs/commands">Справочник команд <span aria-hidden="true">→</span></Link>
          </div>
          <div className={styles.cards}>
            {features.map(item => (
              <Link key={item.to} to={item.to} className={styles.card}>
                <div className={styles.cardHeading}><h3>{item.title}</h3><span aria-hidden="true">↗</span></div>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
          <div className={styles.more}>
            <Link to="/docs/guides/predictions">Прогнозы</Link>
            <Link to="/docs/guides/access">Права и доступ</Link>
            <Link to="/docs/limits">Ограничения</Link>
            <Link to="/docs/updates">Обновления</Link>
            <Link to="/docs/feedback">Обратная связь</Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
