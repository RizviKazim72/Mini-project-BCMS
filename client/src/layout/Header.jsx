import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiKey } from 'react-icons/fi';
import Button from '../components/Button';
import BrandBlock from '../components/BrandBlock';
import Container from '../components/Container';
import { authAPI } from '../lib/auth';

/**
 * Header - Navigation bar with logo and menu
 */
const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const navItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Apply', path: '/apply' },
    { label: 'Track', path: '/track' },
    { label: 'Certificates', path: '/certificates' },
    { label: 'Verify', path: '/verify' },
  ];

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      const loadUser = async () => {
        const result = await authAPI.getCurrentUser();
        if (result.success) {
          setUser(result.data.user);
        }
      };
      loadUser();
    }
  }, []);

  const handleLogout = async () => {
    await authAPI.logout();
    setIsLoggedIn(false);
    setUser(null);
    toast.info('Logged out');
    navigate('/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/10">
      <Container>
        <nav className="flex items-center justify-between py-4 sm:py-5">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <BrandBlock subtitleClassName="text-sky-300" />
          </div>

          {/* Menu - Desktop */}
          {isLoggedIn && (
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`text-sm font-medium transition-colors relative pb-2 ${
                    isActive(item.path)
                      ? 'text-sky-400 border-b-2 border-sky-400'
                      : 'text-slate-300 hover:text-sky-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              {user?.role === 'admin' && (
                <button
                  onClick={() => navigate('/admin')}
                  className={`text-sm font-bold transition-colors relative pb-2 flex items-center gap-2 ${
                    isActive('/admin')
                      ? 'text-red-400 border-b-2 border-red-400'
                      : 'text-red-600 hover:text-red-500'
                  }`}
                >
                  <FiKey className="text-base" /> Admin
                </button>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            {isLoggedIn ? (
              <>
                <span className="hidden sm:inline text-sm text-slate-300">
                  {user?.name}
                </span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                  Sign In
                </Button>
                <Button size="sm" onClick={() => navigate('/register')}>
                  Get Started
                </Button>
              </>
            )}
          </div>
        </nav>
      </Container>
    </header>
  );
};

export default Header;
