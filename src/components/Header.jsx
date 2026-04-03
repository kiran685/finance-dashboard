import { PlusCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext.jsx';
import RoleSwitcher from './RoleSwitcher.jsx';

const Header = () => {
  const { role, setModalOpen, totals } = useAppContext();

  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h2 className="text-xl md:text-2xl font-bold">Finance Dashboard</h2>
        <p className="text-slate-500 dark:text-slate-400">Track your cashflow and make smarter decisions.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <RoleSwitcher />
        {role === 'Admin' && (
          <button
            className="inline-flex items-center gap-2 bg-indigo-600 text-white text-sm px-4 py-2 rounded-xl hover:bg-indigo-500 transition-common"
            onClick={() => setModalOpen(true)}
          >
            <PlusCircle className="h-4 w-4" />
            Add Transaction
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
