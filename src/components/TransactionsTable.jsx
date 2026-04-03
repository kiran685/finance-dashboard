import { Download, Filter, Search, SortAsc, SortDesc } from 'lucide-react';
import { useMemo } from 'react';
import { useAppContext } from '../context/AppContext.jsx';
import { formatCurrency, formatDate, exportTransactionsCSV } from '../utils/helpers.js';
import EmptyState from './EmptyState.jsx';

const TransactionsTable = () => {
  const {
    filteredTransactions,
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    sortKey,
    setSortKey,
    sortOrder,
    setSortOrder,
    totals,
    transactions,
  } = useAppContext();

  const rows = useMemo(() => filteredTransactions, [filteredTransactions]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder((order) => (order === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  return (
    <section className="rounded-2xl p-4 ring-1 ring-slate-200 dark:ring-slate-800 bg-white/70 dark:bg-slate-800/75 shadow-lg backdrop-blur">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 rounded-xl px-3 py-2">
            <Search className="w-4 h-4" />
            <input
              type="search"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none text-sm w-44"
            />
          </div>

          <button
            className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-900 px-3 py-2 rounded-xl text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-common"
            onClick={() => setFilterType('all')}
          >
            <Filter className="w-4 h-4" />
            All
          </button>
          <button
            className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-900 px-3 py-2 rounded-xl text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-common"
            onClick={() => setFilterType('income')}
          >
            Income
          </button>
          <button
            className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-900 px-3 py-2 rounded-xl text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-common"
            onClick={() => setFilterType('expense')}
          >
            Expense
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600 dark:text-slate-400">Total: {formatCurrency(totals.total)}</span>
          <button
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-indigo-500 transition-common"
            onClick={() => exportTransactionsCSV(transactions)}
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState title="No transactions yet" description="Search, filter or add transactions to see them here." />
      ) : (
        <div className="overflow-auto scrollbar-hide">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 dark:text-slate-300 text-xs uppercase tracking-wide">
                <th className="px-3 py-2">Description</th>
                <th className="px-3 py-2 cursor-pointer" onClick={() => handleSort('category')}>
                  Category {sortKey === 'category' ? (sortOrder === 'asc' ? <SortAsc className="inline w-3 h-3" /> : <SortDesc className="inline w-3 h-3" />) : null}
                </th>
                <th className="px-3 py-2 cursor-pointer" onClick={() => handleSort('amount')}>
                  Amount {sortKey === 'amount' ? (sortOrder === 'asc' ? <SortAsc className="inline w-3 h-3" /> : <SortDesc className="inline w-3 h-3" />) : null}
                </th>
                <th className="px-3 py-2">Type</th>
                <th className="px-3 py-2 cursor-pointer" onClick={() => handleSort('date')}>
                  Date {sortKey === 'date' ? (sortOrder === 'asc' ? <SortAsc className="inline w-3 h-3" /> : <SortDesc className="inline w-3 h-3" />) : null}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((tx) => (
                <tr key={tx.id} className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 transition-common">
                  <td className="px-3 py-3 font-medium">{tx.description}</td>
                  <td className="px-3 py-3">{tx.category}</td>
                  <td className={`px-3 py-3 ${tx.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                  <td className="px-3 py-3 capitalize">{tx.type}</td>
                  <td className="px-3 py-3">{formatDate(tx.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default TransactionsTable;
