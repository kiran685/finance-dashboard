import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useAppContext } from '../context/AppContext.jsx';

const COLORS = ['#4f46e5', '#6366f1', '#3b82f6', '#14b8a6', '#f59e0b', '#ef4444', '#6d28d9', '#10b981'];

const getCategoryBreakdown = (transactions) => {
  const categoryMap = {};
  transactions.forEach((tx) => {
    if (tx.type === 'expense') {
      categoryMap[tx.category] = (categoryMap[tx.category] || 0) + Number(tx.amount);
    }
  });

  return Object.entries(categoryMap).map(([name, value]) => ({ name, value }));
};

const PieChartCard = () => {
  const { transactions } = useAppContext();
  const data = getCategoryBreakdown(transactions);

  return (
    <div className="rounded-2xl p-4 ring-1 ring-slate-200 dark:ring-slate-800 bg-white/70 dark:bg-slate-800/75 shadow-lg backdrop-blur">
      <h3 className="text-base font-semibold mb-3">Spending by Category</h3>
      {data.length === 0 ? (
        <div className="h-56 flex items-center justify-center text-slate-500 dark:text-slate-400">
          No expense data to display.
        </div>
      ) : (
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
              <Legend verticalAlign="bottom" height={42} />
              <Pie data={data} dataKey="value" nameKey="name" outerRadius={90} fill="#8884d8">
                {data.map((entry, idx) => (
                  <Cell key={`slice-${entry.name}`} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default PieChartCard;
