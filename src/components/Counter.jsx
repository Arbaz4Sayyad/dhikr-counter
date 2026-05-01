import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Minus } from 'lucide-react';
import { useDhikr } from '../context/DhikrContext';
import { LANGUAGES } from '../constants/dhikrData';

const Counter = () => {
  const { activeDhikr, currentCount, increment, reset, decrement, language } = useDhikr();
  const progress = Math.min((currentCount / activeDhikr.target) * 100, 100);
  const isComplete = currentCount >= activeDhikr.target;

  const getDisplayText = () => {
    if (language === LANGUAGES.ARABIC) return activeDhikr.arabic;
    if (language === LANGUAGES.HINDI) return activeDhikr.hindi;
    return activeDhikr.hinglish;
  };

  const size = 220;
  const strokeWidth = 3;
  const radius = (size / 2) - strokeWidth * 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px 32px', overflow: 'hidden' }}>

      {/* Dhikr Name */}
      <motion.div
        key={activeDhikr.id + language}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ textAlign: 'center', width: '100%', padding: '0 16px' }}
      >
        <h2 style={{
          fontWeight: 700,
          fontSize: language === LANGUAGES.ARABIC ? '1.5rem' : '1.3rem',
          color: '#f1f5f9',
          wordBreak: 'break-word',
          lineHeight: 1.35,
          marginBottom: '8px',
          letterSpacing: language === LANGUAGES.ARABIC ? '0.02em' : '-0.01em',
        }}>
          {getDisplayText()}
        </h2>
        <span style={{
          display: 'inline-block',
          fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em',
          textTransform: 'uppercase',
          padding: '4px 14px', borderRadius: '999px',
          background: 'rgba(16,185,129,0.12)',
          color: 'var(--accent)',
          border: '1px solid rgba(16,185,129,0.2)',
        }}>
          Target: {activeDhikr.target}
        </span>
      </motion.div>

      {/* Counter Circle */}
      <motion.div
        onClick={increment}
        whileTap={{ scale: 0.93 }}
        style={{ position: 'relative', cursor: 'pointer', userSelect: 'none' }}
      >
        {/* Outer glow ring */}
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              position: 'absolute', inset: '-12px', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />
        )}

        <svg width={size} height={size} style={{ display: 'block' }}>
          {/* Background track */}
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke="rgba(30,41,59,0.8)"
            strokeWidth={strokeWidth}
          />
          {/* Progress arc */}
          <motion.circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke={isComplete ? '#34d399' : '#10b981'}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            animate={{ strokeDashoffset }}
            transition={{ type: 'spring', stiffness: 60, damping: 22 }}
            style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
          />

          {/* Center background circle */}
          <circle
            cx={size / 2} cy={size / 2} r={radius - strokeWidth - 6}
            fill="rgba(15,23,42,0.5)"
          />
        </svg>

        {/* Count number overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none',
        }}>
          <AnimatePresence mode="wait">
            <motion.span
              key={currentCount}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 0.15 }}
              style={{
                fontSize: '4.5rem', fontWeight: 800,
                color: isComplete ? '#34d399' : '#10b981',
                lineHeight: 1,
                textShadow: `0 0 30px ${isComplete ? 'rgba(52,211,153,0.5)' : 'rgba(16,185,129,0.4)'}`,
              }}
            >
              {currentCount}
            </motion.span>
          </AnimatePresence>
          <span style={{ fontSize: '10px', color: 'rgba(100,116,139,0.7)', marginTop: '4px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {isComplete ? '✓ Complete' : 'tap to count'}
          </span>
        </div>
      </motion.div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <motion.button
          whileTap={{ scale: 0.88 }}
          onClick={e => { e.stopPropagation(); decrement(); }}
          style={{
            width: '52px', height: '52px', borderRadius: '18px',
            background: 'rgba(30,41,59,0.8)',
            border: '1px solid rgba(51,65,85,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#94a3b8', cursor: 'pointer',
          }}
          aria-label="Decrement"
        >
          <Minus size={20} />
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.88 }}
          onClick={e => { e.stopPropagation(); reset(); }}
          style={{
            width: '52px', height: '52px', borderRadius: '18px',
            background: 'rgba(30,41,59,0.8)',
            border: '1px solid rgba(51,65,85,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#94a3b8', cursor: 'pointer',
          }}
          aria-label="Reset"
        >
          <RotateCcw size={20} />
        </motion.button>
      </div>
    </div>
  );
};

export default Counter;
