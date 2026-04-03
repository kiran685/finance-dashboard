import { BarChart3, LogOut, PieChart, Settings2, User2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';

const menu = [
  { path: '/overview', icon: BarChart3, label: 'Overview' },
  { path: '/analytics', icon: PieChart, label: 'Analytics' },
  { path: '/settings', icon: Settings2, label: 'Settings' },
  { path: '/profile', icon: User2, label: 'Profile' },
];

const Sidebar = () => {
  const { theme, setTheme } = useAppContext();

  return (
    <aside className="w-20 md:w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-3 md:p-5 flex flex-col transition-colors">
      <div className="flex items-center gap-2 pb-5 border-b border-slate-200 dark:border-slate-800 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 flex items-center justify-center text-white">
          <span className="text-sm font-bold">FD</span>
        </div>
        <div className="hidden md:block">
          <h1 className="text-lg font-semibold">FinDash</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Financial Control</p>
        </div>
      </div>

      <nav className="flex-1 space-y-3" aria-label="Main navigation">
        {menu.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `w-full inline-flex items-center gap-3 px-3 py-2 rounded-xl transition-common ${
                isActive ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-100' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`
            }
          >
            <item.icon className="h-4 w-4" />
            <span className="hidden md:inline">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-200 dark:border-slate-800 pt-4 mt-4">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:opacity-90 transition-common"
        >
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
        <button className="w-full mt-3 flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:opacity-90 transition-common">
          <LogOut className="h-4 w-4" />
          <span className="hidden md:inline">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
