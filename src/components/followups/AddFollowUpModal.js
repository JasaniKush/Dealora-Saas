'use client';

import { useState } from 'react';
import { useLeads } from '@/context/LeadContext';
import styles from '../leads/AddLeadModal.module.css'; // Reusing modal base styles

export default function AddFollowUpModal({ isOpen, onClose }) {
  const { leads, addFollowUp } = useLeads();
  const [formData, setFormData] = useState({
    lead_id: leads[0]?.id || '',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    note: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const scheduled_at = new Date(`${formData.date}T${formData.time}`).toISOString();
    addFollowUp({
      lead_id: formData.lead_id,
      scheduled_at,
      note: formData.note,
      status: 'pending'
    });
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Schedule Follow-up</h2>
          <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="lead_id">Select Lead</label>
            <select 
              id="lead_id" 
              value={formData.lead_id}
              onChange={(e) => setFormData({...formData, lead_id: e.target.value})}
              required
            >
              {leads.map(l => <option key={l.id} value={l.id}>{l.name} ({l.phone})</option>)}
            </select>
          </div>

          <div className={styles.inputRow}>
            <div className={styles.inputGroup}>
              <label htmlFor="f_date">Date</label>
              <input 
                type="date" 
                id="f_date" 
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                required 
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="f_time">Time</label>
              <input 
                type="time" 
                id="f_time" 
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
                required 
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="f_note">Note / Objective</label>
            <input 
              type="text" 
              id="f_note" 
              placeholder="e.g. Confirm site visit time" 
              value={formData.note}
              onChange={(e) => setFormData({...formData, note: e.target.value})}
              required 
            />
          </div>
        </form>

        <div className={styles.footer}>
          <button className={styles.btnCancel} onClick={onClose}>Cancel</button>
          <button 
            type="submit" 
            className={styles.btnSave} 
            onClick={handleSubmit}
          >
            Schedule
          </button>
        </div>
      </div>
    </div>
  );
}
