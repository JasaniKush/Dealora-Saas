'use client';

import { useState } from 'react';
import styles from './Settings.module.css';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const router = useRouter();
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@agency.com',
    phone: '9876543210',
    agency: 'Premium Realty',
    city: 'Bangalore'
  });

  const [notifications, setNotifications] = useState({
    dailySummary: true,
    missedAlerts: true,
    whatsappReminders: false
  });

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    alert('Profile updated successfully! (Mock)');
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      router.push('/login');
    }
  };

  const resetData = () => {
    if (confirm('DANGER: This will clear all mock leads and follow-ups. Continue?')) {
      window.location.reload(); // Resets React state to initial mock data
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Settings</h1>
        <p className={styles.subtitle}>Manage your account, preferences, and agency profile.</p>
      </header>

      {/* Profile Section */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Profile Information</h2>
        </div>
        <form className={styles.sectionContent} onSubmit={handleProfileUpdate}>
          <div className={styles.formGrid}>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Full Name</label>
              <input 
                className={styles.input} 
                value={profile.name} 
                onChange={e => setProfile({...profile, name: e.target.value})}
              />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Email Address</label>
              <input 
                className={styles.input} 
                value={profile.email} 
                onChange={e => setProfile({...profile, email: e.target.value})}
              />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Phone Number</label>
              <input 
                className={styles.input} 
                value={profile.phone} 
                onChange={e => setProfile({...profile, phone: e.target.value})}
              />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Agency Name</label>
              <input 
                className={styles.input} 
                value={profile.agency} 
                onChange={e => setProfile({...profile, agency: e.target.value})}
              />
            </div>
          </div>
          <div className={styles.footer} style={{ border: 'none', padding: '24px 0 0 0' }}>
            <button type="submit" className={styles.btnPrimary}>Save Changes</button>
          </div>
        </form>
      </section>

      {/* Notifications Section */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>CRM Preferences</h2>
        </div>
        <div className={styles.sectionContent}>
          <div className={styles.optionItem}>
            <div className={styles.optionInfo}>
              <div className={styles.optionLabel}>Daily Summary Email</div>
              <div className={styles.optionDesc}>Receive a list of today's follow-ups every morning at 8 AM.</div>
            </div>
            <input 
              type="checkbox" 
              checked={notifications.dailySummary} 
              onChange={e => setNotifications({...notifications, dailySummary: e.target.checked})} 
            />
          </div>
          <div className={styles.optionItem}>
            <div className={styles.optionInfo}>
              <div className={styles.optionLabel}>Overdue Task Alerts</div>
              <div className={styles.optionDesc}>Push notifications for follow-ups that move into the 'Missed' status.</div>
            </div>
            <input 
              type="checkbox" 
              checked={notifications.missedAlerts} 
              onChange={e => setNotifications({...notifications, missedAlerts: e.target.checked})} 
            />
          </div>
          <div className={styles.optionItem}>
            <div className={styles.optionInfo}>
              <div className={styles.optionLabel}>WhatsApp Reminders</div>
              <div className={styles.optionDesc}>Automated reminders sent directly to your WhatsApp.</div>
            </div>
            <input 
              type="checkbox" 
              checked={notifications.whatsappReminders} 
              onChange={e => setNotifications({...notifications, whatsappReminders: e.target.checked})} 
            />
          </div>
        </div>
      </section>

      {/* Danger Zone */}
      <section className={styles.section} style={{ borderColor: '#fee2e2' }}>
        <div className={`${styles.sectionHeader} ${styles.dangerHeader}`} style={{ background: '#fff5f5' }}>
          <h2 className={`${styles.sectionTitle} ${styles.dangerTitle}`}>Danger Zone</h2>
        </div>
        <div className={styles.sectionContent}>
          <div className={styles.optionItem}>
            <div className={styles.optionInfo}>
              <div className={styles.optionLabel}>Reset Application State</div>
              <div className={styles.optionDesc}>Clear all active session data and revert to initial mock leads.</div>
            </div>
            <button className={styles.btnDanger} onClick={resetData}>Reset Data</button>
          </div>
          <div className={styles.optionItem}>
            <div className={styles.optionInfo}>
              <div className={styles.optionLabel}>Sign Out</div>
              <div className={styles.optionDesc}>Terminate your current session and return to the login screen.</div>
            </div>
            <button className={styles.btnSecondary} onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </section>
    </div>
  );
}
