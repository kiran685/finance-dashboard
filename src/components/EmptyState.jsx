const EmptyState = ({ title = 'No data available', description = 'No records to show yet.' }) => (
  <div className="p-6 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
    <p className="font-semibold text-slate-600 dark:text-slate-300">{title}</p>
    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{description}</p>
  </div>
);

export default EmptyState;
