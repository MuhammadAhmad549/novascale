import { motion } from 'framer-motion'
import { Button } from '../Components/UI'
import {
  slideUpVariants,
  staggerContainerVariants,
} from '../utils/animations'

const Home = () => {
  return (
    <section
      id="main-content"
      className="relative min-h-screen flex items-center justify-center overflow-hidden
       bg-[#F7F6F2] px-6 md:px-20 text-[#0a0a0a] scroll-mt-24"
      aria-labelledby="hero-heading"
    >
      {/* Subtle dot-grid background */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `radial-gradient(circle, #c8c5bb 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />

      {/* Top-left warm glow */}
      <motion.div
        className="absolute -top-25 -left-25 w-125 h-125 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
        }}
        animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Bottom-right cool glow */}
      <motion.div
        className="absolute -bottom-30 -right-20 w-120 h-120 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.10) 0%, transparent 70%)',
        }}
        animate={{ x: [0, -40, 0], y: [0, -25, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating accent shapes */}
      <motion.div
        className="absolute top-[18%] left-[12%] w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.6)]"
        animate={{ y: [0, -28, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-[65%] left-[78%] w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]"
        animate={{ y: [0, 22, 0], opacity: [0.3, 0.9, 0.3] }}
        transition={{ duration: 6.5, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-[38%] right-[16%] w-4 h-4 rounded-full bg-indigo-300 shadow-[0_0_14px_rgba(165,180,252,0.5)]"
        animate={{ y: [0, -18, 0], x: [0, 10, 0], opacity: [0.25, 0.7, 0.25] }}
        transition={{ duration: 7.5, repeat: Infinity }}
      />

      {/* Subtle diagonal stripe overlay for texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            #000 0px,
            #000 1px,
            transparent 1px,
            transparent 12px
          )`,
        }}
      />

      {/* Center radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(247,246,242,0.6)_100%)]" />

      {/* ── Main Content ── */}
      <motion.div
        className="relative z-10 text-center max-w-4xl"
        variants={staggerContainerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div
          variants={slideUpVariants}
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full
            border border-cyan-400/30 bg-white/70 backdrop-blur-md shadow-sm mb-7"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
          <p className="text-cyan-600 text-xs md:text-sm tracking-[0.22em] uppercase font-semibold">
            NovaScale Digital Agency
          </p>
        </motion.div>

        {/* Heading */}
        <motion.h1
          id="hero-heading"
          variants={slideUpVariants}
          className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tight text-[#111827]"
        >
          We build{' '}
          <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-500 via-blue-500 to-cyan-400">
              scalable
            </span>
            {/* Underline accent */}
            <motion.span
              className="absolute -bottom-1 left-0 h-0.75 w-full rounded-full bg-linear-to-r from-cyan-400 to-blue-500"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.6, ease: 'easeOut' }}
            />
          </span>
          <br />
          digital experiences
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={slideUpVariants}
          className="text-[#4B5563] mt-8 text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
        >
          High-performance websites, AI systems, and modern marketing
          strategies engineered to help ambitious brands grow faster.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={slideUpVariants}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            as="a"
            href="#contact"
            variant="primary"
            size="lg"
            className="no-underline"
          >
            Get Started
          </Button>

          <Button
            as="a"
            href="#services"
            variant="secondary"
            size="lg"
            className="no-underline"
          >
            Explore Services
          </Button>
        </motion.div>

        {/* Social proof strip */}
        <motion.div
          variants={slideUpVariants}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6
            text-[#6B7280] text-sm"
        >
          <div className="flex -space-x-2">
            {[
              'bg-cyan-400',
              'bg-blue-400',
              'bg-indigo-400',
              'bg-sky-400',
            ].map((color, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full border-2 border-[#F7F6F2] ${color} flex items-center justify-center text-white text-xs font-bold`}
              >
                {String.fromCharCode(65 + i)}
              </div>
            ))}
          </div>
          <span className="font-medium text-[#374151]">
            Trusted by{' '}
            <span className="text-cyan-600 font-semibold">50+ brands</span>{' '}
            worldwide
          </span>
          <span className="hidden sm:block text-[#D1D5DB]">|</span>
          <span className="flex items-center gap-1">
            {'★★★★★'.split('').map((s, i) => (
              <span key={i} className="text-amber-400 text-base">
                {s}
              </span>
            ))}
            <span className="ml-1 font-medium text-[#374151]">5.0 rating</span>
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Home