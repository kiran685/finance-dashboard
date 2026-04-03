import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAppContext } from '../context/AppContext.jsx';
import { formatCurrency } from '../utils/helpers.js';

const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const getMonthlyTrend = (transactions) => {
  const months = Array.from({ length: 12 }, (_, i) => ({ month: monthLabels[i], value: 0 }));

  transactions.forEach((tx) => {
    const date = new Date(tx.date);
    if (!Number.isNaN(date.getTime())) {
      const idx = date.getMonth();
      months[idx].value += tx.type === 'income' ? Number(tx.amount) : -Number(tx.amount);
    }
  });

  let cumulative = 0;
  return months.map((entry) => {
    cumulative += entry.value;
    return { ...entry, cumulative: Number(cumulative.toFixed(2)) };
  });
};

const LineChartCard = () => {
  const { transactions } = useAppContext();
  const trendData = getMonthlyTrend(transactions);

  return (
    <div className="rounded-2xl p-4 ring-1 ring-slate-200 dark:ring-slate-800 bg-white/70 dark:bg-slate-800/75 shadow-lg backdrop-blur">
      <h3 className="text-base font-semibold mb-3">Monthly Trend</h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
        Net balance change over the year.
      </p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E1" />
            <XAxis dataKey="month" stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" tickFormatter={(value) => `$${value}`} />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Line type="monotone" dataKey="cumulative" stroke="#4f46e5" strokeWidth={3} dot={{ r: 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LineChartCard;
