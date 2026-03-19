'use client';

import { useLeads } from '@/context/LeadContext';
import styles from './FollowUpCard.module.css';

export default function FollowUpCard({ followUp, type }) {
  const { leads, updateFollowUp, deleteFollowUp } = useLeads();
  const lead = leads.find(l => l.id === followUp.lead_id);

  if (!lead) return null;

  const handleComplete = () => {
    updateFollowUp({ ...followUp, status: 'done' });
  };

  const handleSnooze = () => {
    const newDate = new Date(followUp.scheduled_at);
    newDate.setHours(newDate.getHours() + 24); // Snooze by 24h
    updateFollowUp({ ...followUp, scheduled_at: newDate.toISOString() });
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${lead.phone.replace(/\D/g, '')}`, '_blank');
  };

  const getTimeString = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  const getDayString = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <div className={`${styles.card} ${styles[type]}`}>
      <div className={styles.header}>
        <div className={styles.leadInfo}>
          <div className={styles.leadName}>{lead.name}</div>
          <div className={styles.scheduled}>
            {type === 'today' ? `Today at ${getTimeString(followUp.scheduled_at)}` : 
             `${getDayString(followUp.scheduled_at)} at ${getTimeString(followUp.scheduled_at)}`}
          </div>
        </div>
        <div className={styles.rightActions}>
           <button className={`${styles.btnAction} ${styles.btnIcon}`} onClick={handleWhatsApp}>💬</button>
        </div>
      </div>

      <div className={styles.note}>
        "{followUp.note}"
      </div>

      <div className={styles.actions}>
        <div className={styles.leftActions}>
          <button className={styles.btnAction} onClick={handleSnooze}>Snooze 24h</button>
          <button className={styles.btnAction} onClick={() => deleteFollowUp(followUp.id)}>Delete</button>
        </div>
        <button className={`${styles.btnAction} ${styles.btnDone}`} onClick={handleComplete}>
          Mark Done ✓
        </button>
      </div>
    </div>
  );
}
