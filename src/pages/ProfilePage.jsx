import { useAppContext } from '../context/AppContext.jsx';

const ProfilePage = () => {
  const { role } = useAppContext();

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Profile</h2>
      <div className="rounded-2xl p-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <h3 className="text-lg">Hello, {role === 'Admin' ? 'Administrator' : 'Viewer'}</h3>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Your role is currently set to <strong>{role}</strong>. Use Settings to change it.
        </p>
      </div>
    </div>
  );
};

export default ProfilePage;
