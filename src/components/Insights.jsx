import { useAppContext } from '../context/AppContext.jsx';

const Insights = () => {
  const { insights } = useAppContext();

  return (
    <div className="rounded-2xl p-4 ring-1 ring-slate-200 dark:ring-slate-800 bg-white/70 dark:bg-slate-800/75 shadow-lg backdrop-blur">
      <h3 className="text-base font-semibold mb-3">Insights</h3>
      <div className="space-y-3 text-sm">
        <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30">
          <p className="uppercase tracking-wide text-xs font-semibold text-indigo-700 dark:text-indigo-200">
            Highest Spending Category
          </p>
          <p className="text-lg font-bold text-slate-800 dark:text-slate-100 mt-1">{insights.highestCategory}</p>
        </div>

        <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900">
          <p className="font-medium">Observation</p>
          <p className="mt-1 text-slate-600 dark:text-slate-300">{insights.observation}</p>
        </div>
      </div>
    </div>
  );
};

export default Insights;
