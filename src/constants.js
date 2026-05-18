// Constants for the application
export const APP_CONSTANTS = {
  SITE_NAME: 'NovaScale',
  SITE_URL: 'https://novascale.io',
  CONTACT_EMAIL: 'contact@novascale.io',
  WHATSAPP: '+92 XXX XXXXXXX',
  LOCATION: 'Remote · worldwide',

  // Social media
  SOCIAL_LINKS: {
    twitter: 'https://twitter.com/NovaScaleDigital',
    linkedin: 'https://linkedin.com/company/novascale',
    github: 'https://github.com/NovaScale',
  },

  // Service categories
  SERVICES: [
    'Web development',
    'UI / UX design',
    'Social media marketing',
    'Graphic design',
    'AI & automation',
  ],

  // Navigation sections
  NAV_SECTIONS: [
    { id: 'main-content', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ],

  // Form validation rules
  VALIDATION: {
    MIN_NAME_LENGTH: 2,
    MAX_NAME_LENGTH: 100,
    MIN_MESSAGE_LENGTH: 10,
    MAX_MESSAGE_LENGTH: 5000,
  },

  // Animation timing
  ANIMATION_DURATION: {
    fast: 0.15,
    base: 0.3,
    slow: 0.5,
  },

  // Breakpoints
  BREAKPOINTS: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
  },
};

// Error messages
export const ERROR_MESSAGES = {
  FORM_SUBMISSION_ERROR: 'Failed to send message. Please try again.',
  INVALID_EMAIL: 'Please enter a valid email address.',
  REQUIRED_FIELD: 'This field is required.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
};

// Success messages
export const SUCCESS_MESSAGES = {
  FORM_SUBMITTED: 'Message sent successfully! We typically respond within one business day.',
  FORM_CLEARED: 'Form cleared.',
};
