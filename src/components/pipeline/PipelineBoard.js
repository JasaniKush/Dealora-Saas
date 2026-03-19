'use client';

import { useState } from 'react';
import { useLeads } from '@/context/LeadContext';
import styles from './PipelineBoard.module.css';

const STAGES = [
  'New',
  'Contacted',
  'Interested',
  'Site Visit',
  'Negotiation',
  'Closed Won',
  'Closed Lost',
];

const STAGE_ICONS = {
  'New': '🎯',
  'Contacted': '📞',
  'Interested': '🔥',
  'Site Visit': '🏠',
  'Negotiation': '🤝',
  'Closed Won': '💰',
  'Closed Lost': '❌',
};

export default function PipelineBoard() {
  const { leads, updateLead } = useLeads();
  const [selectedCardId, setSelectedCardId] = useState(null);

  const getLeadsByStage = (stage) => {
    return leads.filter(lead => lead.stage === stage);
  };

  const handleStageChange = (lead, newStage) => {
    updateLead({ ...lead, stage: newStage });
    setSelectedCardId(null); // Close the selector
  };

  const getTagClass = (tag) => {
    switch (tag.toLowerCase()) {
      case 'hot': return styles.tagHot;
      case 'warm': return styles.tagWarm;
      case 'cold': return styles.tagCold;
      default: return '';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <div className={styles.pipelineWrapper}>
      <header className={styles.header}>
        <h2 className={styles.title}>Sales Pipeline</h2>
      </header>

      <div className={styles.board}>
        {STAGES.map((stage) => {
          const stageLeads = getLeadsByStage(stage);
          return (
            <div key={stage} className={styles.column}>
              <div className={styles.columnHeader}>
                <div className={styles.columnTitleGroup}>
                  <span className={styles.stageIcon}>{STAGE_ICONS[stage]}</span>
                  <h3 className={styles.columnTitle}>{stage}</h3>
                </div>
                <span className={styles.count}>{stageLeads.length}</span>
              </div>

              <div className={styles.cardList}>
                {stageLeads.map((lead) => (
                  <div 
                    key={lead.id} 
                    className={`${styles.pipelineCard} ${lead.tag === 'Hot' ? styles.hotBorder : ''}`}
                    onClick={() => setSelectedCardId(selectedCardId === lead.id ? null : lead.id)}
                  >
                    <div className={styles.cardHeader}>
                      <div className={styles.cardName}>{lead.name}</div>
                      <span className={`${styles.cardTag} ${getTagClass(lead.tag)}`}>
                        {lead.tag}
                      </span>
                    </div>
                    
                    <div className={styles.cardInfo}>
                      <span className={styles.propIcon}>🏢</span> {lead.property_type} • {lead.budget}
                    </div>
                    
                    {selectedCardId === lead.id ? (
                      <div className={styles.stageSelector} onClick={e => e.stopPropagation()}>
                        <label className={styles.selectorLabel}>Move to:</label>
                        <select 
                          className={styles.select}
                          value={lead.stage}
                          onChange={(e) => handleStageChange(lead, e.target.value)}
                          autoFocus
                        >
                          {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    ) : (
                      <div className={styles.cardFooter}>
                        <div className={styles.cardTime}>
                          <span className={styles.clockIcon}>🕒</span> {formatDate(lead.stage_updated_at)}
                        </div>
                        <div className={styles.moreIndicator}>•••</div>
                      </div>
                    )}
                  </div>
                ))}
                {stageLeads.length === 0 && (
                  <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>☁️</div>
                    <div className={styles.emptyText}>Empty</div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
