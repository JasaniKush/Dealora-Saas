'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import TrialBanner from '../subscription/TrialBanner';
import UpgradeModal from '../subscription/UpgradeModal';
import styles from './DashboardShell.module.css';

export default function DashboardShell({ children }) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className={styles.wrapper}>
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      
      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div className={styles.overlay} onClick={closeSidebar} />
      )}

      <div className={styles.mainContent}>
        <Navbar onMenuClick={toggleSidebar} />
        <main className={styles.content}>
          <div className={styles.container}>
            <TrialBanner />
            {children}
          </div>
        </main>
      </div>
      <UpgradeModal />
    </div>
  );
}
