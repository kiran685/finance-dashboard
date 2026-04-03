import { useAppContext } from '../context/AppContext.jsx';

const SettingsPage = () => {
  const { theme, setTheme, role, setRole } = useAppContext();

  const roleStyle =
    role === 'Admin'
      ? 'bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-200'
      : 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-200';

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Settings</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl p-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <h3 className="font-semibold mb-2">Theme</h3>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
          >
            Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
          </button>
        </div>

        <div className="rounded-2xl p-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <h3 className="font-semibold mb-2">Role</h3>
          <p className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${roleStyle}`}>Current: {role}</p>
          <label className="mt-3 block text-sm">Change Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent mt-1"
          >
            <option value="Viewer">Viewer</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
