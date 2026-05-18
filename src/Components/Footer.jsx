import { ArrowUpRight, Mail, MapPin, MessageCircle, Sparkles } from 'lucide-react';

const serviceLinks = [
  'Web development',
  'AI systems',
  'Digital marketing',
  'Brand identity',
  'Cloud & infra',
];

const quickLinks = [
  { name: 'Home', href: '#main-content' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

const contactItems = [
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@novascale.io',
    href: 'mailto:contact@novascale.io',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+92 XXX XXXXXXX',
    href: '#contact',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Remote · worldwide',
    href: '#contact',
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#070A12] px-6 pt-16 text-white md:px-20">
      <h2 className="sr-only">Footer</h2>

      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(148,163,184,0.35) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -left-32 top-8 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-white/4 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
              <Sparkles size={14} aria-hidden="true" />
              Scale with clarity
            </div>
            <p className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-white md:text-5xl">
              Build the next version of your digital presence with a sharper system.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-cyan-500 to-blue-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070A12]"
            >
              Start a project
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href="mailto:contact@novascale.io"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/4 px-6 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070A12]"
            >
              Email us
            </a>
          </div>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.15fr_0.85fr_0.85fr_1.15fr]">
          <div>
            <a href="#main-content" className="inline-flex items-center text-xl font-black tracking-wide">
              NOVA
              <span className="bg-linear-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                SCALE
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              High-performance websites, AI systems, and growth programs for teams that need
              momentum without messy handoffs.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Core Web Vitals', 'AI automation', 'SEO-ready'].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-xs font-semibold text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <nav aria-label="Footer services">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-200">Services</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a href="#services" className="transition-colors duration-200 hover:text-cyan-200">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer navigation">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-200">Navigate</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="transition-colors duration-200 hover:text-cyan-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-200">Contact</h3>
            <ul className="mt-5 space-y-4">
              {contactItems.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group flex gap-3 rounded-xl border border-white/10 bg-white/3.5 p-3 transition-colors duration-200 hover:border-cyan-300/30 hover:bg-white/6"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-200">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                        {label}
                      </span>
                      <span className="mt-1 block text-sm font-medium text-slate-300 transition-colors duration-200 group-hover:text-white">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {year} NovaScale. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="#privacy" className="transition-colors duration-200 hover:text-slate-300">
              Privacy
            </a>
            <a href="#terms" className="transition-colors duration-200 hover:text-slate-300">
              Terms
            </a>
            <a href="#main-content" className="transition-colors duration-200 hover:text-slate-300">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
