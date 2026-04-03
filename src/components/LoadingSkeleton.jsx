const LoadingSkeleton = () => {
  const skeleton = (height = 'h-24') => (
    <div className={`rounded-xl bg-slate-200 dark:bg-slate-800 ${height} animate-pulse`} />
  );

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{skeleton()}</div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {skeleton('h-72')}
        {skeleton('h-72')}
        {skeleton('h-72')}
      </div>
      <div className="rounded-xl p-5 bg-white dark:bg-slate-800 shadow-lg ring-1 ring-slate-200 dark:ring-slate-700">{skeleton('h-96')}</div>
    </div>
  );
};

export default LoadingSkeleton;
