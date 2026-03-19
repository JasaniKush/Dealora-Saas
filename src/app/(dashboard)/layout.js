import DashboardShell from '@/components/layout/DashboardShell';
import { LeadProvider } from '@/context/LeadContext';
import { SubscriptionProvider } from '@/context/SubscriptionContext';

export default function DashboardLayout({ children }) {
  return (
    <LeadProvider>
      <SubscriptionProvider>
        <DashboardShell>
          {children}
        </DashboardShell>
      </SubscriptionProvider>
    </LeadProvider>
  );
}
