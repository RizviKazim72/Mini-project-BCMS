import { motion } from 'framer-motion';
import { FiChevronRight } from 'react-icons/fi';
import BrandBlock from '../components/BrandBlock';
import Container from '../components/Container';
import { FOOTER_LINKS } from '../lib/constant';

/**
 * Footer - Clean, professional footer with essential links
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-gray-950 text-gray-300">
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl" />
      <Container>
        <div className="py-12 sm:py-16 lg:py-20">
          {/* Footer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-8 sm:gap-12 mb-12">
            {/* Brand Section */}
            <div>
              <motion.div whileHover={{ y: -2 }} className="flex items-center gap-3 mb-4">
                <BrandBlock compact subtitleClassName="text-sky-400" />
              </motion.div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Making birth certificate management simple, secure, and accessible for every citizen.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">Quick Links</h4>
              <ul className="space-y-3">
                {FOOTER_LINKS.quick.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      whileHover={{ x: 4 }}
                      href={link.href}
                      className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-sky-300 transition-colors duration-200"
                    >
                      <FiChevronRight className="text-xs" />
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & Support */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">Legal & Support</h4>
              <ul className="space-y-3">
                {FOOTER_LINKS.legal.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      whileHover={{ x: 4 }}
                      href={link.href}
                      className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-sky-300 transition-colors duration-200"
                    >
                      <FiChevronRight className="text-xs" />
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10"></div>

          {/* Bottom Section */}
          <div className="py-8 text-center text-sm text-gray-500">
            <p>
              &copy; {currentYear} Birth Certificate Management System. All rights reserved. | Made with{' '}
              <span className="text-rose-400">♥</span> for Every Citizen
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
