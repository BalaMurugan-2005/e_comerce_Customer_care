import { useState, useEffect } from 'react';
import { supportServices } from '../services/support.services';

export const useSupportAuth = () => {
  const [agent, setAgent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedAgent = supportServices.getCurrentAgent();
    setAgent(storedAgent);
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const agentData = await supportServices.login(email, password);
      setAgent(agentData);
      return { success: true, agent: agentData };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    await supportServices.logout();
    setAgent(null);
  };

  return {
    agent,
    loading,
    login,
    logout,
    isAuthenticated: !!agent
  };
};