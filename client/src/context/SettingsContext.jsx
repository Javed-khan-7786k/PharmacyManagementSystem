import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';
import { useSocket } from './SocketContext';

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const socket = useSocket();
  const [settings, setSettings] = useState({
    pharmacyName: 'Life Care Medical Store',
    address: 'Lotan Bazar, Siddharthnagar, UP, INDIA',
    phone: '+91 98765 43210',
    email: 'contact@lifecarepharmacy.com',
    gstNo: '09AAAAA0000A1Z5',
    taxRatePercent: 5,
    currencySymbol: '₹',
    thermalHeaderNote: 'Parvej Alam (Store Admin) • Certified Pharmacist',
    thermalFooterNote: 'Thank you for choosing Life Care Medical Store! Get well soon.',
    paymentMethods: {
      cash: { enabled: true, instructions: 'Accept cash payments at counter.' },
      upi: { enabled: true, upiId: 'parvejkhan7786king-2@okicici', merchantName: 'Life Care Medical Store' },
      card: { enabled: true, terminalName: 'Pine Labs POS Terminal' },
      onlineGateway: { enabled: false, provider: 'Razorpay', keyId: '', secretKey: '' }
    }
  });
  const [loading, setLoading] = useState(true);

  const fetchSettings = async () => {
    try {
      const res = await api.get('/settings');
      if (res.data) {
        setSettings(res.data);
      }
    } catch (err) {
      console.warn('Could not fetch settings, using defaults');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // Listen to Socket.io real-time settings update broadcast
  useEffect(() => {
    if (!socket) return;
    const handleSettingsUpdated = (updated) => {
      if (updated) {
        setSettings(updated);
      }
    };
    socket.on('settings_updated', handleSettingsUpdated);
    return () => {
      socket.off('settings_updated', handleSettingsUpdated);
    };
  }, [socket]);

  const updateSettings = async (newSettings) => {
    const res = await api.put('/settings', newSettings);
    if (res.data && res.data.settings) {
      setSettings(res.data.settings);
      return res.data.settings;
    }
    return newSettings;
  };

  return (
    <SettingsContext.Provider value={{ settings, setSettings, fetchSettings, updateSettings, loading }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
