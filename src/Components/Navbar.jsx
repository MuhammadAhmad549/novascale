'use client'

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from './UI';

const navLinks = [
  { name: 'Home', href: '#main-content' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('#main-content');
  const activeLinkRef = useRef('#main-content');
  const isScrolledRef = useRef(false);
  const tickingRef = useRef(false);
  const closeMenu = () => setIsOpen(false);

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const updateNavState = () => {
      const nextIsScrolled = window.scrollY > 20;

      if (nextIsScrolled !== isScrolledRef.current) {
        isScrolledRef.current = nextIsScrolled;
        setIsScrolled(nextIsScrolled);
      }

      const sections = navLinks.map((l) => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          const nextActiveLink = navLinks[i].href;
          if (nextActiveLink !== activeLinkRef.current) {
            activeLinkRef.current = nextActiveLink;
            setActiveLink(nextActiveLink);
          }
          break;
        }
      }

      tickingRef.current = false;
    };

    const handleScroll = () => {
      if (!tickingRef.current) {
        window.requestAnimationFrame(updateNavState);
        tickingRef.current = true;
      }
    };

    updateNavState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkVariants = {
    hidden: { opacity: 0, y: -8 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.1 + i * 0.08, duration: 0.4, ease: 'easeOut' },
    }),
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, y: -8, height: 0 },
    visible: {
      opacity: 1,
      y: 0,
      height: 'auto',
      transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
    },
    exit: {
      opacity: 0,
      y: -8,
      height: 0,
      transition: { duration: 0.25, ease: 'easeIn' },
    },
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? 'bg-[#F7F6F2]/90 backdrop-blur-2xl border-b border-black/[0.07] shadow-[0_2px_20px_rgba(0,0,0,0.06)]'
          : 'bg-transparent'
      }`}
    >
      {/* Scroll Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-linear-to-r from-cyan-500 to-blue-500 origin-left z-10"
        style={{ width: progressWidth }}
      />

      {/* Skip Link */}
      <a
        href="#main-content"
        className="fixed left-4 top-0 z-60 -translate-y-24 rounded-lg bg-cyan-500 px-4 py-2
          text-sm font-semibold text-white shadow-lg outline-none transition-transform duration-200 focus:translate-y-20"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">

        {/* ── Logo ── */}
        <motion.a
          href="#main-content"
          className="group flex items-center gap-3 shrink-0"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <div className="relative">
            {/* Glow ring */}
            <motion.div
              className="absolute inset-0 rounded-2xl bg-cyan-400/20 blur-lg"
              animate={{ opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* <div
              className="relative flex h-12 w-12 items-center justify-center overflow-hidden
                rounded-2xl border border-black/10 bg-white shadow-md
                sm:h-14 sm:w-14 transition-shadow duration-300 group-hover:shadow-cyan-200/60 group-hover:shadow-lg"
            >
              <img
                src="/logo.png"
                alt="NovaScale Logo"
                className="h-full w-full object-contain p-2"
              />
            </div> */}
          </div>

          <div className="flex flex-col leading-none">
            <span className="text-lg font-black tracking-wide text-[#111827] sm:text-xl">
              NOVA
              <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-500 to-blue-500">
                SCALE
              </span>
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.28em] text-[#6B7280] sm:block">
              Digital Agency
            </span>
          </div>
        </motion.a>

        {/* ── Desktop Nav ── */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link, i) => {
            const isActive = activeLink === link.href;
            return (
              <motion.a
                key={link.name}
                href={link.href}
                custom={i}
                variants={navLinkVariants}
                initial="hidden"
                animate="visible"
                onClick={() => {
                  activeLinkRef.current = link.href;
                  setActiveLink(link.href);
                }}
                className={`relative text-sm font-semibold transition-colors duration-300 pb-0.5 ${
                  isActive ? 'text-cyan-600' : 'text-[#374151] hover:text-cyan-600'
                }`}
              >
                {link.name}

                {/* Animated underline */}
                <motion.span
                  className="absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-linear-to-r from-cyan-500 to-blue-500"
                  initial={{ width: 0 }}
                  animate={{ width: isActive ? '100%' : 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                />
              </motion.a>
            );
          })}

          <motion.div
            custom={navLinks.length}
            variants={navLinkVariants}
            initial="hidden"
            animate="visible"
          >
            <Button
              as="a"
              href="#contact"
              variant="primary"
              size="md"
              className="no-underline"
            >
              Get Started
            </Button>
          </motion.div>
        </nav>

        {/* ── Mobile Toggle ── */}
        <motion.button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-xl
            border border-black/10 bg-white text-[#374151] shadow-sm
            transition-colors hover:bg-[#F0EFE9] lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.93 }}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={20} aria-hidden />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={20} aria-hidden />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden border-t border-black/[0.07] bg-[#F7F6F2]/95 backdrop-blur-2xl lg:hidden"
          >
            <nav
              id="mobile-menu"
              className="mx-4 my-4 flex flex-col gap-1 rounded-2xl
                border border-black/[0.07] bg-white/80 shadow-sm p-3"
              aria-label="Mobile"
            >
              {navLinks.map((link, i) => {
                const isActive = activeLink === link.href;
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => {
                      activeLinkRef.current = link.href;
                      setActiveLink(link.href);
                      closeMenu();
                    }}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3, ease: 'easeOut' }}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold
                      transition-all duration-200 ${
                        isActive
                          ? 'bg-cyan-50 text-cyan-600'
                          : 'text-[#374151] hover:bg-[#F0EFE9] hover:text-cyan-600'
                      }`}
                  >
                    {/* Active dot */}
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                        isActive ? 'bg-cyan-500' : 'bg-transparent'
                      }`}
                    />
                    {link.name}
                  </motion.a>
                );
              })}

              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05, duration: 0.3 }}
                className="mt-2 px-1"
              >
                <Button
                  as="a"
                  href="#contact"
                  onClick={closeMenu}
                  variant="primary"
                  size="lg"
                  className="w-full justify-center no-underline"
                >
                  Get Started
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
