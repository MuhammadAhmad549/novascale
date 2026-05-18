import { motion } from 'framer-motion';
import { Check, ArrowRight, Users, Rocket, Star, Zap } from 'lucide-react';
import { Button } from '../Components/UI';
import { slideUpVariants, staggerContainerVariants } from '../utils/animations';

// ─── Data ──────────────────────────────────────────────────────────────────────
const points = [
  'Modern web development (React, Next.js, APIs)',
  'UI/UX and cohesive branding systems',
  'Social media and lead-generation campaigns',
  'AI and workflow automation',
];

const reasons = [
  {
    title: 'Predictable delivery',
    body: 'Documented, maintainable code shipped on schedule — every time.',
  },
  {
    title: 'Metrics-first marketing',
    body: 'Every campaign is tied to pipeline and conversion, not vanity metrics.',
  },
  {
    title: 'Current stack choices',
    body: 'MERN, Next.js, AI tooling — matched precisely to your goals.',
  },
  {
    title: 'Ongoing support',
    body: 'A scaling mindset built in — not one-off handoffs that leave you stranded.',
  },
];

const stats = [
  { icon: Users,  value: '50+',  label: 'Brands served'    },
  { icon: Rocket, value: '120+', label: 'Projects shipped'  },
  { icon: Star,   value: '5.0',  label: 'Average rating'    },
  { icon: Zap,    value: '3×',   label: 'Avg. ROI increase' },
];

// ─── Animation Variants ────────────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const statVariants = {
  hidden:  { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: 'easeOut' } },
};

// ─── About ─────────────────────────────────────────────────────────────────────
const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#F7F6F2] px-6 py-24 md:px-20 md:py-32 scroll-mt-24"
    >
      {/* Dot-grid texture (matches Home) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle, #c8c5bb 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />

      {/* Bottom-left accent glow */}
      <motion.div
        className="pointer-events-none absolute -bottom-24 -left-24 h-100 w-100 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.10) 0%, transparent 70%)',
        }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ── Section Header ── */}
        <motion.div
          className="text-center max-w-3xl mx-auto"
          variants={slideUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Eyebrow badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full
            border border-cyan-400/30 bg-white/70 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-600">
              Who we are
            </span>
          </div>

          <h2
            id="about-heading"
            className="text-4xl font-black leading-tight tracking-tight text-[#111827] md:text-5xl text-balance"
          >
            About{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-500">
              NovaScale
            </span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#4B5563] md:text-lg">
            A software and growth studio for teams that need shipping speed without sacrificing
            reliability — product, creative, and automation in one engagement model.
          </p>
        </motion.div>

        {/* ── Stats Row ── */}
        <motion.div
          className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {stats.map(({ icon: Icon, value, label }) => (
            <motion.div
              key={label}
              variants={statVariants}
              className="group flex flex-col items-center gap-2 rounded-2xl border border-black/[0.07]
                bg-white px-4 py-6 text-center shadow-sm transition-shadow duration-300
                hover:shadow-[0_6px_28px_rgba(0,0,0,0.08)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl
                bg-linear-to-br from-cyan-500 to-blue-500 shadow-md"
                aria-hidden="true"
              >
                <Icon size={18} className="text-white" />
              </div>
              <span className="text-2xl font-black text-[#111827]">{value}</span>
              <span className="text-xs font-medium text-[#6B7280]">{label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Content Grid ── */}
        <motion.div
          className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 items-start"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* Left — copy + checklist */}
          <motion.div variants={cardVariants}>
            <h3 className="text-xl font-bold text-[#111827] md:text-2xl text-balance leading-snug">
              We don&apos;t only ship websites —{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-500 to-blue-500">
                we ship systems.
              </span>
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
              From engineering and design to AI-driven workflows and performance marketing, we align
              technology with revenue outcomes — not vanity deliverables.
            </p>

            <ul role="list" className="mt-7 space-y-3">
              {points.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#374151]">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center
                      rounded-full bg-cyan-50 border border-cyan-200"
                    aria-hidden="true"
                  >
                    <Check size={11} className="text-cyan-600 stroke-[2.5]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              aria-label="Start a project with NovaScale"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-600
                transition-colors hover:text-blue-600
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 rounded-sm"
            >
              Start a project
              <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* Right — reasons card */}
          <motion.div variants={cardVariants}>
            <div className="rounded-2xl border border-black/[0.07] bg-white p-7 shadow-sm">
              {/* Card header accent */}
              <div className="mb-6 flex items-center gap-3">
                <div className="h-8 w-1 rounded-full bg-linear-to-b from-cyan-500 to-blue-500" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#111827]">Why teams work with us</h3>
              </div>

              <ul role="list" className="space-y-5">
                {reasons.map(({ title, body }) => (
                  <li key={title} className="flex gap-4">
                    <span
                      className="mt-1 h-2 w-2 shrink-0 rounded-full bg-linear-to-br from-cyan-500 to-blue-500"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">{title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#6B7280]">{body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>

        {/* ── CTA ── */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="text-2xl font-black text-[#111827] md:text-3xl">Ready to scale?</h3>
          <p className="mt-2 text-sm text-[#6B7280]">
            Tell us about your roadmap — we&apos;ll respond with next steps.
          </p>
          <Button
            as="a"
            href="#contact"
            variant="primary"
            size="lg"
            className="mt-6 no-underline"
          >
            Contact us
          </Button>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
