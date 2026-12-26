import React, {useEffect, useState} from 'react';
import styles from './styles.module.css';
import useBaseUrl from '@docusaurus/useBaseUrl';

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
  const snapshotUrl = useBaseUrl('/status.json');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const response = await fetch(API_URL, {cache: 'no-store', signal: AbortSignal.timeout(8000)});
        if (!response.ok) throw new Error('Status unavailable');
        const result = await response.json();
        if (active) { setStatus(result && typeof result.online === 'boolean' ? result : null); setChecked(true); }
      } catch {
        const snapshot = await fetch(snapshotUrl, {cache: 'no-store', signal: AbortSignal.timeout(8000)})
          .then((response) => response.ok ? response.json() : null)
          .catch(() => null);
        const snapshotValid = typeof snapshot?.online === 'boolean' &&
          Number.isInteger(snapshot.channelCount) && snapshot.channelCount >= 0 &&
          Number.isFinite(Date.parse(snapshot.checkedAt));
        if (active) { setStatus(snapshotValid ? {...snapshot, snapshot: true} : null); setChecked(true); }
      }
    }
    load();
    const interval = window.setInterval(load, 60000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, [snapshotUrl]);

  const online = status?.online === true;
  const label = !checked ? 'Проверяем статус…' : !status ? 'Статус недоступен' :
    status.snapshot ? (online ? 'Бот работал' : 'Бот был не в сети') :
    online ? 'Бот работает' : 'Бот не в сети';
  return (
    <section className={styles.status} aria-label="Статус SentrixCore" aria-live="polite">
      <div className={styles.label}>
        <span className={`${styles.dot} ${online && !status?.snapshot ? styles.online : ''}`} />
        <span>{label}</span>
      </div>
      <div className={styles.details}>
        <span>Каналов: <strong>{Number.isInteger(status?.channelCount) && status.channelCount >= 0 ? status.channelCount : '—'}</strong></span>
        <span>Аптайм: <strong>{online && Number.isFinite(status.uptimeSeconds) ? formatUptime(status.uptimeSeconds) : '—'}</strong></span>
      </div>
      {status?.snapshot && <span className={styles.snapshot}>Последняя проверка: {new Date(status.checkedAt).toLocaleString('ru-RU', {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'})}</span>}
    </section>
  );
}
