'use client';

import { useState, useEffect } from 'react';
import { useLeads } from '@/context/LeadContext';
import { useSubscription } from '@/context/SubscriptionContext';
import styles from './Dashboard.module.css';

export default function DashboardPage() {
  const { leads, followUps, activities, loading } = useLeads();
  const { hasAdvancedFeatures, triggerUpgrade } = useSubscription();

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  // Stats Logic
  const totalLeads = leads.length;
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const todayFollowUps = followUps.filter(f => {
    const d = new Date(f.scheduled_at);
    return d >= today && d < tomorrow && f.status !== 'done';
  }).length;

  const missedFollowUps = followUps.filter(f => {
    const d = new Date(f.scheduled_at);
    return d < today && f.status !== 'done';
  }).length;

  const closedDeals = leads.filter(l => l.stage === 'Closed Won').length;

  const getRecentActivities = () => {
    return [...activities].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 5);
  };

  const getLeadName = (id) => leads.find(l => l.id === id)?.name || 'Unknown';

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Welcome back!</h1>
        <p className={styles.subtitle}>Here is what's happening today in your CRM.</p>
      </header>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.blue}`}>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Total Leads</span>
            <span className={styles.statValue}>{totalLeads}</span>
          </div>
          <div className={styles.statIcon}>👥</div>
        </div>

        <div className={`${styles.statCard} ${styles.orange}`}>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Today's Tasks</span>
            <span className={styles.statValue}>{todayFollowUps}</span>
          </div>
          <div className={styles.statIcon}>⏰</div>
        </div>

        <div className={`${styles.statCard} ${styles.red}`}>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Missed Tasks</span>
            <span className={styles.statValue}>{missedFollowUps}</span>
          </div>
          <div className={styles.statIcon}>⚠️</div>
        </div>

        <div className={`${styles.statCard} ${styles.green}`}>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Closed Deals</span>
            <span className={styles.statValue}>{closedDeals}</span>
          </div>
          <div className={styles.statIcon}>💰</div>
        </div>
      </div>

      <div className={styles.contentGrid}>
        {/* Recent Activity */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Recent Activity</h2>
          <div className={styles.activityList}>
            {getRecentActivities().map(activity => (
              <div key={activity.id} className={styles.activityItem}>
                <div className={styles.activityDot} />
                <div className={styles.activityContent}>
                  <p className={styles.activityText}>
                    <strong>{getLeadName(activity.lead_id)}</strong>: {activity.description}
                  </p>
                  <span className={styles.activityTime}>
                    {isMounted 
                      ? new Date(activity.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      : '--:--'}
                  </span>
                </div>
              </div>
            ))}
            {getRecentActivities().length === 0 && (
              <p className={styles.empty}>No recent activity.</p>
            )}
          </div>
        </section>

        {/* Quick Actions / Info */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Daily Focus</h2>
          <div className={styles.focusCard}>
            <div className={styles.focusItem}>
              <div className={styles.focusIcon} style={{ background: '#fee2e2' }}>🔥</div>
              <div>
                <div className={styles.focusLabel}>Hot Leads</div>
                <div className={styles.focusValue}>{leads.filter(l => l.tag === 'Hot').length}</div>
              </div>
            </div>
            <div className={styles.focusItem}>
              <div className={styles.focusIcon} style={{ background: '#fef3c7' }}>⭐</div>
              <div>
                <div className={styles.focusLabel}>Site Visits</div>
                <div className={styles.focusValue}>{leads.filter(l => l.stage === 'Site Visit').length}</div>
              </div>
            </div>
            <div className={styles.focusItem}>
              <div className={styles.focusIcon} style={{ background: '#dcfce7' }}>💸</div>
              <div>
                <div className={styles.focusLabel}>In Negotiation</div>
                <div className={styles.focusValue}>{leads.filter(l => l.stage === 'Negotiation').length}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Advanced Analytics */}
        <section className={styles.section} style={{ gridColumn: '1 / -1' }}>
          <h2 className={styles.sectionTitle}>Advanced Reports</h2>
          <div className={styles.analyticsCard}>
            
            {!hasAdvancedFeatures() && (
              <div className={styles.lockedOverlay}>
                <div style={{ fontSize: '2rem' }}>🔒</div>
                <div className={styles.lockedText}>Advanced Reports are available on Pro</div>
                <button 
                  className={styles.unlockBtn} 
                  onClick={() => triggerUpgrade('Upgrade to access conversion rates and stage-wise performance.')}
                >
                  Unlock Advanced Reports
                </button>
              </div>
            )}

            <div className={styles.analyticsGrid}>
              <div className={styles.analyticsItem}>
                <div className={styles.focusLabel}>Conversion Rate</div>
                <div className={styles.focusValue}>
                  {leads.length ? Math.round((closedDeals / leads.length) * 100) : 0}%
                </div>
              </div>
              <div className={styles.analyticsItem}>
                <div className={styles.focusLabel}>Win/Loss Ratio</div>
                <div className={styles.focusValue}>
                  {closedDeals} / {leads.filter(l => l.stage === 'Lost').length}
                </div>
              </div>
              <div className={styles.analyticsItem}>
                <div className={styles.focusLabel}>Avg Time to Close</div>
                <div className={styles.focusValue}>14 Days</div>
              </div>
              <div className={styles.analyticsItem}>
                <div className={styles.focusLabel}>Task Success Rate</div>
                <div className={styles.focusValue}>
                  {followUps.length ? Math.round((followUps.filter(f => f.status === 'done').length / followUps.length) * 100) : 0}%
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
