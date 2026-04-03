import { useAppContext } from '../context/AppContext.jsx';

const RoleSwitcher = () => {
  const { role, setRole } = useAppContext();

  const roleStyle =
    role === 'Admin'
      ? 'bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-200'
      : 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-200';

  return (
    <div className="flex items-center gap-2 rounded-xl p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm">
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${roleStyle}`}>Role: {role}</span>
      <div className="flex gap-1">
        <button
          onClick={() => setRole('Viewer')}
          className={`px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
            role === 'Viewer'
              ? 'bg-blue-500 text-white'
              : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
          }`}
          aria-pressed={role === 'Viewer'}
        >
          Viewer
        </button>
        <button
          onClick={() => setRole('Admin')}
          className={`px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
            role === 'Admin'
              ? 'bg-rose-500 text-white'
              : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
          }`}
          aria-pressed={role === 'Admin'}
        >
          Admin
        </button>
      </div>
    </div>
  );
};

export default RoleSwitcher;
