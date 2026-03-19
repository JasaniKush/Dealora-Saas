'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { initializePayment } from '@/utils/razorpay';
import { useLeads } from './LeadContext';

const SubscriptionContext = createContext();

const FREE_TRIAL_DAYS = 14;
const FREE_TRIAL_LEAD_LIMIT = 100;

export function SubscriptionProvider({ children }) {
  const { leads } = useLeads();
  const supabase = createClient();
  const router = useRouter();
  
  const [trialStartDate, setTrialStartDate] = useState(null);
  const [planTier, setPlanTier] = useState('free_trial'); 
  const [isMounted, setIsMounted] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgradeMessage, setUpgradeMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (profile) {
          setPlanTier(profile.plan_tier);
          setTrialStartDate(new Date(profile.trial_start_date));
        }
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculations
  const now = new Date();
  const daysElapsed = trialStartDate ? Math.floor((now - trialStartDate) / (1000 * 60 * 60 * 24)) : 0;
  const daysLeftInTrial = Math.max(0, FREE_TRIAL_DAYS - daysElapsed);
  const isTrialExpired = planTier === 'free_trial' && daysLeftInTrial === 0;

  // Limit Checks
  const canAddLead = () => {
    if (planTier === 'pro' || planTier === 'custom') return true;
    if (isTrialExpired) return false;
    return (leads?.length || 0) < FREE_TRIAL_LEAD_LIMIT;
  };

  const canAddFollowUp = () => {
    if (planTier === 'pro' || planTier === 'custom') return true;
    if (isTrialExpired) return false;
    return true; 
  };

  const hasAdvancedFeatures = () => {
    return planTier === 'pro' || planTier === 'custom';
  };

  const triggerUpgrade = (message) => {
    setUpgradeMessage(message || 'Unlock Unlimited Deals');
    setShowUpgradeModal(true);
  };

  const updateProfile = async (updates) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id);

    if (!error) {
      if (updates.plan_tier) setPlanTier(updates.plan_tier);
      if (updates.trial_start_date) setTrialStartDate(new Date(updates.trial_start_date));
    }
  };

  const upgradeToPro = async () => {
    setIsProcessingPayment(true);
    
    try {
      await initializePayment({
        amount: 499,
        description: "Dealora Pro Plan - Monthly Subscription",
        onSuccess: async (response) => {
          console.log("Razorpay Success -> Upgrading user profile");
          await updateProfile({ plan_tier: 'pro' });
          setShowUpgradeModal(false);
          setIsProcessingPayment(false);
          router.push('/dashboard');
        },
        onCancel: () => {
          setIsProcessingPayment(false);
        }
      });
    } catch (error) {
      console.error("Payment initiation failed:", error);
      setIsProcessingPayment(false);
    }
  };

  const resetTrial = async () => {
    const now = new Date().toISOString();
    await updateProfile({ 
      plan_tier: 'free_trial',
      trial_start_date: now 
    });
  };

  const simulateExpiredTrial = async () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 15);
    await updateProfile({ 
      plan_tier: 'free_trial',
      trial_start_date: pastDate.toISOString() 
    });
  };

  if (!isMounted) return null;

  return (
    <SubscriptionContext.Provider value={{
      planTier,
      daysLeftInTrial,
      isTrialExpired,
      canAddLead,
      canAddFollowUp,
      hasAdvancedFeatures,
      showUpgradeModal,
      setShowUpgradeModal,
      upgradeMessage,
      triggerUpgrade,
      upgradeToPro,
      resetTrial,
      simulateExpiredTrial,
      FREE_TRIAL_LEAD_LIMIT,
      currentLeadCount: leads?.length || 0,
      loading,
      isProcessingPayment
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
}
