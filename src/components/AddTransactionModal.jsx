import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';
import { useAppContext } from '../context/AppContext.jsx';

const initialForm = { description: '', amount: '', category: '', type: 'expense', date: '' };

const AddTransactionModal = () => {
  const { addTransaction, setModalOpen } = useAppContext();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  const handleInput = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.description.trim()) return setError('Description is required.');
    if (!form.category.trim()) return setError('Category is required.');
    if (!form.amount || Number(form.amount) <= 0) return setError('Amount must be greater than 0.');
    if (!form.date) return setError('Date is required.');

    addTransaction({
      description: form.description.trim(),
      category: form.category.trim(),
      amount: Number(form.amount),
      type: form.type,
      date: form.date,
    });

    setForm(initialForm);
    setModalOpen(false);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 shadow-xl p-6"
          initial={{ scale: 0.9, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 30, opacity: 0 }}
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Add New Transaction</h3>
            <button onClick={() => setModalOpen(false)} aria-label="Close" className="text-slate-500 hover:text-slate-800 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-sm">Description</label>
              <input
                value={form.description}
                onChange={(e) => handleInput('description', e.target.value)}
                placeholder="e.g. Spotify subscription"
                className="w-full mt-1 p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100 outline-none"
              />
            </div>
            <div>
              <label className="text-sm">Category</label>
              <input
                value={form.category}
                onChange={(e) => handleInput('category', e.target.value)}
                placeholder="e.g. Entertainment"
                className="w-full mt-1 p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100 outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm">Amount</label>
                <input
                  type="number"
                  value={form.amount}
                  onChange={(e) => handleInput('amount', e.target.value)}
                  step="0.01"
                  min="0"
                  className="w-full mt-1 p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100 outline-none"
                />
              </div>
              <div>
                <label className="text-sm">Date</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => handleInput('date', e.target.value)}
                  className="w-full mt-1 p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-sm">Type</label>
              <select
                value={form.type}
                onChange={(e) => handleInput('type', e.target.value)}
                className="w-full mt-1 p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100 outline-none"
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
            {error && <p className="text-rose-500 text-sm">{error}</p>}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-common"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-common"
              >
                Save
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AddTransactionModal;
