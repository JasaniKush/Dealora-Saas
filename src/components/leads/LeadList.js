'use client';

import { useState } from 'react';
import { useLeads } from '@/context/LeadContext';
import { useSubscription } from '@/context/SubscriptionContext';
import LeadCard from './LeadCard';
import AddLeadModal from './AddLeadModal';
import EditLeadModal from './EditLeadModal';
import styles from './LeadList.module.css';

export default function LeadList() {
  const { leads, addLead, updateLead, deleteLead, loading } = useLeads();
  const { canAddLead, triggerUpgrade, FREE_TRIAL_LEAD_LIMIT } = useSubscription();

  if (loading) return <div className={styles.empty}>Loading leads...</div>;

  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);

  const handleAddClick = () => {
    if (canAddLead()) {
      setIsAddModalOpen(true);
    } else {
      triggerUpgrade(`You've reached your limit. Upgrade to add more than ${FREE_TRIAL_LEAD_LIMIT} leads or to continue using after your trial expires.`);
    }
  };

  const filteredLeads = leads.filter(lead => 
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.phone.includes(searchTerm)
  );

  const handleEditClick = (lead) => {
    setSelectedLead(lead);
    setIsEditModalOpen(true);
  };

  const handleDeleteLead = (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      deleteLead(id);
    }
  };

  return (
    <div className={styles.listWrapper}>
      <header className={styles.header}>
        <h2 className={styles.title}>Leads ({filteredLeads.length})</h2>
        <div className={styles.controls}>
          <input 
            type="text" 
            placeholder="Search name or phone..." 
            className={styles.search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className={styles.addBtn} onClick={handleAddClick}>
            <span>+</span> Add Lead
          </button>
        </div>
      </header>

      <div className={styles.listContainer}>
        {filteredLeads.length > 0 ? (
          filteredLeads.map(lead => (
            <LeadCard 
              key={lead.id} 
              lead={lead} 
              onEdit={handleEditClick}
              onDelete={handleDeleteLead}
            />
          ))
        ) : (
          <div className={styles.emptyState}>
            No leads found matching your search.
          </div>
        )}
      </div>

      <AddLeadModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onSave={addLead}
      />

      {selectedLead && (
        <EditLeadModal 
          isOpen={isEditModalOpen}
          lead={selectedLead}
          onClose={() => setIsEditModalOpen(false)}
          onSave={updateLead}
        />
      )}
    </div>
  );
}
