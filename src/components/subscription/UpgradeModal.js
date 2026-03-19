'use client';

import { useSubscription } from '@/context/SubscriptionContext';
import styles from './UpgradeModal.module.css';

export default function UpgradeModal() {
  const { showUpgradeModal, setShowUpgradeModal, upgradeMessage, upgradeToPro, isProcessingPayment } = useSubscription();

  if (!showUpgradeModal) return null;

  return (
    <div className={styles.overlay} onClick={() => !isProcessingPayment && setShowUpgradeModal(false)}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button 
          className={styles.closeBtn} 
          onClick={() => setShowUpgradeModal(false)}
          disabled={isProcessingPayment}
        >✕</button>
        
        <div className={styles.header}>
          <div className={styles.iconWrapper}>💎</div>
          <h2 className={styles.title}>Unlock Unlimited Deals</h2>
          <p className={styles.subtitle}>{upgradeMessage}</p>
        </div>

        <div className={styles.features}>
          <div className={styles.featureItem}>
            <span className={styles.check}>✓</span>
            <div>
              <strong>Unlimited Usage</strong>
              <p>Add unlimited leads and follow-ups without restriction.</p>
            </div>
          </div>
          <div className={styles.featureItem}>
            <span className={styles.check}>✓</span>
            <div>
              <strong>Advanced Follow-up System ⭐</strong>
              <p>Priority highlighting, detailed tracking, snooze, and repeating tasks.</p>
            </div>
          </div>
          <div className={styles.featureItem}>
            <span className={styles.check}>✓</span>
            <div>
              <strong>Advanced Reports & Filters</strong>
              <p>Conversion rates, stage performance, multi-filters, and bulk actions.</p>
            </div>
          </div>
          <div className={styles.featureItem}>
            <span className={styles.check}>✓</span>
            <div>
              <strong>1-Click WhatsApp Templates</strong>
              <p>Communicate faster with quick templates directly through WhatsApp.</p>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <button 
            className={styles.primaryBtn} 
            onClick={upgradeToPro}
            disabled={isProcessingPayment}
          >
            {isProcessingPayment ? 'Processing...' : 'Upgrade to Pro (₹499/mo)'}
          </button>
          {!isProcessingPayment && (
            <a href="/pricing" className={styles.secondaryBtn}>
              View Custom Plans for Teams
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
