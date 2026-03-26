import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FiUserPlus, FiArrowRight } from 'react-icons/fi';
import { HiOutlineUserCircle } from 'react-icons/hi2';
import Container from '../components/Container';
import Section from '../components/Section';
import Button from '../components/Button';
import Input from '../components/Input';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import { authAPI, tokenManager } from '../lib/auth';
import { validateRegisterForm } from '../lib/validation';

/**
 * Register Page
 * New user registration with email, name, and password
 */
const Register = () => {
  const navigate = useNavigate();
  const fadeUp = {
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, ease: 'easeOut' },
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'citizen', // Default role
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    // Validate form
    const formErrors = validateRegisterForm(formData);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      toast.warning('Please complete all required fields correctly');
      return;
    }

    setLoading(true);

    // API call
    const result = await authAPI.register(formData);

    if (result.success) {
      tokenManager.setToken(result.data.token);
      toast.success('Account created successfully');
      navigate('/dashboard');
    } else {
      setServerError(result.error);
      toast.error(result.error || 'Registration failed');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black relative overflow-hidden">
      <motion.div
        className="pointer-events-none absolute -top-16 right-0 w-72 h-72 rounded-full bg-slate-800/20 blur-3xl"
        animate={{ x: [0, -16, 0], y: [0, 18, 0] }}
        transition={{ repeat: Infinity, duration: 11, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-20 left-0 w-80 h-80 rounded-full bg-slate-700/15 blur-3xl"
        animate={{ x: [0, 16, 0], y: [0, -18, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
      />

      <Header />

      {/* Register Section */}
      <Section className="pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 lg:pb-20 flex items-center">
        <Container size="sm">
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="max-w-md mx-auto bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-slate-950/50"
          >
            {/* Header */}
            <motion.div {...fadeUp} className="text-center mb-8 sm:mb-10">
              <motion.div
                whileHover={{ rotate: 5, scale: 1.04 }}
                className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl mb-4 mx-auto"
              >
                <FiUserPlus className="text-slate-200 text-2xl" />
              </motion.div>
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-2">
                Get Started
              </h1>
              <p className="text-slate-400 text-sm sm:text-base">
                Create your account to request birth certificates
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

              {/* Full Name */}
              <Input
                label="Full Name"
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                required
              />

              {/* Email */}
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

              {/* Password */}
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

              {/* Confirm Password */}
              <Input
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                required
              />

              {/* Role */}
              <div>
                <label className="block mb-2 text-slate-300 font-medium">I am registering as</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-800/50 text-slate-100 focus:border-slate-600 focus:ring-2 focus:ring-slate-600/50 focus:outline-none transition-all"
                >
                  <option value="citizen">Citizen</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="w-4 h-4 mt-1 rounded border-slate-600 text-slate-400 bg-slate-800 focus:ring-slate-500"
                />
                <label htmlFor="terms" className="text-sm text-slate-400">
                  I agree to the{' '}
                  <a href="#" className="text-slate-200 hover:text-slate-100 font-medium transition-colors">
                    Terms & Conditions
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-slate-200 hover:text-slate-100 font-medium transition-colors">
                    Privacy Policy
                  </a>
                </label>
              </div>

              {/* Submit Button */}
              <Button fullWidth size="lg" isLoading={loading}>
                <span className="inline-flex items-center gap-2">
                  <HiOutlineUserCircle />
                  {loading ? 'Creating Account...' : 'Create Account'}
                  {!loading && <FiArrowRight />}
                </span>
              </Button>
            </motion.form>

            {/* Divider */}
            <motion.div {...fadeUp} className="my-6 flex items-center gap-4">
              <div className="flex-1 border-t border-slate-700/50"></div>
              <span className="text-slate-500 text-sm">Already registered?</span>
              <div className="flex-1 border-t border-slate-700/50"></div>
            </motion.div>

            {/* Login Link */}
            <motion.div {...fadeUp} className="text-center">
              <p className="text-slate-400 text-sm">
                Have an account?{' '}
                <a
                  href="/login"
                  className="text-slate-200 hover:text-slate-100 font-semibold transition-colors"
                >
                  Sign in instead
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

export default Register;