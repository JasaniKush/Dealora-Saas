'use client';

import { useState } from 'react';
import { useLeads } from '@/context/LeadContext';
import { useSubscription } from '@/context/SubscriptionContext';
import FollowUpCard from './FollowUpCard';
import AddFollowUpModal from './AddFollowUpModal';
import styles from './FollowUpList.module.css';

export default function FollowUpList() {
  const { followUps, loading } = useLeads();
  const { canAddFollowUp, triggerUpgrade } = useSubscription();

  if (loading) return <div className={styles.empty}>Loading follow-ups...</div>;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddClick = () => {
    if (canAddFollowUp()) {
      setIsModalOpen(true);
    } else {
      triggerUpgrade('Your trial has expired. Upgrade to Premium to continue scheduling follow-ups.');
    }
  };

  const getCategorizedFollowUps = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const missed = [];
    const scheduledToday = [];
    const upcoming = [];

    followUps.forEach(f => {
      if (f.status === 'done') return;
      
      const scheduledDate = new Date(f.scheduled_at);
      
      if (scheduledDate < today) {
        missed.push(f);
      } else if (scheduledDate >= today && scheduledDate < tomorrow) {
        scheduledToday.push(f);
      } else {
        upcoming.push(f);
      }
    });

    return { missed, today: scheduledToday, upcoming };
  };

  const { missed, today, upcoming } = getCategorizedFollowUps();

  return (
    <div className={styles.container}>
      <header className={styles.headerMain}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Follow-ups ({followUps.filter(f => f.status !== 'done').length})</h2>
        <button className={styles.addBtn} onClick={handleAddClick}>
          <span>+</span> Schedule Follow-up
        </button>
      </header>

      {/* Missed Section */}
      <div className={styles.section}>
        <div className={`${styles.sectionHeader} ${styles.missedHeader}`}>
          <h3 className={`${styles.sectionTitle} ${styles.missedTitle}`}>⚠️ Missed</h3>
          <span className={`${styles.count} ${styles.missedCount}`}>{missed.length}</span>
        </div>
        <div className={styles.grid}>
          {missed.map(f => <FollowUpCard key={f.id} followUp={f} type="missed" />)}
        </div>
        {missed.length === 0 && <div className={styles.empty}>No missed follow-ups. Great job!</div>}
      </div>

      {/* Today Section */}
      <div className={styles.section}>
        <div className={`${styles.sectionHeader} ${styles.todayHeader}`}>
          <h3 className={`${styles.sectionTitle} ${styles.todayTitle}`}>Today</h3>
          <span className={`${styles.count} ${styles.todayCount}`}>{today.length}</span>
        </div>
        <div className={styles.grid}>
          {today.map(f => <FollowUpCard key={f.id} followUp={f} type="today" />)}
        </div>
        {today.length === 0 && <div className={styles.empty}>No follow-ups scheduled for today.</div>}
      </div>

      {/* Upcoming Section */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Upcoming</h3>
          <span className={styles.count}>{upcoming.length}</span>
        </div>
        <div className={styles.grid}>
          {upcoming.map(f => <FollowUpCard key={f.id} followUp={f} type="upcoming" />)}
        </div>
        {upcoming.length === 0 && <div className={styles.empty}>No upcoming tasks.</div>}
      </div>

      <AddFollowUpModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
