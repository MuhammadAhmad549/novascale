// Design System & Theme Configuration
export const theme = {
  colors: {
    // Primary
    primary: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      400: '#38bdf8',
      500: '#0ea5e9',
      600: '#0284c7',
      700: '#0369a1',
    },
    // Secondary (Cyan)
    secondary: {
      400: '#22d3ee',
      500: '#06b6d4',
    },
    // Blues & Accents
    accent: '#ec4899',
    blue: {
      500: '#3b82f6',
      600: '#2563eb',
    },
    // Neutrals
    dark: {
      50: '#f9fafb',
      100: '#f3f4f6',
      700: '#374151',
      800: '#1f2937',
      900: '#111827',
    },
    light: {
      900: '#050816',
      800: '#0B0F1A',
    },
    gray: {
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
    },
    white: '#ffffff',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
  },
  borderRadius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '1rem',
    xl: '1.5rem',
    '2xl': '2rem',
    full: '9999px',
  },
  transitions: {
    fast: '150ms ease-in-out',
    base: '300ms ease-in-out',
    slow: '500ms ease-in-out',
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    cyan: '0 0 30px rgba(34, 211, 238, 0.3)',
    glow: '0 0 20px rgba(59, 130, 246, 0.5)',
  },
  animation: {
    fadeIn: 'fadeIn 0.6s ease-in-out',
    slideUp: 'slideUp 0.6s ease-out',
    slideInLeft: 'slideInLeft 0.6s ease-out',
    slideInRight: 'slideInRight 0.6s ease-out',
    scaleIn: 'scaleIn 0.5s ease-out',
  },
};

// Responsive breakpoints
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

// Common class combinations
export const buttonClasses = {
  base: 'inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2',
  primary: 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white hover:scale-105 hover:shadow-lg shadow-cyan-500/20',
  secondary: 'border border-gray-600 text-white hover:border-cyan-400 hover:text-cyan-400',
  ghost: 'text-gray-300 hover:text-cyan-400',
};

export const cardClasses = {
  base: 'rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300',
  hover: 'hover:border-cyan-400/50 hover:bg-white/10 hover:shadow-lg hover:shadow-cyan-500/10',
};

export const sectionClasses = {
  container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-10',
  padding: 'py-16 md:py-24 lg:py-32',
};
