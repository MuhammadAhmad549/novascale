// SEO Configuration
export const seoConfig = {
  site: {
    title: 'NovaScale - Digital Agency',
    description: 'High-performance websites, AI systems, and marketing programs that help teams grow faster—without sacrificing quality or maintainability.',
    url: 'https://novascale.io',
    image: 'https://novascale.io/og-image.png',
    twitterHandle: '@NovaScaleDigital',
  },
  pages: {
    home: {
      title: 'NovaScale - Build Scalable Digital Products',
      description: 'We build high-performance websites, AI systems, and marketing programs for startups and established teams.',
      keywords: 'digital agency, web development, AI automation, marketing',
    },
    services: {
      title: 'Our Services - NovaScale Digital Agency',
      description: 'Web development, UI/UX design, social media marketing, graphic design, and AI automation.',
      keywords: 'web development, UI UX design, marketing, AI automation, graphic design',
    },
    about: {
      title: 'About NovaScale - Digital Agency',
      description: 'NovaScale is a software and growth studio for teams that need shipping speed without sacrificing reliability.',
      keywords: 'about novascale, digital studio, web development agency',
    },
    contact: {
      title: 'Get in Touch - NovaScale Digital Agency',
      description: 'Share your project, constraints, and timeline. We reply with a clear path forward.',
      keywords: 'contact novascale, inquiry, digital services',
    },
  },
};

// Structured Data (Schema.org)
export const schemaMarkup = {
  organization: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'NovaScale',
    url: 'https://novascale.io',
    logo: 'https://novascale.io/logo.png',
    description: seoConfig.site.description,
    email: 'contact@novascale.io',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'Worldwide',
    },
    sameAs: [
      'https://twitter.com/NovaScaleDigital',
      'https://linkedin.com/company/novascale',
    ],
  },
};

// Meta tags generator
export const generateMetaTags = (page = 'home') => {
  const pageConfig = seoConfig.pages[page] || seoConfig.pages.home;
  return {
    title: pageConfig.title,
    description: pageConfig.description,
    keywords: pageConfig.keywords,
    ogTitle: pageConfig.title,
    ogDescription: pageConfig.description,
    ogImage: seoConfig.site.image,
    twitterCard: 'summary_large_image',
    twitterTitle: pageConfig.title,
    twitterDescription: pageConfig.description,
    twitterImage: seoConfig.site.image,
    canonicalUrl: `${seoConfig.site.url}`,
  };
};
