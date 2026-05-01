import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDhikr } from '../context/DhikrContext';
import { LANGUAGES } from '../constants/dhikrData';
import { Plus, Trash2, Check, BookOpen } from 'lucide-react';
import AddDhikrModal from './AddDhikrModal';

const DhikrSelector = ({ isOpen, onClose }) => {
  const { dhikrs, activeDhikr, setActiveDhikrId, language, deleteDhikr } = useDhikr();
  const [isAdding, setIsAdding] = useState(false);

  if (!isOpen) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 z-50 bg-black-60 flex flex-col justify-end"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          style={{
            background: 'var(--bg-secondary)',
            borderRadius: '2rem 2rem 0 0',
            maxHeight: '88vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            margin: '0 8px',
            borderTopLeftRadius: '2rem',
            borderTopRightRadius: '2rem',
          }}
          onClick={e => e.stopPropagation()}
        >
          {/* Gradient Header */}
          <div style={{
            background: 'linear-gradient(135deg, #064e3b 0%, #065f46 60%, #047857 100%)',
            padding: '24px 24px 28px',
            flexShrink: 0,
          }}>
            <div style={{ width: '40px', height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '999px', margin: '0 auto 20px' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: '10px', letterSpacing: '0.15em', color: 'rgba(167,243,208,0.8)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '6px' }}>
                  <BookOpen size={10} style={{ display: 'inline', marginRight: '5px' }} />
                  {dhikrs.length} Tasbih Available
                </p>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>Dhikr List</h3>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsAdding(true)}
                style={{
                  width: '48px', height: '48px', borderRadius: '16px',
                  background: 'rgba(255,255,255,0.15)',
                  border: '1px solid rgba(255,255,255,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', backdropFilter: 'blur(10px)',
                  transition: 'all 0.2s ease',
                }}
              >
                <Plus size={22} />
              </motion.button>
            </div>
          </div>

          {/* Scrollable List */}
          <div style={{ overflowY: 'auto', padding: '20px 16px 32px', flex: 1 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {dhikrs.map((dhikr, index) => {
                const isActive = dhikr.id === activeDhikr.id;
                const displayText =
                  language === LANGUAGES.ARABIC ? dhikr.arabic :
                  language === LANGUAGES.HINDI ? dhikr.hindi :
                  dhikr.hinglish;

                return (
                  <motion.div
                    key={dhikr.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                    style={{
                      borderRadius: '1.4rem',
                      overflow: 'hidden',
                      boxShadow: isActive ? '0 8px 24px rgba(16,185,129,0.2)' : '0 2px 8px rgba(0,0,0,0.15)',
                      border: isActive ? '1px solid rgba(16,185,129,0.4)' : '1px solid rgba(51,65,85,0.25)',
                    }}
                  >
                    <button
                      onClick={() => { setActiveDhikrId(dhikr.id); onClose(); }}
                      style={{
                        width: '100%',
                        background: isActive
                          ? 'linear-gradient(135deg, #059669 0%, #10b981 100%)'
                          : 'rgba(15,23,42,0.7)',
                        padding: '18px 18px 14px',
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: '12px',
                        textAlign: 'left',
                      }}
                    >
                      {/* Left: number + text */}
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', flex: 1, minWidth: 0 }}>
                        <div style={{
                          width: '32px', height: '32px', borderRadius: '10px', flexShrink: 0,
                          background: isActive ? 'rgba(255,255,255,0.2)' : 'rgba(16,185,129,0.1)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '12px', fontWeight: 700,
                          color: isActive ? '#fff' : 'var(--accent)',
                        }}>
                          {index + 1}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{
                            fontWeight: 700,
                            fontSize: language === LANGUAGES.ARABIC ? '1.15rem' : '1rem',
                            color: isActive ? '#fff' : '#e2e8f0',
                            wordBreak: 'break-word',
                            lineHeight: 1.4,
                            marginBottom: '8px',
                          }}>
                            {displayText}
                          </p>
                          <span style={{
                            fontSize: '10px', fontWeight: 700,
                            letterSpacing: '0.1em', textTransform: 'uppercase',
                            padding: '3px 10px', borderRadius: '999px',
                            background: isActive ? 'rgba(255,255,255,0.18)' : 'rgba(16,185,129,0.1)',
                            color: isActive ? 'rgba(255,255,255,0.85)' : 'var(--accent)',
                          }}>
                            {dhikr.target}×
                          </span>
                        </div>
                      </div>

                      {/* Right: check or delete */}
                      <div style={{ flexShrink: 0, paddingTop: '2px' }}>
                        {isActive ? (
                          <motion.div
                            layoutId="check"
                            style={{
                              width: '30px', height: '30px', borderRadius: '50%',
                              background: 'rgba(255,255,255,0.25)',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}
                          >
                            <Check size={16} color="#fff" strokeWidth={3} />
                          </motion.div>
                        ) : (
                          <button
                            onClick={e => { e.stopPropagation(); deleteDhikr(dhikr.id); }}
                            style={{
                              width: '34px', height: '34px', borderRadius: '12px',
                              background: 'rgba(239,68,68,0.08)',
                              border: '1px solid rgba(239,68,68,0.18)',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              color: '#ef4444', transition: 'all 0.2s ease',
                            }}
                          >
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            <p style={{ textAlign: 'center', fontSize: '10px', color: '#334155', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '28px' }}>
              {dhikrs.length} dhikrs · tap to select
            </p>
          </div>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {isAdding && (
          <AddDhikrModal isOpen={isAdding} onClose={() => setIsAdding(false)} />
        )}
      </AnimatePresence>
    </>
  );
};

export default DhikrSelector;
