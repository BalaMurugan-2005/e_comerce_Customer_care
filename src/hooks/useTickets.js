import { useState, useEffect } from 'react';
import { supportServices } from '../services/support.services';

export const useTickets = (initialFilters = {}) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(initialFilters);

  const fetchTickets = async (filterParams = filters) => {
    setLoading(true);
    try {
      const data = await supportServices.getTickets(filterParams);
      setTickets(data);
    } catch (error) {
      console.error('Error fetching tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [filters]);

  const updateTicketStatus = async (ticketId, status) => {
    try {
      await supportServices.updateTicketStatus(ticketId, status);
      await fetchTickets(); // Refresh the list
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const addInternalNote = async (ticketId, note) => {
    try {
      await supportServices.addInternalNote(ticketId, note);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const escalateTicket = async (ticketId, reason) => {
    try {
      await supportServices.escalateToAdmin(ticketId, reason);
      await fetchTickets();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  return {
    tickets,
    loading,
    filters,
    setFilters,
    fetchTickets,
    updateTicketStatus,
    addInternalNote,
    escalateTicket
  };
};