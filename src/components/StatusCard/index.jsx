import React, {useEffect, useState} from 'react';
import styles from './styles.module.css';

const API_URL = 'https://api.nightsentinel.ru/api/status';

function formatUptime(seconds) {
  const duration = Math.max(0, Math.floor(Number(seconds) || 0));
  const hours = Math.floor(duration / 3600);
  const minutes = Math.floor((duration % 3600) / 60);
  return hours ? `${hours} ч ${minutes} мин` : `${minutes} мин`;
}

export default function StatusCard() {
  const [status, setStatus] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const response = await fetch(API_URL, {cache: 'no-store'});
        if (!response.ok) throw new Error('Status unavailable');
        const result = await response.json();
        if (active) { setStatus(result && typeof result.online === 'boolean' ? result : null); setChecked(true); }
      } catch {
        if (active) { setStatus(null); setChecked(true); }
      }
    }
    load();
    const interval = window.setInterval(load, 60000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const online = status?.online === true;
  const label = !checked ? 'Проверяем статус…' : !status ? 'Статус недоступен' : online ? 'Бот работает' : 'Бот не в сети';
  return (
    <section className={styles.status} aria-label="Статус SentrixCore" aria-live="polite">
      <div className={styles.label}>
        <span className={`${styles.dot} ${online ? styles.online : ''}`} />
        <span>{label}</span>
      </div>
      <div className={styles.details}>
        <span>Каналов: <strong>{Number.isInteger(status?.channelCount) && status.channelCount >= 0 ? status.channelCount : '—'}</strong></span>
        <span>Аптайм: <strong>{online ? formatUptime(status.uptimeSeconds) : '—'}</strong></span>
      </div>
    </section>
  );
}
