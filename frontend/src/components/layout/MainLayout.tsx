import { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import axiosClient from '../../shared/api/axiosClient';

interface UserInfo {
  email: string;
  fullName?: string;
}

export default function MainLayout() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [apiConnected, setApiConnected] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    
    // Check API connection
    axiosClient.get('/health')
      .then((res: any) => {
        if (res && res.status === 'UP') setApiConnected(true);
      })
      .catch(() => setApiConnected(false));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-darkBg text-gray-100">
      <header className="border-b border-white/10 backdrop-blur-md bg-black/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full pulse-primary"></span>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
              HealthTracker
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${apiConnected ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-rose-500'}`}></span>
              <span className="text-xs text-gray-400">
                {apiConnected ? 'API Connected' : 'Offline Mode'}
              </span>
            </div>

            {user && (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-300">Chào, {user.fullName || user.email}</span>
                <button
                  onClick={handleLogout}
                  className="text-xs font-semibold bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                >
                  Đăng Xuất
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
