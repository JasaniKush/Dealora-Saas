'use client';

import { useState } from 'react';
import styles from './AddLeadModal.module.css';

export default function AddLeadModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    property_type: '2BHK',
    budget: '',
    stage: 'New',
    tag: 'Warm',
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Add New Lead</h2>
          <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="name">Lead Name</label>
            <input 
              type="text" 
              id="name" 
              name="name"
              placeholder="e.g. Rahul Verma" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="phone">Phone / WhatsApp</label>
            <input 
              type="tel" 
              id="phone" 
              name="phone"
              placeholder="e.g. 9876543210" 
              value={formData.phone}
              onChange={handleChange}
              required 
            />
          </div>

          <div className={styles.inputRow}>
            <div className={styles.inputGroup}>
              <label htmlFor="property_type">Property Interest</label>
              <select 
                id="property_type" 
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
              <label htmlFor="budget">Budget</label>
              <input 
                type="text" 
                id="budget" 
                name="budget"
                placeholder="e.g. ₹85L" 
                value={formData.budget}
                onChange={handleChange}
                required 
              />
            </div>
          </div>

          <div className={styles.inputRow}>
            <div className={styles.inputGroup}>
              <label htmlFor="stage">Initial Stage</label>
              <select 
                id="stage" 
                name="stage"
                value={formData.stage}
                onChange={handleChange}
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Interested">Interested</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="tag">Lead Tag</label>
              <select 
                id="tag" 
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
            Save Lead
          </button>
        </div>
      </div>
    </div>
  );
}
