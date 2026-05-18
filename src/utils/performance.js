// Performance Optimization Utilities

// Lazy load images
export const lazyLoadImages = () => {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add('loaded');
          imageObserver.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach((img) => {
      imageObserver.observe(img);
    });
  }
};

// Prefetch links on hover
export const prefetchLinks = () => {
  document.querySelectorAll('a[href^="/"]').forEach((link) => {
    link.addEventListener('mouseenter', () => {
      const href = link.getAttribute('href');
      const link_element = document.createElement('link');
      link_element.rel = 'prefetch';
      link_element.href = href;
      document.head.appendChild(link_element);
    });
  });
};

// Debounce function for scroll/resize events
export const debounceListener = (callback, wait = 300) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => callback(...args), wait);
  };
};

// Throttle function for frequent events
export const throttle = (func, limit) => {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Web Vitals tracking
export const trackWebVitals = () => {
  if (!('PerformanceObserver' in window) || !import.meta.env.DEV) return;

  const observe = (type, callback) => {
    try {
      new PerformanceObserver((list) => {
        list.getEntries().forEach(callback);
      }).observe({ type, buffered: true });
    } catch {
      // Some browsers do not support every entry type.
    }
  };

  window.requestIdleCallback?.(() => {
    observe('largest-contentful-paint', (entry) => {
      console.info('LCP:', entry.renderTime || entry.loadTime);
    });

    observe('first-input', (entry) => {
      console.info('FID:', entry.processingStart - entry.startTime);
    });

    let clsValue = 0;
    observe('layout-shift', (entry) => {
      if (!entry.hadRecentInput) {
        clsValue += entry.value;
        console.info('CLS:', clsValue);
      }
    });
  });
};

// Cache control
export const setCacheHeaders = () => {
  // This would be done on the server, but documented here
  // Cache-Control: max-age=31536000, immutable (for hashed assets)
  // Cache-Control: max-age=3600 (for HTML)
};
