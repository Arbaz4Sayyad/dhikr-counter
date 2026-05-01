import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Settings as SettingsIcon, Flame } from 'lucide-react';
import { DhikrProvider, useDhikr } from './context/DhikrContext';
import Counter from './components/Counter';
import DhikrSelector from './components/DhikrSelector';
import Settings from './components/Settings';

function AppContent() {
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { streak } = useDhikr();

  return (
    <div style={{ height: '100vh', width: '100vw', maxWidth: '500px', margin: '0 auto', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden', background: 'var(--bg-primary)' }}>

      {/* Background decorative blobs */}
      <div style={{ position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)', width: '340px', height: '340px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-60px', right: '-40px', width: '220px', height: '220px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      {/* Header */}
      <header style={{ padding: '20px 20px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10, flexShrink: 0 }}>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsSelectorOpen(true)}
          style={{
            width: '44px', height: '44px', borderRadius: '14px',
            background: 'rgba(15,23,42,0.8)',
            border: '1px solid rgba(51,65,85,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#94a3b8', cursor: 'pointer',
          }}
        >
          <Menu size={20} />
        </motion.button>

        {/* Center title + streak */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <h1 style={{ fontSize: '1.1rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#f8fafc' }}>Tasbih</h1>
          {streak > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '5px',
                padding: '2px 10px', borderRadius: '999px',
                background: 'rgba(16,185,129,0.12)',
                border: '1px solid rgba(16,185,129,0.2)',
              }}
            >
              <Flame size={10} color="#10b981" />
              <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#10b981' }}>
                {streak} Day Streak
              </span>
            </motion.div>
          )}
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsSettingsOpen(true)}
          style={{
            width: '44px', height: '44px', borderRadius: '14px',
            background: 'rgba(15,23,42,0.8)',
            border: '1px solid rgba(51,65,85,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#94a3b8', cursor: 'pointer',
          }}
        >
          <SettingsIcon size={20} />
        </motion.button>
      </header>

      {/* Main counter */}
      <Counter />

      {/* Modals */}
      <AnimatePresence>
        {isSelectorOpen && (
          <DhikrSelector isOpen={isSelectorOpen} onClose={() => setIsSelectorOpen(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSettingsOpen && (
          <Settings isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <DhikrProvider>
      <AppContent />
    </DhikrProvider>
  );
}

export default App;
