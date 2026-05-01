import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Hash } from 'lucide-react';
import { useDhikr } from '../context/DhikrContext';

const Field = ({ label, dir, value, onChange, placeholder, required }) => (
  <div>
    <label className="text-[11px] text-text-secondary mb-2 block uppercase tracking-widest font-semibold">{label}</label>
    <textarea
      dir={dir}
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
      className="w-full p-4 rounded-2xl bg-slate-800/60 border border-slate-700/30 text-text-primary focus:ring-1 focus:ring-accent resize-none h-16 text-sm leading-relaxed placeholder-slate-600"
    />
  </div>
);

const AddDhikrModal = ({ isOpen, onClose }) => {
  const { addDhikr } = useDhikr();
  const [formData, setFormData] = useState({ arabic: '', hindi: '', hinglish: '', target: 33 });

  if (!isOpen) return null;

  const set = (key) => (e) => setFormData(p => ({ ...p, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.hinglish && !formData.arabic && !formData.hindi) return;
    addDhikr({ ...formData, target: parseInt(formData.target) || 33 });
    onClose();
    setFormData({ arabic: '', hindi: '', hinglish: '', target: 33 });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 z-50 bg-black-60 flex items-end justify-center px-3 pb-3"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="bg-bg-secondary w-full rounded-[2rem] p-7 pb-10 max-h-[90vh] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          <div className="w-12 h-1.5 bg-slate-700 rounded-full mx-auto mb-8 opacity-50" />

          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-2xl font-bold">Add Dhikr</h3>
              <p className="text-xs text-text-secondary mt-1">Create your personal tasbih</p>
            </div>
            <button onClick={onClose} className="close-btn"><X size={20} /></button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Field label="Arabic (optional)" dir="rtl" value={formData.arabic} onChange={set('arabic')} placeholder="سبحان الله" />
            <Field label="Hindi (optional)" value={formData.hindi} onChange={set('hindi')} placeholder="सुभानअल्लाह" />
            <Field label="Hinglish / English *" value={formData.hinglish} onChange={set('hinglish')} placeholder="SubhanAllah" required />

            <div>
              <label className="text-[11px] text-text-secondary mb-2 block uppercase tracking-widest font-semibold">Target Count</label>
              <div className="relative">
                <Hash size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-accent" />
                <input
                  type="number"
                  value={formData.target}
                  onChange={set('target')}
                  className="w-full p-4 pl-10 rounded-2xl bg-slate-800/60 border border-slate-700/30 text-text-primary focus:ring-1 focus:ring-accent text-sm"
                  placeholder="33"
                />
              </div>
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              className="w-full py-5 rounded-2xl bg-accent text-white font-bold text-lg mt-6 shadow-lg shadow-accent/20 flex items-center justify-center gap-3"
            >
              <Plus size={20} /> Add to My Dhikrs
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AddDhikrModal;
