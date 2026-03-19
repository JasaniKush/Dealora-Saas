'use client';

import { useState } from 'react';
import { useLeads } from '@/context/LeadContext';
import GlobalSearch from './GlobalSearch';
import NotificationDropdown from './NotificationDropdown';
import styles from './Navbar.module.css';

export default function Navbar({ onMenuClick, title = 'Dashboard' }) {
  const { followUps } = useLeads();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Calculate missed follow-ups for the badge
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const missedCount = followUps.filter(f => new Date(f.scheduled_at) < today && f.status !== 'done').length;

  return (
    <header className={styles.navbar}>
      <div className={styles.left}>
        <button 
          className={styles.menuButton} 
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          ☰
        </button>
        <h1 className={styles.title}>{title}</h1>
      </div>

      <div className={styles.right}>
        <div style={{ position: 'relative' }}>
          <button 
            className={styles.iconButton} 
            aria-label="Notifications"
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
          >
            🔔
            {missedCount > 0 && <span className={styles.badge}>{missedCount}</span>}
          </button>
          <NotificationDropdown 
            isOpen={isNotificationsOpen} 
            onClose={() => setIsNotificationsOpen(false)} 
          />
        </div>

        <button 
          className={styles.iconButton} 
          aria-label="Search"
          onClick={() => setIsSearchOpen(true)}
        >
          🔍
        </button>
      </div>

      <GlobalSearch 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />
    </header>
  );
}
