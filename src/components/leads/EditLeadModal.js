'use client';

import { useState, useEffect } from 'react';
import styles from './AddLeadModal.module.css'; // Reusing the same styles

export default function EditLeadModal({ isOpen, onClose, onSave, lead }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    property_type: '2BHK',
    budget: '',
    stage: 'New',
    tag: 'Warm',
  });

  useEffect(() => {
    if (lead) {
      setFormData({
        name: lead.name,
        phone: lead.phone,
        property_type: lead.property_type,
        budget: lead.budget,
        stage: lead.stage,
        tag: lead.tag,
      });
    }
  }, [lead, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...lead, ...formData });
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Edit Lead</h2>
          <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="edit_name">Lead Name</label>
            <input 
              type="text" 
              id="edit_name" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              required 
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="edit_phone">Phone / WhatsApp</label>
            <input 
              type="tel" 
              id="edit_phone" 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required 
            />
          </div>

          <div className={styles.inputRow}>
            <div className={styles.inputGroup}>
              <label htmlFor="edit_property_type">Property Interest</label>
              <select 
                id="edit_property_type" 
                name="property_type"
                value={formData.property_type}
                onChange={handleChange}
              >
                <option value="1BHK">1BHK</option>
                <option value="2BHK">2BHK</option>
                <option value="3BHK">3BHK</option>
                <option value="Plot">Plot</option>
                <option value="Villa">Villa</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="edit_budget">Budget</label>
              <input 
                type="text" 
                id="edit_budget" 
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                required 
              />
            </div>
          </div>

          <div className={styles.inputRow}>
            <div className={styles.inputGroup}>
              <label htmlFor="edit_stage">Sales Stage</label>
              <select 
                id="edit_stage" 
                name="stage"
                value={formData.stage}
                onChange={handleChange}
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Interested">Interested</option>
                <option value="Site Visit">Site Visit</option>
                <option value="Negotiation">Negotiation</option>
                <option value="Closed Won">Closed Won</option>
                <option value="Closed Lost">Closed Lost</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="edit_tag">Lead Tag</label>
              <select 
                id="edit_tag" 
                name="tag"
                value={formData.tag}
                onChange={handleChange}
              >
                <option value="Hot">🔥 Hot</option>
                <option value="Warm">☀️ Warm</option>
                <option value="Cold">❄️ Cold</option>
              </select>
            </div>
          </div>
        </form>

        <div className={styles.footer}>
          <button className={styles.btnCancel} onClick={onClose}>Cancel</button>
          <button 
            type="submit" 
            className={styles.btnSave} 
            onClick={handleSubmit}
          >
            Update Lead
          </button>
        </div>
      </div>
    </div>
  );
}
