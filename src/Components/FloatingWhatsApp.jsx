const whatsappHref =
  'https://wa.me/923023155306?text=Hi%20NovaScale%2C%20I%27d%20like%20to%20discuss%20a%20project.';

const FloatingWhatsApp = () => {
  return (
    <div className="fixed top-5 right-5 z-70 md:top-7 md:right-7 flex flex-col items-center">

      <div className="w-px h-7 bg-linear-to-b from-transparent to-[rgba(37,211,102,0.35)] rounded-full" />

      <div className="group relative wa-swing" style={{ transformOrigin: 'top center' }}>

        <span aria-hidden="true" className="wa-ripple pointer-events-none" />
        <span aria-hidden="true" className="wa-ripple wa-ripple-2 pointer-events-none" />

        <span aria-hidden="true" className="wa-badge absolute -right-0.5 -bottom-0.5 z-10 h-3.5 w-3.5 rounded-full border-2 border-white bg-red-500" />

        <div role="tooltip" id="wa-tooltip" className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 translate-x-1.5 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-1.5 text-[13px] text-white opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100">
          Chat with us on WhatsApp
          <span className="absolute left-full top-1/2 -translate-y-1/2 border-[5px] border-transparent border-l-gray-900" />
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with NovaScale on WhatsApp"
          aria-describedby="wa-tooltip"
          className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] shadow-[0_-8px_24px_rgba(37,211,102,0.40)] transition-all duration-200 ease-[cubic-bezier(.34,1.56,.64,1)] hover:translate-y-1 hover:scale-105 hover:shadow-[0_-16px_36px_rgba(37,211,102,0.50)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        >
          <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true" fill="none">
            <path d="M25.5 10.5A10.44 10.44 0 0018 7.5a10.5 10.5 0 00-9.07 15.71L7.5 28.5l5.44-1.43A10.5 10.5 0 1025.5 10.5z" fill="white" />
            <path d="M22.5 20.63c-.3-.15-1.77-.87-2.04-.97s-.47-.15-.67.15-.77.97-.95 1.17-.35.22-.65.07a8.16 8.16 0 01-2.4-1.48 9.06 9.06 0 01-1.66-2.07c-.17-.3 0-.46.13-.6s.3-.35.45-.52a2 2 0 00.3-.5.55.55 0 000-.52c-.07-.15-.67-1.62-.92-2.22s-.49-.5-.67-.51h-.57a1.1 1.1 0 00-.8.37 3.36 3.36 0 00-1.05 2.5 5.83 5.83 0 001.22 3.1 13.36 13.36 0 005.12 4.52c.72.31 1.28.5 1.71.64a4.12 4.12 0 001.9.12 3.08 3.08 0 002.02-1.43 2.49 2.49 0 00.17-1.43c-.07-.13-.27-.2-.57-.35z" fill="#25D366" />
          </svg>
        </a>

      </div>
    </div>
  );
};

export default FloatingWhatsApp;
