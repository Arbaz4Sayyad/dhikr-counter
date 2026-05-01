import React from 'react';
import { motion } from 'framer-motion';
import { useDhikr } from '../context/DhikrContext';
import { LANGUAGES } from '../constants/dhikrData';
import { X, Volume2, VolumeX, Smartphone, Globe, CheckCircle2 } from 'lucide-react';

const Settings = ({ isOpen, onClose }) => {
  const { language, setLanguage, hapticsEnabled, setHapticsEnabled, soundEnabled, setSoundEnabled } = useDhikr();

  if (!isOpen) return null;

  const langs = [
    { key: LANGUAGES.HINGLISH, label: 'Hinglish', script: 'En',  gradient: 'from-orange-500 to-orange-700' },
    { key: LANGUAGES.HINDI,    label: 'हिंदी',    script: 'हि',  gradient: 'from-blue-500 to-blue-700' },
    { key: LANGUAGES.ARABIC,   label: 'عربي',     script: 'ع',   gradient: 'from-emerald-500 to-emerald-700' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 bg-black-60 flex items-end justify-center px-3 pb-3"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 320 }}
        className="bg-bg-secondary w-full rounded-[2rem] overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header gradient bar */}
        <div style={{ background: 'linear-gradient(135deg, #064e3b 0%, #065f46 50%, #047857 100%)', padding: '28px 28px 24px' }}>
          <div className="flex justify-between items-start">
            <div>
              <p style={{ fontSize: '11px', letterSpacing: '0.15em', color: 'rgba(167,243,208,0.8)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '6px' }}>Preferences</p>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>Settings</h3>
            </div>
            <button onClick={onClose} className="close-btn" style={{ marginTop: '4px' }}><X size={18} /></button>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '28px', paddingBottom: '36px' }}>

          {/* Language */}
          <div style={{ marginBottom: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Globe size={14} color="var(--accent)" />
              <span style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--text-secondary)' }}>Language</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              {langs.map(({ key, label, script, gradient }) => {
                const active = language === key;
                return (
                  <motion.button
                    key={key}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setLanguage(key)}
                    style={{
                      padding: '16px 8px',
                      borderRadius: '1.2rem',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '10px',
                      border: active ? 'none' : '1px solid rgba(51,65,85,0.4)',
                      background: active
                        ? 'linear-gradient(135deg, #059669, #10b981)'
                        : 'rgba(30,41,59,0.6)',
                      boxShadow: active ? '0 8px 20px rgba(16,185,129,0.25)' : 'none',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <div style={{
                      width: '44px', height: '44px', borderRadius: '50%',
                      background: active ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.1rem', fontWeight: 700,
                      color: active ? '#fff' : 'var(--text-secondary)',
                    }}>
                      {script}
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: active ? '#fff' : '#94a3b8' }}>{label}</span>
                    {active && <CheckCircle2 size={14} color="rgba(255,255,255,0.8)" />}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Feedback toggles */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Smartphone size={14} color="var(--accent)" />
              <span style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--text-secondary)' }}>Feedback</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Vibration', sub: 'Haptic pulse on each count', state: hapticsEnabled, toggle: () => setHapticsEnabled(!hapticsEnabled), icon: <Smartphone size={20} color="var(--accent)" /> },
                { label: 'Sound', sub: 'Audio click on each count', state: soundEnabled, toggle: () => setSoundEnabled(!soundEnabled), icon: soundEnabled ? <Volume2 size={20} color="var(--accent)" /> : <VolumeX size={20} color="#64748b" /> },
              ].map(({ label, sub, state, toggle, icon }) => (
                <div key={label} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '18px 20px',
                  background: 'rgba(30,41,59,0.5)',
                  border: '1px solid rgba(51,65,85,0.25)',
                  borderRadius: '1.2rem',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(16,185,129,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {icon}
                    </div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '14px', color: '#f1f5f9' }}>{label}</p>
                      <p style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>{sub}</p>
                    </div>
                  </div>
                  <button onClick={toggle} style={{
                    width: '50px', height: '28px', borderRadius: '999px',
                    background: state ? 'var(--accent)' : '#334155',
                    position: 'relative', transition: 'background 0.3s',
                    boxShadow: state ? '0 0 12px rgba(16,185,129,0.3)' : 'none',
                  }}>
                    <motion.div animate={{ x: state ? 24 : 4 }} style={{
                      position: 'absolute', top: '4px', left: 0,
                      width: '20px', height: '20px', background: '#fff',
                      borderRadius: '50%', boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                    }} />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
};

export default Settings;
