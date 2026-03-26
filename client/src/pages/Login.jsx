import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FiLogIn, FiArrowRight } from 'react-icons/fi';
import Container from '../components/Container';
import Section from '../components/Section';
import Button from '../components/Button';
import Input from '../components/Input';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import { authAPI, tokenManager } from '../lib/auth';
import { validateLoginForm } from '../lib/validation';

/**
 * Login Page
 * User authentication with email and password
 */
const Login = () => {
  const navigate = useNavigate();
  const fadeUp = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, ease: 'easeOut' },
  };

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    // Validate form
    const formErrors = validateLoginForm(formData);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      toast.warning('Please fix highlighted fields');
      return;
    }

    setLoading(true);

    // API call
    const result = await authAPI.login(formData.email, formData.password);

    if (result.success) {
      // Store token and user data
      tokenManager.setToken(result.data.token);
      toast.success('Login successful');
      // Redirect to dashboard
      navigate('/dashboard');
    } else {
      setServerError(result.error);
      toast.error(result.error || 'Login failed');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black relative overflow-hidden">
      <motion.div
        className="pointer-events-none absolute -top-20 -left-20 w-64 h-64 rounded-full bg-slate-800/20 blur-3xl"
        animate={{ x: [0, 16, 0], y: [0, 24, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-slate-700/15 blur-3xl"
        animate={{ x: [0, -16, 0], y: [0, -24, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
      />

      <Header />

      {/* Login Section */}
      <Section className="pt-32 sm:pt-40 lg:pt-48 pb-12 sm:pb-16 lg:pb-20 flex items-center">
        <Container size="sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="max-w-md mx-auto bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-slate-950/50"
          >
            {/* Header */}
            <motion.div {...fadeUp} className="text-center mb-8 sm:mb-10">
              <motion.div
                whileHover={{ rotate: -5, scale: 1.04 }}
                className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl mb-4 mx-auto"
              >
                <FiLogIn className="text-slate-200 text-2xl" />
              </motion.div>
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-2">
                Welcome Back
              </h1>
              <p className="text-slate-400 text-sm sm:text-base">
                Sign in to access your certificates and applications
              </p>
            </motion.div>

            {/* Form */}
            <motion.form {...fadeUp} onSubmit={handleSubmit} className="space-y-5">
              {/* Server Error */}
              {serverError && (
                <div className="p-4 rounded-lg bg-red-500/20 border border-red-500/50">
                  <p className="text-red-300 text-sm font-medium">{serverError}</p>
                </div>
              )}

              {/* Email Input */}
              <Input
                label="Email Address"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                required
              />

              {/* Password Input */}
              <Input
                label="Password"
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                required
              />

              {/* Forgot Password Link */}
              <div className="text-right">
                <a href="#" className="text-sm text-slate-400 hover:text-slate-300 font-medium transition-colors">
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <Button fullWidth size="lg" isLoading={loading}>
                <span className="inline-flex items-center gap-2">
                  {loading ? 'Signing In...' : 'Sign In'}
                  {!loading && <FiArrowRight />}
                </span>
              </Button>
            </motion.form>

            {/* Divider */}
            <motion.div {...fadeUp} className="my-6 flex items-center gap-4">
              <div className="flex-1 border-t border-slate-700/50"></div>
              <span className="text-slate-500 text-sm">New user?</span>
              <div className="flex-1 border-t border-slate-700/50"></div>
            </motion.div>

            {/* Register Link */}
            <motion.div {...fadeUp} className="text-center">
              <p className="text-slate-400 text-sm">
                Don't have an account?{' '}
                <a
                  href="/register"
                  className="text-slate-200 hover:text-slate-100 font-semibold transition-colors"
                >
                  Create one
                </a>
              </p>
            </motion.div>
          </motion.div>
        </Container>
      </Section>

      <Footer />
    </div>
  );
};

export default Login;
