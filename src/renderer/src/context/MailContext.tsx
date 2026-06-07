import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import * as api from '../api/mailtm';

interface MailContextType {
  account: { address: string; token: string; id: string } | null;
  messages: api.Message[];
  selectedMessage: api.Message | null;
  loading: boolean;
  error: string | null;
  refreshing: boolean;
  generateNewAccount: () => Promise<void>;
  selectMessage: (id: string) => Promise<void>;
  deleteMessage: (id: string) => Promise<void>;
}

const MailContext = createContext<MailContextType | undefined>(undefined);

export const useMail = () => {
  const context = useContext(MailContext);
  if (!context) throw new Error('useMail must be used within a MailProvider');
  return context;
};

export const MailProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [account, setAccount] = useState<{ address: string; token: string; id: string } | null>(null);
  const [messages, setMessages] = useState<api.Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<api.Message | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pollInterval = useRef<NodeJS.Timeout | null>(null);

  const showNotification = (title: string, body: string) => {
    if (Notification.permission === 'granted') {
      new Notification(title, { body });
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          new Notification(title, { body });
        }
      });
    }
  };

  const fetchMessages = useCallback(async (token: string, silent = false) => {
    if (!silent) setRefreshing(true);
    try {
      const newMessages = await api.getMessages(token);
      
      setMessages(prev => {
        // Check for new messages to trigger notification
        if (prev.length > 0) {
          const prevIds = new Set(prev.map(m => m.id));
          const newest = newMessages.find(m => !prevIds.has(m.id));
          if (newest) {
            showNotification(`New Email from ${newest.from.name || newest.from.address}`, newest.subject);
          }
        }
        return newMessages;
      });
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    } finally {
      if (!silent) setRefreshing(false);
    }
  }, []);

  const generateNewAccount = async () => {
    setLoading(true);
    setError(null);
    try {
      const domains = await api.getAvailableDomains();
      if (domains.length === 0) throw new Error('No domains available');
      
      const domain = domains[0].domain;
      const randomId = Math.random().toString(36).substring(2, 10);
      const address = `${randomId}@${domain}`;
      const password = Math.random().toString(36).substring(2, 15);
      
      const newAcc = await api.createAccount(address, password);
      const token = await api.getToken(address, password);
      
      const accountData = { address: newAcc.address, token, id: newAcc.id };
      setAccount(accountData);
      localStorage.setItem('mailtm_account', JSON.stringify({ ...accountData, password }));
      
      setMessages([]);
      setSelectedMessage(null);
      await fetchMessages(token);
    } catch (err: any) {
      setError(err.message || 'Failed to generate account');
    } finally {
      setLoading(false);
    }
  };

  const selectMessage = async (id: string) => {
    if (!account) return;
    try {
      const details = await api.getMessage(id, account.token);
      setSelectedMessage(details);
      // Mark as read in the list locally
      setMessages(prev => prev.map(m => m.id === id ? { ...m, seen: true } : m));
    } catch (err) {
      console.error('Failed to fetch message details:', err);
    }
  };

  const deleteMessage = async (id: string) => {
    if (!account) return;
    try {
      await api.deleteMessage(id, account.token);
      setMessages(prev => prev.filter(m => m.id !== id));
      if (selectedMessage?.id === id) setSelectedMessage(null);
    } catch (err) {
      console.error('Failed to delete message:', err);
    }
  };

  // Initial Load
  useEffect(() => {
    const saved = localStorage.getItem('mailtm_account');
    if (saved) {
      const parsed = JSON.parse(saved);
      // We could verify token here, but for simplicity we'll just try to use it
      setAccount({ address: parsed.address, token: parsed.token, id: parsed.id });
      fetchMessages(parsed.token).finally(() => setLoading(false));
    } else {
      generateNewAccount();
    }
  }, []);

  // Polling
  useEffect(() => {
    if (account?.token) {
      pollInterval.current = setInterval(() => {
        fetchMessages(account.token, true);
      }, 5000);
    }
    return () => {
      if (pollInterval.current) clearInterval(pollInterval.current);
    };
  }, [account, fetchMessages]);

  return (
    <MailContext.Provider value={{ 
      account, 
      messages, 
      selectedMessage, 
      loading, 
      error, 
      refreshing,
      generateNewAccount,
      selectMessage,
      deleteMessage
    }}>
      {children}
    </MailContext.Provider>
  );
};
