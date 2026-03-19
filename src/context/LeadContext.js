'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';

const LeadContext = createContext();

export function LeadProvider({ children }) {
  const supabase = createClient();
  const [leads, setLeads] = useState([]);
  const [followUps, setFollowUps] = useState([]);
  const [notes, setNotes] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      const [leadsRes, followUpsRes, activitiesRes, notesRes] = await Promise.all([
        supabase.from('leads').select('*').order('created_at', { ascending: false }),
        supabase.from('follow_ups').select('*').order('created_at', { ascending: false }),
        supabase.from('activities').select('*').order('timestamp', { ascending: false }),
        supabase.from('notes').select('*').order('timestamp', { ascending: false })
      ]);

      if (leadsRes.data) setLeads(leadsRes.data);
      if (followUpsRes.data) setFollowUps(followUpsRes.data);
      if (activitiesRes.data) setActivities(activitiesRes.data);
      if (notesRes.data) setNotes(notesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const addActivity = async (lead_id, type, description) => {
    const { data, error } = await supabase
      .from('activities')
      .insert([{ lead_id, type, description }])
      .select();
    
    if (data) setActivities(prev => [...data, ...prev]);
  };

  const addLead = async (newLead) => {
    const { data, error } = await supabase
      .from('leads')
      .insert([newLead])
      .select();

    if (data) {
      setLeads(prev => [...data, ...prev]);
      addActivity(data[0].id, 'system', 'Lead created');
    }
  };

  const updateLead = async (updatedLead) => {
    const { data, error } = await supabase
      .from('leads')
      .update(updatedLead)
      .eq('id', updatedLead.id)
      .select();

    if (data) {
      setLeads(prev => prev.map(l => l.id === data[0].id ? data[0] : l));
      // Log activity if stage changed (simplified check)
      const oldLead = leads.find(l => l.id === updatedLead.id);
      if (oldLead && oldLead.stage !== updatedLead.stage) {
        addActivity(updatedLead.id, 'stage_change', `Stage changed to ${updatedLead.stage}`);
      }
    }
  };

  const deleteLead = async (id) => {
    const { error } = await supabase
      .from('leads')
      .delete()
      .eq('id', id);

    if (!error) {
      setLeads(prev => prev.filter(l => l.id !== id));
      setFollowUps(prev => prev.filter(f => f.lead_id !== id));
      setNotes(prev => prev.filter(n => n.lead_id !== id));
      setActivities(prev => prev.filter(a => a.lead_id !== id));
    }
  };

  const addFollowUp = async (newFollowUp) => {
    const { data, error } = await supabase
      .from('follow_ups')
      .insert([newFollowUp])
      .select();

    if (data) {
      setFollowUps(prev => [...data, ...prev]);
      addActivity(newFollowUp.lead_id, 'follow_up', `Scheduled follow-up`);
    }
  };

  const updateFollowUp = async (updatedFollowUp) => {
    const { data, error } = await supabase
      .from('follow_ups')
      .update(updatedFollowUp)
      .eq('id', updatedFollowUp.id)
      .select();

    if (data) {
      setFollowUps(prev => prev.map(f => f.id === data[0].id ? data[0] : f));
      if (updatedFollowUp.status === 'Completed') {
        addActivity(data[0].lead_id, 'follow_up', 'Follow-up marked as completed');
      }
    }
  };

  const deleteFollowUp = async (id) => {
    const { error } = await supabase
      .from('follow_ups')
      .delete()
      .eq('id', id);

    if (!error) {
      setFollowUps(prev => prev.filter(f => f.id !== id));
    }
  };

  const addNote = async (lead_id, content) => {
    const { data, error } = await supabase
      .from('notes')
      .insert([{ lead_id, content }])
      .select();

    if (data) {
      setNotes(prev => [...data, ...prev]);
      addActivity(lead_id, 'note', 'Added a new note');
    }
  };

  return (
    <LeadContext.Provider value={{ 
      leads, addLead, updateLead, deleteLead,
      followUps, addFollowUp, updateFollowUp, deleteFollowUp,
      notes, addNote,
      activities,
      loading
    }}>
      {children}
    </LeadContext.Provider>
  );
}

export function useLeads() {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLeads must be used within a LeadProvider');
  }
  return context;
}
