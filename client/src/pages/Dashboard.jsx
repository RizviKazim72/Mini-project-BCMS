import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FiClipboard, FiFilePlus, FiCheckCircle, FiAward, FiUser } from 'react-icons/fi';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import Container from '../components/Container';
import Section from '../components/Section';
import Button from '../components/Button';
import { authAPI, tokenManager } from '../lib/auth';

const Dashboard = () => {
  const navigate = useNavigate();
  const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.5, ease: 'easeOut' },
  };

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user on mount
  useEffect(() => {
    const loadUser = async () => {
      const result = await authAPI.getCurrentUser();
      if (result.success) {
        setUser(result.data.user);
      } else {
        tokenManager.removeToken();
        navigate('/login');
      }
      setLoading(false);
    };
    loadUser();
  }, [navigate]);

  const handleLogout = () => {
    tokenManager.removeToken();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-600/30 border-t-emerald-500 mx-auto mb-4"></div>
          <p className="text-slate-300">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Redirect admin to admin dashboard
  if (user?.role === 'admin') {
    navigate('/admin');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      <Header />

      <Section className="pt-24 sm:pt-32 lg:pt-40 pb-12 sm:pb-16 lg:pb-20">
        <Container>
          {/* Header with logout */}
          <motion.div {...fadeUp} className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">
                Welcome, <span className="text-emerald-400">{user?.name}</span>
              </h1>
              <p className="text-slate-400 text-lg">Manage your profile and applications</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="hidden sm:inline-flex"
            >
              Logout
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <motion.div {...fadeUp} className="lg:col-span-1">
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-slate-800 rounded-2xl p-8 shadow-xl border border-slate-700 sticky top-24"
              >
                <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 mx-auto mb-6">
                  <FiUser className="text-4xl text-white" />
                </div>
                <h2 className="text-2xl font-bold text-center text-white mb-1">
                  {user?.name}
                </h2>
                <p className="text-center text-slate-400 text-sm mb-6">{user?.email}</p>
                <div className="space-y-3">
                  <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">
                      Account Role
                    </p>
                    <p className="text-lg font-bold text-white capitalize">{user?.role}</p>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">
                      Member Since
                    </p>
                    <p className="text-lg font-bold text-white">
                      {new Date(user?.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Stats Cards */}
            <motion.div {...fadeUp} className="lg:col-span-2">
              <div className="grid grid-cols-2 gap-4">
                <motion.div whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white hover:shadow-xl transition-shadow cursor-pointer border border-blue-500/30"
                  onClick={() => navigate('/track')}>
                  <div className="text-3xl font-bold mb-1"><FiClipboard /></div>
                  <div className="text-blue-100 text-sm font-medium">Track Application</div>
                </motion.div>
                <motion.div whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl p-6 text-white hover:shadow-xl transition-shadow cursor-pointer border border-emerald-500/30"
                  onClick={() => navigate('/apply')}>
                  <div className="text-3xl font-bold mb-1"><FiFilePlus /></div>
                  <div className="text-emerald-100 text-sm font-medium">New Application</div>
                </motion.div>
                <motion.div whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 text-white hover:shadow-xl transition-shadow cursor-pointer border border-purple-500/30"
                  onClick={() => navigate('/certificates')}>
                  <div className="text-3xl font-bold mb-1"><FiAward /></div>
                  <div className="text-purple-100 text-sm font-medium">My Certificates</div>
                </motion.div>
                <motion.div whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl p-6 text-white hover:shadow-xl transition-shadow cursor-pointer border border-orange-500/30"
                  onClick={() => navigate('/verify')}>
                  <div className="text-3xl font-bold mb-1"><FiCheckCircle /></div>
                  <div className="text-orange-100 text-sm font-medium">Verify Certificate</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      <Footer />
    </div>
  );
};

export default Dashboard;
