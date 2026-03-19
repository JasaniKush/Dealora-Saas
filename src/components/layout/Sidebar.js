import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLeads } from '@/context/LeadContext';
import styles from './Sidebar.module.css';

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();
  const { followUps } = useLeads();

  const getFollowUpCounts = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const todayCount = followUps.filter(f => {
      const d = new Date(f.scheduled_at);
      return d >= today && d < tomorrow && f.status !== 'done';
    }).length;

    const missedCount = followUps.filter(f => {
      const d = new Date(f.scheduled_at);
      return d < today && f.status !== 'done';
    }).length;

    return { todayCount, missedCount };
  };

  const { todayCount, missedCount } = getFollowUpCounts();
  const totalAlerts = todayCount + missedCount;

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
    { name: 'Leads', href: '/leads', icon: '👤' },
    { name: 'Pipeline', href: '/pipeline', icon: '📈' },
    { name: 'Follow-ups', href: '/follow-ups', icon: '⏰', badge: totalAlerts },
    { name: 'Reports', href: '/reports', icon: '📝' },
    { name: 'Pricing', href: '/pricing', icon: '💎' },
    { name: 'Settings', href: '/settings', icon: '⚙️' },
  ];

  return (
    <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
      <div className={styles.logo}>
        <Link href="/dashboard" className={styles.logoLink}>
          <img src="/logo.png" alt="Dealora" className={styles.logoImg} />
        </Link>
      </div>
      
      <nav className={styles.nav}>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`${styles.navLink} ${isActive ? styles.active : ''}`}
              onClick={onClose}
            >
              <div className={styles.navLinkMain}>
                <span className={styles.icon}>{item.icon}</span>
                {item.name}
              </div>
              {item.badge > 0 && (
                <span className={`${styles.badge} ${item.name === 'Follow-ups' && missedCount > 0 ? styles.badgeAlert : ''}`}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className={styles.footer}>
        <div className={styles.userBox}>
          <div className={styles.avatar}>JD</div>
          <div className={styles.userInfo}>
            <div className={styles.userName}>John Doe</div>
            <div className={styles.userRole}>Agent</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
