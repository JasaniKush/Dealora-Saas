'use client';

import { useState } from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import styles from './Pricing.module.css';

export default function PricingPage() {
  const { planTier, upgradeToPro, loading, isProcessingPayment } = useSubscription();
  const [showConfigurator, setShowConfigurator] = useState(false);

  if (loading) {
    return <div className={styles.loadingContainer}>Loading plans...</div>;
  }
  const [config, setConfig] = useState({
    teamSize: 5,
    features: ['team_mgmt', 'analytics'],
    automation: 'basic',
    customization: 'basic'
  });

  const calculatePrice = () => {
    let base = 999;
    // Team size cost (e.g., ₹100 per member above 1)
    base += (config.teamSize - 1) * 100;
    
    // Feature costs
    if (config.features.includes('automation_adv')) base += 500;
    if (config.features.includes('custom_fields')) base += 300;
    if (config.features.includes('api_access')) base += 1000;
    
    if (config.automation === 'advanced') base += 500;
    if (config.customization === 'full') base += 800;
    
    return base;
  };

  const handleFeatureToggle = (feature) => {
    setConfig(prev => ({
      ...prev,
      features: prev.features.includes(feature) 
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Simple, Transparent Pricing</h1>
        <p className={styles.subtitle}>Choose the plan that fits your real estate business.</p>
      </header>
      
      {!showConfigurator ? (
        <div className={styles.grid}>
          {/* Free Plan */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.planName}>Free Trial</h3>
              <div className={styles.price}>
                <span className={styles.currency}>₹</span>0
                <span className={styles.period}>/for 14 days</span>
              </div>
              <p className={styles.description}>Perfect to see the value before committing.</p>
            </div>
            <div className={styles.featuresList}>
              <div className={styles.featureItem}><span className={styles.check}>✓</span> Add Leads (up to 100)</div>
              <div className={styles.featureItem}><span className={styles.check}>✓</span> Basic Follow-up System</div>
              <div className={styles.featureItem}><span className={styles.check}>✓</span> WhatsApp + Call Integration</div>
              <div className={styles.featureItem}><span className={styles.check}>✓</span> Notes & Activity Tracker</div>
              <div className={styles.featureItem}><span className={styles.check}>✓</span> Read-only Access After Trial</div>
            </div>
            <button 
              className={styles.secondaryBtn}
              disabled={planTier === 'free_trial'}
            >
              {planTier === 'free_trial' ? 'Current Plan' : 'Free Trial'}
            </button>
          </div>

          {/* Pro Plan */}
          <div className={`${styles.card} ${styles.popular}`}>
            <div className={styles.popularBadge}>Most Popular</div>
            <div className={styles.cardHeader}>
              <h3 className={styles.planName}>Pro Plan</h3>
              <div className={styles.price}>
                <span className={styles.currency}>₹</span>499
                <span className={styles.period}>/month</span>
              </div>
              <p className={styles.description}>For individual agents.</p>
            </div>
            <div className={styles.featuresList}>
              <div className={styles.featureItem}><strong>Everything in Free, plus:</strong></div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Unlimited Usage</strong> (Leads & Follow-ups)
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Advanced Follow-ups</strong> (Priority, Snooze, Repeat)
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Advanced Analytics</strong> (Conversion, Stage metrics)
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Advanced Filters & Search</strong>
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Bulk Actions</strong> (Edit, Delete, Tag)
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Smart Notifications & Alerts</strong>
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Data Export</strong> (CSV & PDF)
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>1-Click WhatsApp Templates</strong>
              </div>
            </div>
            <button 
              className={styles.primaryBtn} 
              onClick={upgradeToPro}
              disabled={planTier === 'pro' || isProcessingPayment}
            >
              {isProcessingPayment ? 'Processing...' : (planTier === 'pro' ? 'Current Plan' : 'Unlock Unlimited Deals')}
            </button>
          </div>

          {/* Custom Plan */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.planName}>Custom Plan</h3>
              <div className={styles.price}>
                <span className={styles.currency}>₹</span>999<span style={{ fontSize: '1.5rem', marginLeft: '4px' }}>- ₹4999+</span>
                <span className={styles.period}>/month</span>
              </div>
              <p className={styles.description}>For agencies that want full control and scale.</p>
            </div>
            <div className={styles.featuresList}>
              <div className={styles.featureItem}><strong>Everything in Pro, plus:</strong></div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Team Management</strong> (Admins, Managers, Agents)
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Team Analytics</strong> (Agent-level metrics)
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Customization</strong> (Fields, Tags, Workflows)
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Workflow Automation</strong> (Auto-assign leads)
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>API & Integrations</strong>
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Advanced Security</strong> (Role permissions, Audit logs)
              </div>
              <div className={styles.featureItem}>
                <span className={styles.check}>✓</span> <strong>Priority Support & Onboarding</strong>
              </div>
            </div>
            <button className={styles.secondaryBtn} onClick={() => setShowConfigurator(true)}>
              Configure Your Plan
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.configurator}>
          <div className={styles.configHeader}>
            <button className={styles.backBtn} onClick={() => setShowConfigurator(false)}>← Back to Plans</button>
            <h2 className={styles.configTitle}>Personalize Your Agency Plan</h2>
          </div>

          <div className={styles.configGrid}>
            <div className={styles.configOptions}>
              <section className={styles.configSection}>
                <h3 className={styles.sectionLabel}>Team Size</h3>
                <div className={styles.rangeWrapper}>
                  <input 
                    type="range" 
                    min="1" 
                    max="50" 
                    value={config.teamSize} 
                    onChange={(e) => setConfig({...config, teamSize: parseInt(e.target.value)})}
                    className={styles.rangeInput}
                  />
                  <span className={styles.rangeValue}>{config.teamSize} Agents</span>
                </div>
              </section>

              <section className={styles.configSection}>
                <h3 className={styles.sectionLabel}>Required Features</h3>
                <div className={styles.checkboxGrid}>
                  <label className={styles.checkboxItem}>
                    <input type="checkbox" checked={config.features.includes('team_mgmt')} onChange={() => handleFeatureToggle('team_mgmt')} />
                    <span>Team Management</span>
                  </label>
                  <label className={styles.checkboxItem}>
                    <input type="checkbox" checked={config.features.includes('analytics')} onChange={() => handleFeatureToggle('analytics')} />
                    <span>Advanced Analytics</span>
                  </label>
                  <label className={styles.checkboxItem}>
                    <input type="checkbox" checked={config.features.includes('custom_fields')} onChange={() => handleFeatureToggle('custom_fields')} />
                    <span>Custom Lead Fields</span>
                  </label>
                  <label className={styles.checkboxItem}>
                    <input type="checkbox" checked={config.features.includes('automation_adv')} onChange={() => handleFeatureToggle('automation_adv')} />
                    <span>Advanced Automation</span>
                  </label>
                  <label className={styles.checkboxItem}>
                    <input type="checkbox" checked={config.features.includes('api_access')} onChange={() => handleFeatureToggle('api_access')} />
                    <span>API & Integrations</span>
                  </label>
                </div>
              </section>

              <section className={styles.configSection}>
                <h3 className={styles.sectionLabel}>Automation Level</h3>
                <div className={styles.radioGroup}>
                  <button 
                    className={`${styles.radioBtn} ${config.automation === 'basic' ? styles.radioActive : ''}`}
                    onClick={() => setConfig({...config, automation: 'basic'})}
                  >
                    Basic (Reminders)
                  </button>
                  <button 
                    className={`${styles.radioBtn} ${config.automation === 'advanced' ? styles.radioActive : ''}`}
                    onClick={() => setConfig({...config, automation: 'advanced'})}
                  >
                    Advanced (Auto-assign)
                  </button>
                </div>
              </section>
            </div>

            <div className={styles.estimateSticky}>
              <div className={styles.estimateCard}>
                <h3 className={styles.estimateHeader}>Your Tailored Estimate</h3>
                <div className={styles.estimatePrice}>
                  <span className={styles.currency}>₹</span>
                  {calculatePrice()}
                  <span className={styles.period}>/month</span>
                </div>
                <div className={styles.estimateSummary}>
                  <p>• {config.teamSize} Agent Licenses</p>
                  <p>• {config.features.length} Premium Features</p>
                  <p>• {config.automation.charAt(0).toUpperCase() + config.automation.slice(1)} Automation</p>
                </div>
                <button className={styles.primaryBtn} onClick={() => alert('Requesting final plan setup...')}>
                  Submit My Needs
                </button>
                <p className={styles.estimateNote}>Final price may vary based on specific workflow requirements.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
