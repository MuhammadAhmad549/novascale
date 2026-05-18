import { memo, useId } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Cloud,
  Code2,
  MousePointerClick,
  Palette,
  TrendingUp,
} from 'lucide-react';

// ─── Theme Hook ────────────────────────────────────────────────────────────────
const useTheme = () => ({
  bg:          'var(--color-bg,        #F7F6F2)',
  surface:     'var(--color-surface,   #FFFFFF)',
  border:      'var(--color-border,    rgba(0,0,0,0.07))',
  textPrimary: 'var(--color-text-1,    #111827)',
  textMuted:   'var(--color-text-2,    #4B5563)',
  accent:      'var(--color-accent,    #0891B2)',
  accentLight: 'var(--color-accent-lt, #ECFEFF)',
});

const serviceIcons = {
  Brain,
  Cloud,
  Code2,
  MousePointerClick,
  Palette,
  TrendingUp,
};

const SERVICES = [
  {
    id: 'web-dev',
    iconName: 'Code2',
    gradient: 'from-cyan-500 to-blue-500',
    glowColor: 'rgba(6,182,212,0.15)',
    title: 'Web Development',
    description:
      'High-performance, SEO-ready websites built with modern frameworks. From landing pages to complex web apps.',
    features: ['Next.js / React', 'Core Web Vitals optimised', 'CMS integration'],
    href: '#contact',
  },
  {
    id: 'ai-systems',
    iconName: 'Brain',
    gradient: 'from-blue-500 to-indigo-500',
    glowColor: 'rgba(99,102,241,0.15)',
    title: 'AI Systems',
    description:
      'Custom LLM integrations, automation pipelines, and intelligent agents that save your team hours every week.',
    features: ['LLM fine-tuning', 'RAG pipelines', 'Workflow automation'],
    href: '#contact',
  },
  {
    id: 'digital-marketing',
    iconName: 'TrendingUp',
    gradient: 'from-indigo-500 to-cyan-400',
    glowColor: 'rgba(139,92,246,0.12)',
    title: 'Digital Marketing',
    description:
      'Data-driven strategies across SEO, paid media, and social that turn traffic into measurable revenue.',
    features: ['SEO & content', 'Paid media (Meta / Google)', 'Analytics dashboards'],
    href: '#contact',
  },
  {
    id: 'brand-identity',
    iconName: 'Palette',
    gradient: 'from-cyan-400 to-teal-500',
    glowColor: 'rgba(20,184,166,0.13)',
    title: 'Brand Identity',
    description:
      'Distinctive visual systems — logos, typography, and motion guidelines — that make your brand unforgettable.',
    features: ['Logo & mark design', 'Design system', 'Brand guidelines PDF'],
    href: '#contact',
  },
  {
    id: 'cloud-infra',
    iconName: 'Cloud',
    gradient: 'from-sky-500 to-cyan-500',
    glowColor: 'rgba(14,165,233,0.13)',
    title: 'Cloud & Infra',
    description:
      'Scalable, secure cloud architecture on AWS / GCP / Vercel — deployed with CI/CD from day one.',
    features: ['Containerisation', 'CI/CD pipelines', 'Cost optimisation'],
    href: '#contact',
  },
  {
    id: 'conversion-rate',
    iconName: 'MousePointerClick',
    gradient: 'from-blue-400 to-cyan-500',
    glowColor: 'rgba(96,165,250,0.13)',
    title: 'CRO & Analytics',
    description:
      'A/B testing frameworks, heatmaps, and funnel audits that compound your existing traffic into more revenue.',
    features: ['A/B & multivariate tests', 'Heatmap analysis', 'Funnel audits'],
    href: '#contact',
  },
];

// ─── Animations ────────────────────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

// ─── Service Card ──────────────────────────────────────────────────────────────
const ServiceCard = memo(({ service }) => {
  const { border, textPrimary, textMuted, accent, accentLight } = useTheme();

  const headingId = useId();
  const Icon = serviceIcons[service.iconName] ?? Code2;

  return (
    <motion.article
      variants={cardVariants}
      aria-labelledby={headingId}
      className="
        group relative flex flex-col rounded-2xl border
        bg-white/80 backdrop-blur-sm p-6
        transition-all duration-300 outline-none
        hover:-translate-y-1
        hover:shadow-[0_10px_50px_rgba(0,0,0,0.08)]
        focus-within:ring-2 focus-within:ring-cyan-500
        focus-within:ring-offset-2
      "
      style={{ borderColor: border }}
    >
      {/* Hover Glow */}
      <div
        className="
          pointer-events-none absolute inset-0 rounded-2xl
          opacity-0 transition-opacity duration-500
          group-hover:opacity-100
        "
        style={{
          background: `radial-gradient(circle at 30% 30%, ${service.glowColor}, transparent 65%)`,
        }}
        aria-hidden="true"
      />

      {/* Icon */}
      <div
        className={`
          relative mb-5 inline-flex h-12 w-12 items-center justify-center
          rounded-xl bg-gradient-to-br ${service.gradient}
          shadow-lg
        `}
        aria-hidden="true"
      >
        <Icon size={22} className="text-white" />
      </div>

      {/* Title */}
      <h3
        id={headingId}
        className="mb-2 text-base font-bold tracking-tight"
        style={{ color: textPrimary }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p
        className="mb-5 text-sm leading-relaxed"
        style={{ color: textMuted }}
      >
        {service.description}
      </p>

      {/* Features */}
      <ul role="list" className="mb-6 flex flex-wrap gap-2">
        {service.features.map((feat) => (
          <li
            key={feat}
            className="rounded-full px-3 py-1 text-xs font-medium"
            style={{
              background: accentLight,
              color: accent,
            }}
          >
            {feat}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href={service.href}
        aria-label={`Get started with ${service.title}`}
        className="
          mt-auto inline-flex items-center gap-1.5
          text-sm font-semibold transition-colors duration-200
          rounded-sm
          focus-visible:outline-none
          focus-visible:ring-2 focus-visible:ring-cyan-500
          focus-visible:ring-offset-2
        "
        style={{ color: accent }}
      >
        Get started

        <ArrowRight
          size={15}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </a>
    </motion.article>
  );
});

ServiceCard.displayName = 'ServiceCard';

// ─── Services Section ──────────────────────────────────────────────────────────
const Services = () => {
  const { bg, textPrimary, textMuted } = useTheme();

  const sectionHeadingId = 'services-heading';

  return (
    <section
      id="services"
      aria-labelledby={sectionHeadingId}
      className="
        relative isolate overflow-hidden
        scroll-mt-24 px-6 py-24
        md:px-20 md:py-32
      "
      style={{ background: bg }}
    >
      {/* ───────────────── Animated Background ───────────────── */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        {/* Animated Grid */}
        <motion.div
          className="absolute inset-0 opacity-[0.18]"
          animate={{
            backgroundPosition: ['0px 0px', '40px 40px'],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(8,145,178,0.35) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Cyan Orb */}
        <motion.div
          className="
            absolute top-[-120px] right-[-120px]
            h-[420px] w-[420px]
            rounded-full blur-3xl
          "
          style={{
            background:
              'radial-gradient(circle, rgba(6,182,212,0.18) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.9, 0.5],
            x: [0, -20, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Blue Orb */}
        <motion.div
          className="
            absolute bottom-[-100px] left-[-80px]
            h-[350px] w-[350px]
            rounded-full blur-3xl
          "
          style={{
            background:
              'radial-gradient(circle, rgba(59,130,246,0.14) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.4, 0.8, 0.4],
            x: [0, 30, 0],
            y: [0, -25, 0],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Vertical Beam */}
        <motion.div
          className="absolute top-0 left-1/2 h-full w-[2px]"
          style={{
            background:
              'linear-gradient(to bottom, transparent, rgba(6,182,212,0.4), transparent)',
            filter: 'blur(1px)',
          }}
          animate={{
            opacity: [0.2, 0.7, 0.2],
            scaleY: [1, 1.2, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Noise Texture */}
        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage:
              "url('https://www.transparenttextures.com/patterns/asfalt-dark.png')",
          }}
        />
      </div>

      {/* ───────────────── Content ───────────────── */}

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          className="mb-16 max-w-2xl"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Eyebrow */}
          <div
            className="
              mb-4 inline-flex items-center gap-2 rounded-full
              border border-cyan-400/30
              bg-white/70 px-4 py-1.5
              backdrop-blur-sm
            "
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse"
              aria-hidden="true"
            />

            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-600">
              What we do
            </span>
          </div>

          <h2
            id={sectionHeadingId}
            className="
              text-4xl font-black leading-tight tracking-tight
              md:text-5xl
            "
            style={{ color: textPrimary }}
          >
            Services built for{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
              ambitious
            </span>{' '}
            brands
          </h2>

          <p
            className="mt-4 text-base leading-relaxed md:text-lg"
            style={{ color: textMuted }}
          >
            Every engagement is scoped, priced, and delivered with clarity —
            no retainers, no surprises.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.ul
          role="list"
          className="grid gap-5"
          style={{
            gridTemplateColumns:
              'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
          }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {SERVICES.map((service) => (
            <li key={service.id}>
              <ServiceCard service={service} />
            </li>
          ))}
        </motion.ul>

        {/* CTA */}
        <motion.div
          className="mt-16 flex flex-col items-center gap-3 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-sm font-medium" style={{ color: textMuted }}>
            Not sure which service fits? Let&apos;s talk it through.
          </p>

          <a
            href="#contact"
            aria-label="Book a free discovery call"
            className="
              inline-flex items-center gap-2 rounded-full
              bg-gradient-to-r from-cyan-500 to-blue-500
              px-6 py-3 text-sm font-semibold text-white
              shadow-lg shadow-cyan-500/20
              transition-all duration-300
              hover:scale-105 hover:shadow-cyan-500/40
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-cyan-500
              focus-visible:ring-offset-2
            "
          >
            Book a free call

            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;