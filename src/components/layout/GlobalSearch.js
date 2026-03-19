'use client';

import { useState, useEffect, useRef } from 'react';
import { useLeads } from '@/context/LeadContext';
import Link from 'next/link';
import styles from './GlobalSearch.module.css';

export default function GlobalSearch({ isOpen, onClose }) {
  const { leads } = useLeads();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    } else {
      setQuery('');
      setResults([]);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (query.trim().length > 1) {
      const filtered = leads.filter(l => 
        l.name.toLowerCase().includes(query.toLowerCase()) ||
        l.phone.includes(query)
      ).slice(0, 5);
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query, leads]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input 
            ref={inputRef}
            className={styles.input}
            placeholder="Search leads by name or phone..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className={styles.closeBtn} onClick={onClose}>ESC</button>
        </div>

        <div className={styles.results}>
          {results.length > 0 ? (
            results.map(lead => (
              <Link 
                key={lead.id} 
                href={`/leads/${lead.id}`} 
                className={styles.resultItem}
                onClick={onClose}
              >
                <div className={styles.leadInfo}>
                  <div className={styles.leadName}>{lead.name}</div>
                  <div className={styles.leadType}>{lead.property_type} • {lead.stage}</div>
                </div>
                <div className={styles.leadPhone}>{lead.phone}</div>
              </Link>
            ))
          ) : query.length > 1 ? (
            <div className={styles.empty}>No leads found for "{query}"</div>
          ) : (
            <div className={styles.empty}>Start typing to search...</div>
          )}
        </div>
      </div>
    </div>
  );
}
