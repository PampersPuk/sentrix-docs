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
    <Layout title="Документация" description="Руководства и команды SentrixCore">
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.intro}>
            <h1>Документация<br/>Sentrix<span>Core</span></h1>
            <p className={styles.lead}>Настраивайте команды, модерируйте чат и управляйте интерактивами своего канала. Все инструкции и синтаксис в одном месте.</p>
            <div className={styles.actions}>
              <Link className={styles.primary} to="/docs/start">Начать работу <span aria-hidden="true">→</span></Link>
            </div>
            <div className={styles.statusWrap}><StatusCard/></div>
          </div>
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
        </section>
      </main>
    </Layout>
  );
}
