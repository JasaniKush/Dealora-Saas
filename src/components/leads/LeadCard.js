'use client';

import Link from 'next/link';
import styles from './LeadCard.module.css';

export default function LeadCard({ lead, onEdit, onDelete }) {
  const { name, phone, stage, tag, property_type, budget } = lead;

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getTagClass = (tag) => {
    switch (tag.toLowerCase()) {
      case 'hot': return styles.tagHot;
      case 'warm': return styles.tagWarm;
      case 'cold': return styles.tagCold;
      default: return '';
    }
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${phone.replace(/\D/g, '')}`, '_blank');
  };

  const handleCall = () => {
    window.location.href = `tel:${phone}`;
  };

  return (
    <div className={styles.card}>
      <div className={styles.main}>
        <div className={styles.avatar}>{getInitials(name)}</div>
        <div className={styles.info}>
          <div className={styles.name}>{name}</div>
          <div className={styles.details}>
            {property_type} • {budget} • {phone}
          </div>
        </div>
        <div className={styles.badges}>
          <span className={`${styles.badge} ${getTagClass(tag)}`}>{tag}</span>
          <span className={`${styles.badge} ${styles.stageBadge}`}>{stage}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.btnAction} onClick={handleWhatsApp} title="WhatsApp">
          💬
        </button>
        <button className={styles.btnAction} onClick={handleCall} title="Call">
          📞
        </button>
        <button className={styles.btnAction} onClick={() => onEdit(lead)} title="Edit Lead">
          ✏️
        </button>
        <Link href={`/leads/${lead.id}`} className={styles.btnAction} title="View Details">
          👁️
        </Link>
        <button 
          className={`${styles.btnAction} ${styles.btnDelete}`} 
          onClick={() => onDelete(lead.id)} 
          title="Delete Lead"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
