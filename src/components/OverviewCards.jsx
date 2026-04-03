import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';
import { formatCurrency } from '../utils/helpers.js';

const statData = [
  { label: 'Total Balance', icon: DollarSign, valueKey: 'total' },
  { label: 'Income', icon: TrendingUp, valueKey: 'income' },
  { label: 'Expenses', icon: TrendingDown, valueKey: 'expense' },
];

const OverviewCards = () => {
  const { totals } = useAppContext();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {statData.map((item) => {
        const Icon = item.icon;
        const value = totals[item.valueKey] || 0;
        return (
          <div
            key={item.label}
            className="rounded-2xl p-5 ring-1 ring-slate-200 dark:ring-slate-800 bg-white/70 dark:bg-slate-800/75 shadow-lg backdrop-blur"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{item.label}</h3>
              <span className="p-2 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 rounded-lg">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="text-2xl md:text-3xl font-bold">{formatCurrency(value)}</p>
          </div>
        );
      })}
    </div>
  );
};

export default OverviewCards;
