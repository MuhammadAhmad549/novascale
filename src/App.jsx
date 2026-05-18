import { lazy, Suspense, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import FloatingWhatsApp from './Components/FloatingWhatsApp';
import Home from './Pages/Home';
import { seoConfig, schemaMarkup } from './config/seo';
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

  return (
    <>
      <Helmet>
        <title>{seoConfig.site.title}</title>
        <meta name="description" content={seoConfig.site.description} />
        <meta name="keywords" content="digital agency, web development, design, marketing, AI" />
        <meta property="og:title" content={seoConfig.site.title} />
        <meta property="og:description" content={seoConfig.site.description} />
        <meta property="og:image" content={seoConfig.site.image} />
        <meta property="og:url" content={seoConfig.site.url} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content={seoConfig.site.twitterHandle} />
        <meta name="twitter:title" content={seoConfig.site.title} />
        <meta name="twitter:description" content={seoConfig.site.description} />
        <link rel="canonical" href={seoConfig.site.url} />
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup.organization)}
        </script>
      </Helmet>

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
