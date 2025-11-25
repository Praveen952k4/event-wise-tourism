import { useStore } from '../store/useStore';
import { Shield, User as UserIcon } from 'lucide-react';

export default function RoleSwitcher() {
  const user = useStore((state) => state.user);
  const setUser = useStore((state) => state.setUser);

  if (!user) return null;

  const toggleRole = () => {
    setUser({
      ...user,
      role: user.role === 'admin' ? 'user' : 'admin',
    });
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={toggleRole}
        className={`flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg transition-all hover:scale-105 ${
          user.role === 'admin'
            ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
            : 'bg-white text-gray-800 border-2 border-gray-200'
        }`}
        title={user.role === 'admin' ? 'Switch to User Mode' : 'Switch to Admin Mode'}
      >
        {user.role === 'admin' ? (
          <>
            <Shield className="w-5 h-5" />
            <span className="font-medium">Admin Mode</span>
          </>
        ) : (
          <>
            <UserIcon className="w-5 h-5" />
            <span className="font-medium">User Mode</span>
          </>
        )}
      </button>
    </div>
  );
}
