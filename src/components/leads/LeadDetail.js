'use client';

import { useState } from 'react';
import { useLeads } from '@/context/LeadContext';
import Link from 'next/link';
import styles from './LeadDetail.module.css';

export default function LeadDetail({ id }) {
  const { leads, updateLead, notes, addNote, activities } = useLeads();
  const [noteContent, setNoteContent] = useState('');

  const STAGES = [
    'New',
    'Contacted',
    'Interested',
    'Site Visit',
    'Negotiation',
    'Closed Won',
    'Closed Lost',
  ];

  const lead = leads.find(l => l.id === id);
  const leadNotes = notes.filter(n => n.lead_id === id);
  const leadActivities = activities.filter(a => a.lead_id === id);

  if (!lead) {
    return (
      <div className={styles.container}>
        <Link href="/leads" className={styles.backBtn}>← Back to Leads</Link>
        <div className={styles.card}>Lead not found.</div>
      </div>
    );
  }

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    addNote(lead.id, noteContent);
    setNoteContent('');
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Link href="/leads" className={styles.backBtn}>← Back to Leads</Link>
          <h1 className={styles.name}>{lead.name}</h1>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
           <button className={styles.btnNote} style={{ background: '#10b981' }}>Edit Profile</button>
        </div>
      </header>

      <div className={styles.mainGrid}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Profile Card */}
          <section className={styles.card}>
            <h2 className={styles.sectionTitle}>Lead Information</h2>
            <div className={styles.profileHeader}>
              <div className={styles.avatar}>{getInitials(lead.name)}</div>
              <div>
                <div className={styles.name} style={{ fontSize: '1.25rem' }}>{lead.name}</div>
                <div className={styles.phone}>{lead.phone} • WhatsApp Available</div>
              </div>
            </div>

            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <label>Budget</label>
                <span>{lead.budget}</span>
              </div>
              <div className={styles.infoItem}>
                <label>Property Interest</label>
                <span>{lead.property_type}</span>
              </div>
              <div className={styles.infoItem}>
                <label>Current Stage</label>
                <select 
                  className={styles.stageSelect}
                  value={lead.stage}
                  onChange={(e) => updateLead({ ...lead, stage: e.target.value })}
                >
                  {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className={styles.infoItem}>
                <label>Lead Tag</label>
                <span>{lead.tag}</span>
              </div>
            </div>
          </section>

          {/* Notes Section */}
          <section className={styles.card}>
            <h2 className={styles.sectionTitle}>Notes</h2>
            <form className={styles.noteForm} onSubmit={handleAddNote}>
              <textarea 
                className={styles.textarea} 
                placeholder="Add a private note about this lead..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
              />
              <button type="submit" className={styles.btnNote}>Add Note</button>
            </form>

            <div className={styles.notesList}>
              {leadNotes.length > 0 ? (
                leadNotes.map(note => (
                  <div key={note.id} className={styles.noteItem}>
                    <p className={styles.noteContent}>{note.content}</p>
                    <span className={styles.noteDate}>
                      {new Date(note.created_at).toLocaleString()}
                    </span>
                  </div>
                ))
              ) : (
                <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>No notes added yet.</p>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar: Activity Timeline */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <section className={styles.card}>
            <h2 className={styles.sectionTitle}>Activity Profile</h2>
            <div className={styles.timeline}>
              {leadActivities.length > 0 ? (
                leadActivities.map(activity => (
                  <div key={activity.id} className={styles.activityItem}>
                    <div className={styles.activityDot} />
                    <div className={styles.activityDesc}>{activity.description}</div>
                    <div className={styles.activityDate}>
                      {new Date(activity.created_at).toLocaleDateString()}
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>No activity logged.</p>
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
