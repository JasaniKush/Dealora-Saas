'use client';

import { useLeads } from '@/context/LeadContext';
import Link from 'next/link';
import styles from './NotificationDropdown.module.css';

export default function NotificationDropdown({ isOpen, onClose }) {
  const { followUps, leads } = useLeads();

  const getMissedFollowUps = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return followUps.filter(f => new Date(f.scheduled_at) < today && f.status !== 'done').slice(0, 5);
  };

  const missed = getMissedFollowUps();
  const getLeadName = (id) => leads.find(l => l.id === id)?.name || 'Unknown';

  if (!isOpen) return null;

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <div className={styles.dropdown}>
        <div className={styles.header}>
          <h3 className={styles.title}>Notifications</h3>
          <span className={styles.count}>{missed.length} New</span>
        </div>
        
        <div className={styles.content}>
          <div className={styles.sectionTitle}>Urgent Follow-ups</div>
          {missed.length > 0 ? (
            missed.map(task => (
              <Link 
                key={task.id} 
                href="/follow-ups" 
                className={styles.item}
                onClick={onClose}
              >
                <div className={styles.dot} />
                <div className={styles.itemInfo}>
                  <div className={styles.itemText}>
                    Missed follow-up with <strong>{getLeadName(task.lead_id)}</strong>
                  </div>
                  <div className={styles.itemDate}>
                    Scheduled for {new Date(task.scheduled_at).toLocaleDateString()}
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className={styles.empty}>All caught up! No missed tasks.</div>
          )}
        </div>

        <Link href="/follow-ups" className={styles.footer} onClick={onClose}>
          View all tasks
        </Link>
      </div>
    </>
  );
}
