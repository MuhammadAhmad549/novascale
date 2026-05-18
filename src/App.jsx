import { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import FloatingWhatsApp from './Components/FloatingWhatsApp';
import Home from './Pages/Home';
import { schemaMarkup, generateMetaTags } from './config/seo';
import { trackWebVitals } from './utils/performance';

const Services = lazy(() => import('./Pages/Services'));
const About = lazy(() => import('./Pages/About'));
const Contact = lazy(() => import('./Pages/Contact'));
const PrivacyPolicy = lazy(() => import('./Pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./Pages/TermsOfService'));

function App() {
  const [page, setPage] = useState('home');
  const [pendingSection, setPendingSection] = useState(null);

  useEffect(() => {
    // Track web vitals for performance monitoring
    trackWebVitals();

    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home';
      const nextPage = hash === 'privacy' || hash === 'terms' ? hash : 'home';

      setPage(nextPage);
      setPendingSection(nextPage === 'home' && hash !== 'home' ? hash : null);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (page !== 'home') return;

    if (!pendingSection) return;

    const sectionId = pendingSection === 'main-content' ? 'main-content' : pendingSection;
    let attempts = 0;
    let intervalId;

    const scrollToSection = () => {
      attempts += 1;
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({ block: 'start' });
        window.clearInterval(intervalId);
        setPendingSection(null);
      }

      if (attempts >= 20) {
        window.clearInterval(intervalId);
      }
    };

    intervalId = window.setInterval(scrollToSection, 100);
    scrollToSection();

    return () => window.clearInterval(intervalId);
  }, [page, pendingSection]);

  useEffect(() => {
    const meta = generateMetaTags(page);

    document.title = meta.title;

    const updateMeta = (attrType, attrName, content) => {
      let element = document.head.querySelector(`meta[${attrType}="${attrName}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrType, attrName);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMeta('name', 'description', meta.description);
    updateMeta('name', 'keywords', meta.keywords);
    updateMeta('property', 'og:title', meta.ogTitle);
    updateMeta('property', 'og:description', meta.ogDescription);
    updateMeta('property', 'og:image', meta.ogImage);
    updateMeta('property', 'og:url', meta.canonicalUrl);
    updateMeta('name', 'twitter:card', meta.twitterCard);
    updateMeta('name', 'twitter:title', meta.twitterTitle);
    updateMeta('name', 'twitter:description', meta.twitterDescription);
    updateMeta('name', 'twitter:image', meta.twitterImage);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = meta.canonicalUrl;

    const ldScriptId = 'ld-json-schema';
    let script = document.getElementById(ldScriptId);
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = ldScriptId;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schemaMarkup.organization);
  }, [page]);

  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-slate-50 via-gray-50 to-blue-50 text-gray-900 antialiased">
        <Navbar />

        <main className="relative">
          <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
            <div className="ns-page-glow ns-page-glow-blue" />
            <div className="ns-page-glow ns-page-glow-violet" />
          </div>

          {page === 'home' && (
            <>
              <Home />
              <Suspense fallback={null}>
                <Services />
                <About />
                <Contact />
              </Suspense>
            </>
          )}
          {page === 'privacy' && (
            <Suspense fallback={null}>
              <PrivacyPolicy />
            </Suspense>
          )}
          {page === 'terms' && (
            <Suspense fallback={null}>
              <TermsOfService />
            </Suspense>
          )}
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}

export default App;
