import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_DHIKRS, LANGUAGES } from '../constants/dhikrData';

const DhikrContext = createContext();

export const DhikrProvider = ({ children }) => {
  const [dhikrs, setDhikrs] = useState(() => {
    const saved = localStorage.getItem('dhikrs');
    return saved ? JSON.parse(saved) : INITIAL_DHIKRS;
  });

  const [activeDhikrId, setActiveDhikrId] = useState(() => {
    return localStorage.getItem('activeDhikrId') || INITIAL_DHIKRS[0].id;
  });

  const [counts, setCounts] = useState(() => {
    const saved = localStorage.getItem('counts');
    return saved ? JSON.parse(saved) : {};
  });

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || LANGUAGES.HINGLISH;
  });

  const [hapticsEnabled, setHapticsEnabled] = useState(() => {
    return localStorage.getItem('hapticsEnabled') !== 'false';
  });

  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem('soundEnabled') !== 'false';
  });

  const [streak, setStreak] = useState(() => {
    return parseInt(localStorage.getItem('streak')) || 0;
  });

  const [lastActiveDate, setLastActiveDate] = useState(() => {
    return localStorage.getItem('lastActiveDate') || null;
  });

  useEffect(() => {
    localStorage.setItem('dhikrs', JSON.stringify(dhikrs));
  }, [dhikrs]);

  useEffect(() => {
    localStorage.setItem('activeDhikrId', activeDhikrId);
  }, [activeDhikrId]);

  useEffect(() => {
    localStorage.setItem('counts', JSON.stringify(counts));
  }, [counts]);

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.dir = language === LANGUAGES.ARABIC ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    localStorage.setItem('hapticsEnabled', hapticsEnabled);
  }, [hapticsEnabled]);

  useEffect(() => {
    localStorage.setItem('soundEnabled', soundEnabled);
  }, [soundEnabled]);

  const activeDhikr = dhikrs.find(d => d.id === activeDhikrId) || dhikrs[0];
  const currentCount = counts[activeDhikrId] || 0;

  const increment = () => {
    setCounts(prev => ({
      ...prev,
      [activeDhikrId]: (prev[activeDhikrId] || 0) + 1
    }));
    
    // Streak logic
    const today = new Date().toDateString();
    if (lastActiveDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toDateString();

      if (lastActiveDate === yesterdayStr) {
        setStreak(prev => prev + 1);
      } else if (!lastActiveDate || lastActiveDate !== today) {
        // If it's a new day and not yesterday, reset streak to 1
        // But only if we actually did something today
        setStreak(1);
      }
      setLastActiveDate(today);
      localStorage.setItem('lastActiveDate', today);
    }

    if (hapticsEnabled && navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  useEffect(() => {
    localStorage.setItem('streak', streak.toString());
  }, [streak]);

  const decrement = () => {
    setCounts(prev => ({
      ...prev,
      [activeDhikrId]: Math.max(0, (prev[activeDhikrId] || 0) - 1)
    }));
  };

  const reset = () => {
    setCounts(prev => ({
      ...prev,
      [activeDhikrId]: 0
    }));
  };

  const addDhikr = (newDhikr) => {
    const dhikrWithId = {
      ...newDhikr,
      id: `custom-${Date.now()}`
    };
    setDhikrs(prev => [...prev, dhikrWithId]);
    setActiveDhikrId(dhikrWithId.id);
  };

  const deleteDhikr = (id) => {
    if (dhikrs.length <= 1) return; // Keep at least one
    setDhikrs(prev => prev.filter(d => d.id !== id));
    if (activeDhikrId === id) {
      setActiveDhikrId(dhikrs[0].id === id ? dhikrs[1].id : dhikrs[0].id);
    }
  };

  const value = {
    dhikrs,
    setDhikrs,
    activeDhikr,
    setActiveDhikrId,
    currentCount,
    increment,
    decrement,
    reset,
    addDhikr,
    deleteDhikr,
    streak,
    language,
    setLanguage,
    hapticsEnabled,
    setHapticsEnabled,
    soundEnabled,
    setSoundEnabled,
  };

  return (
    <DhikrContext.Provider value={value}>
      {children}
    </DhikrContext.Provider>
  );
};

export const useDhikr = () => {
  const context = useContext(DhikrContext);
  if (!context) {
    throw new Error('useDhikr must be used within a DhikrProvider');
  }
  return context;
};
