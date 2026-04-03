import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { initialTransactions } from '../data/seedData.js';
import { getLocalStorage, setLocalStorage, getUniqueId } from '../utils/helpers.js';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [role, setRole] = useState('Viewer');
  const [isLoading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortKey, setSortKey] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const existingTheme = getLocalStorage('ft_theme', 'light');
    setTheme(existingTheme);
  }, []);

  useEffect(() => {
    const body = document.documentElement;
    if (theme === 'dark') {
      body.classList.add('dark');
    } else {
      body.classList.remove('dark');
    }
    setLocalStorage('ft_theme', theme);
  }, [theme]);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const saved = getLocalStorage('ft_transactions', initialTransactions);
      setTransactions(saved);
      const savedRole = getLocalStorage('ft_role', 'Viewer');
      setRole(savedRole);
      setLoading(false);
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      setLocalStorage('ft_transactions', transactions);
    }
  }, [transactions, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      setLocalStorage('ft_role', role);
    }
  }, [role, isLoading]);

  const addTransaction = (tx) => {
    setTransactions((prev) => [{ ...tx, id: getUniqueId() }, ...prev]);
  };

  const getFilteredTransactions = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return transactions
      .filter((tx) =>
        (filterType === 'all' || tx.type === filterType) &&
        (tx.description.toLowerCase().includes(normalized) || tx.category.toLowerCase().includes(normalized))
      )
      .sort((a, b) => {
        if (sortKey === 'amount') {
          return sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount;
        }
        if (sortKey === 'category') {
          return sortOrder === 'asc'
            ? a.category.localeCompare(b.category)
            : b.category.localeCompare(a.category);
        }
        if (sortKey === 'date') {
          return sortOrder === 'asc'
            ? new Date(a.date) - new Date(b.date)
            : new Date(b.date) - new Date(a.date);
        }
        return 0;
      });
  }, [transactions, filterType, searchQuery, sortKey, sortOrder]);

  const totals = useMemo(() => {
    const summary = { income: 0, expense: 0, total: 0 }; 
    transactions.forEach((tx) => {
      if (tx.type === 'income') summary.income += Number(tx.amount);
      else if (tx.type === 'expense') summary.expense += Number(tx.amount);
    });
    summary.total = summary.income - summary.expense;
    return summary;
  }, [transactions]);

  const insights = useMemo(() => {
    if (transactions.length === 0) return { highestCategory: 'N/A', observation: 'No transactions yet.' };

    const categoryTotals = transactions.reduce((acc, tx) => {
      if (tx.type !== 'expense') return acc;
      acc[tx.category] = (acc[tx.category] || 0) + Number(tx.amount);
      return acc;
    }, {});

    const highestCategory = Object.keys(categoryTotals).reduce(
      (max, c) => (categoryTotals[c] > (categoryTotals[max] || 0) ? c : max),
      ''
    );

    const observation = totals.total >= 0
      ? 'Your balance is positive. Great job maintaining income above expenses.'
      : 'Your expenses exceed income. Consider reducing spending in some categories.';

    return {
      highestCategory: highestCategory || 'No expense categories',
      observation,
    };
  }, [transactions, totals.total]);

  return (
    <AppContext.Provider
      value={{
        transactions,
        filteredTransactions: getFilteredTransactions,
        addTransaction,
        role,
        setRole,
        isLoading,
        modalOpen,
        setModalOpen,
        searchQuery,
        setSearchQuery,
        filterType,
        setFilterType,
        sortKey,
        setSortKey,
        sortOrder,
        setSortOrder,
        totals,
        insights,
        theme,
        setTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used inside AppProvider');
  return context;
};
