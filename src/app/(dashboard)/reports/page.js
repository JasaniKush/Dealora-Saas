'use client';

import { useLeads } from '@/context/LeadContext';
import styles from './Reports.module.css';

export default function ReportsPage() {
  const { leads, followUps } = useLeads();

  // Metrics Logic
  const totalLeads = leads.length;
  const closedWon = leads.filter(l => l.stage === 'Closed Won').length;
  const conversionRate = totalLeads > 0 ? ((closedWon / totalLeads) * 100).toFixed(1) : 0;

  const stages = ['New', 'Contacted', 'Interested', 'Site Visit', 'Negotiation', 'Closed Won', 'Closed Lost'];
  
  const getStageCounts = () => {
    return stages.map(stage => ({
      name: stage,
      count: leads.filter(l => l.stage === stage).length,
      percentage: totalLeads > 0 ? (leads.filter(l => l.stage === stage).length / totalLeads) * 100 : 0
    }));
  };

  const stageData = getStageCounts();

  const getTagCounts = () => {
    const tags = ['Hot', 'Warm', 'Cold'];
    return tags.map(tag => ({
      name: tag,
      count: leads.filter(l => l.tag === tag).length
    }));
  };

  const tagData = getTagCounts();

  const getFollowUpStats = () => {
    const completed = followUps.filter(f => f.status === 'done').length;
    const total = followUps.length;
    return { completed, total, rate: total > 0 ? ((completed / total) * 100).toFixed(1) : 0 };
  };

  const followUpStats = getFollowUpStats();

  const handleExportCSV = () => {
    const headers = ['Name', 'Phone', 'Property', 'Budget', 'Stage', 'Tag'];
    const rows = leads.map(l => [l.name, l.phone, l.property_type, l.budget, l.stage, l.tag]);
    
    const csvContent = [headers, ...rows].map(e => e.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `dealora_leads_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className={styles.title}>Analytics & Reports</h1>
          <p className={styles.subtitle}>Data-driven insights to help you close more deals.</p>
        </div>
        <button onClick={handleExportCSV} className={styles.btnExport}>
          📥 Export CSV
        </button>
      </header>

      <div className={styles.grid}>
        {/* Conversion Rate Card */}
        <section className={styles.card}>
          <div className={styles.cardTitle}>Sales Conversion</div>
          <div className={styles.bigValue}>{conversionRate}%</div>
          <p className={styles.desc}>Of all your leads successfully moved to 'Closed Won'.</p>
          <div style={{ marginTop: '20px', fontSize: '0.875rem' }}>
            <strong>{closedWon}</strong> Deals Won out of <strong>{totalLeads}</strong> Total Leads.
          </div>
        </section>

        {/* Follow-up Performance */}
        <section className={styles.card}>
          <div className={styles.cardTitle}>Execution Rate</div>
          <div className={styles.bigValue} style={{ color: '#10b981' }}>{followUpStats.rate}%</div>
          <p className={styles.desc}>Follow-ups completed on schedule.</p>
          <div style={{ marginTop: '20px', fontSize: '0.875rem' }}>
            <strong>{followUpStats.completed}</strong> Tasks Done / <strong>{followUpStats.total}</strong> Total Scheduled.
          </div>
        </section>

        {/* Pipeline Distribution */}
        <section className={`${styles.card} style={{ gridColumn: 'span 2' }}`}>
          <div className={styles.cardTitle}>Pipeline Distribution</div>
          <div className={styles.stageList}>
            {stageData.map(item => (
              <div key={item.name} className={styles.stageRow}>
                <div className={styles.stageInfo}>
                  <span>{item.name}</span>
                  <span>{item.count}</span>
                </div>
                <div className={styles.barBg}>
                  <div 
                    className={styles.barFill} 
                    style={{ width: `${item.percentage}%`, background: item.name === 'Closed Won' ? '#10b981' : '#2563eb' }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Lead Quality */}
        <section className={styles.card}>
          <div className={styles.cardTitle}>Lead Priority (Tags)</div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Priority</th>
                <th>Leads</th>
                <th>%</th>
              </tr>
            </thead>
            <tbody>
              {tagData.map(item => (
                <tr key={item.name}>
                  <td>
                    <span className={`${styles.tag} ${styles['tag' + item.name]}`}>{item.name}</span>
                  </td>
                  <td>{item.count}</td>
                  <td>{((item.count / totalLeads) * 100).toFixed(0)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
