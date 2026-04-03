import { saveAs } from 'file-saver';

export const round = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

export const getUniqueId = () => Date.now() + Math.floor(Math.random() * 1000);

export const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

export const formatDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
};

export const getLocalStorage = (key, fallback) => {
  if (typeof window === 'undefined') return fallback;
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
};

export const setLocalStorage = (key, value) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
};

export const exportTransactionsCSV = (transactions) => {
  const header = ['id', 'description', 'amount', 'category', 'type', 'date'];
  const csvRows = [header.join(',')];

  transactions.forEach((tx) => {
    csvRows.push([tx.id, tx.description, tx.amount, tx.category, tx.type, tx.date].join(','));
  });

  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, `transactions_${new Date().toISOString().slice(0, 10)}.csv`);
};
