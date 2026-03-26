import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiFileText,
  FiCheckCircle,
  FiLock,
  FiSmartphone,
  FiTarget,
  FiRefreshCw,
  FiUser,
} from 'react-icons/fi';
import { HiOutlineUserCircle } from 'react-icons/hi2';
import { MdOutlineBusinessCenter } from 'react-icons/md';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import Container from '../components/Container';
import Button from '../components/Button';
import Section from '../components/Section';
import Card from '../components/Card';
import { FEATURES, TESTIMONIALS } from '../lib/constant';

/**
 * Home / Landing Page
 * Complete public landing page showcasing the platform
 */
const Home = () => {
  const navigate = useNavigate();

  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.6, ease: 'easeOut' },
  };

  const stagger = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const featureIcons = {
    1: FiFileText,
    2: FiCheckCircle,
    3: FiLock,
    4: FiSmartphone,
    5: FiTarget,
    6: FiRefreshCw,
  };

  const testimonialIcons = {
    1: FiUser,
    2: HiOutlineUserCircle,
    3: MdOutlineBusinessCenter,
  };

  return (
    <div className="min-h-screen ds-page relative overflow-hidden">
      <motion.div
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-slate-800/30 blur-3xl"
        animate={{ x: [0, 20, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute top-52 -right-24 w-80 h-80 rounded-full bg-slate-700/20 blur-3xl"
        animate={{ x: [0, -20, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <Section className="pt-32 sm:pt-40 lg:pt-48 pb-12 sm:pb-16 lg:pb-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full neon-chip mb-6 sm:mb-8"
          >
            <motion.span
              className="relative inline-flex items-center justify-center w-2.5 h-2.5 rounded-full bg-emerald-500"
              animate={{ scale: [1, 1.35, 1], opacity: [1, 0.75, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="absolute inset-0 rounded-full bg-emerald-400/40 animate-ping"></span>
            </motion.span>
            <span className="text-sm font-medium text-slate-200">
              Now faster and more secure than ever
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Birth Certificate Management{' '}
            <span className="neon-accent-text">
              Made Simple
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-10 leading-relaxed max-w-3xl mx-auto"
          >
            Get your birth certificate in minutes, not months. Our secure, intuitive platform
            simplifies the entire process with real-time tracking and 24/7 support.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                fullWidth
                className="sm:w-auto"
                onClick={() => navigate('/register')}
              >
                Start Your Application
              </Button>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Button
                variant="outline"
                size="lg"
                fullWidth
                className="sm:w-auto"
                onClick={() => navigate('/verify')}
              >
                Verify Certificate
              </Button>
            </motion.div>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-6"
          >
            <motion.div variants={fadeUp} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">10K+</p>
              <p className="text-sm text-gray-600 mt-1">Certificates Issued</p>
            </motion.div>
            <motion.div variants={fadeUp} className="text-center border-l border-r border-gray-200">
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">24hrs</p>
              <p className="text-sm text-gray-600 mt-1">Average Delivery</p>
            </motion.div>
            <motion.div variants={fadeUp} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">99.9%</p>
              <p className="text-sm text-gray-600 mt-1">Uptime Guarantee</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </Section>

      {/* Features Section */}
      <Section id="features" className="bg-transparent">
        <Container>
          <motion.div {...fadeUp} className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Everything you need for a seamless birth certificate experience
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {FEATURES.map((feature) => (
              <motion.div key={feature.id} variants={fadeUp}>
                <Card>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-sky-500/15 text-sky-300 mb-4 neon-outline">
                  {(() => {
                    const Icon = featureIcons[feature.id] || FiFileText;
                    return <Icon className="text-2xl" />;
                  })()}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* How It Works Section */}
      <Section id="about">
        <Container>
          <motion.div {...fadeUp} className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Simple steps to get your birth certificate
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8"
          >
            {[
              { num: '1', title: 'Create Account', desc: 'Sign up with your email' },
              { num: '2', title: 'Fill Details', desc: 'Enter your birth details' },
              { num: '3', title: 'Upload Docs', desc: 'Verify with documents' },
              { num: '4', title: 'Get Certificate', desc: 'Download your certificate' },
            ].map((step, idx) => (
              <motion.div key={idx} variants={fadeUp} className="relative" whileHover={{ y: -4 }}>
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-linear-to-br from-sky-600 to-sky-700 text-white font-bold text-xl mb-4 mx-auto">
                  {step.num}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-center text-sm">{step.desc}</p>

                {/* Connector Line */}
                {idx < 3 && (
                  <div className="hidden md:block absolute left-full top-7 w-8 h-0.5 bg-linear-to-r from-sky-600 to-transparent"></div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Testimonials Section */}
      <Section id="contact" className="bg-transparent">
        <Container>
          <motion.div {...fadeUp} className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              What Users Say
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Join thousands of satisfied customers
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
          >
            {TESTIMONIALS.map((testimonial) => (
              <motion.div key={testimonial.id} variants={fadeUp}>
                <Card>
                <div className="flex items-center gap-4 mb-4">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-emerald-500/15 text-emerald-300 neon-outline">
                    {(() => {
                      const Icon = testimonialIcons[testimonial.id] || FiUser;
                      return <Icon className="text-2xl" />;
                    })()}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className="bg-linear-to-br from-sky-600 to-sky-700">
        <Container>
          <motion.div {...fadeUp} className="text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-sky-100 mb-8 max-w-2xl mx-auto">
              Join thousands of users who have already simplified their certificate process
            </p>
            <div className="flex justify-center">
              <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
                <Button size="lg" variant="secondary" onClick={() => navigate('/register')}>
                Apply Now
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;