'use client';

import { useSubscription } from '@/context/SubscriptionContext';
import styles from './TrialBanner.module.css';

export default function TrialBanner() {
  const { planTier, daysLeftInTrial, isTrialExpired, triggerUpgrade, loading } = useSubscription();

  if (loading || planTier !== 'free_trial') return null;

  return (
    <div className={`${styles.banner} ${isTrialExpired ? styles.expired : ''}`}>
      <div className={styles.content}>
        <div className={styles.icon}>
          {isTrialExpired ? '⚠️' : '⏳'}
        </div>
        <div className={styles.text}>
          {isTrialExpired ? (
            <p><strong>Your trial has expired.</strong> You can view your data, but cannot add new leads or follow-ups.</p>
          ) : (
            <p><strong>{daysLeftInTrial} days left in trial.</strong> You are currently on the Free Trial plan.</p>
          )}
        </div>
      </div>
      <button 
        className={styles.upgradeBtn}
        onClick={() => triggerUpgrade('Unlock Unlimited Deals today!')}
      >
        Unlock Unlimited Deals ⚡
      </button>
    </div>
  );
}
