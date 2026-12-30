import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/contactInfo";

export function FloatingContactButton() {
  return (
    <nav
      aria-label="Contact TEYWET VENTURES"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 p-2 shadow-xl backdrop-blur sm:bottom-6 sm:right-6"
    >
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp TEYWET VENTURES at ${PHONE_DISPLAY}`}
        title={`WhatsApp ${PHONE_DISPLAY}`}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-[#064E3B] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        >
          <path d="M20.2 11.8a8.2 8.2 0 0 1-12.1 7.1L3.8 20l1.2-4A8.2 8.2 0 1 1 20.2 11.8Z" />
          <path d="M8.2 7.8c.3-.6.7-.6 1-.6h.4c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.9 1.3 1.6 2.2 2.1.3.2.5.2.7-.1l.7-.8c.2-.2.4-.3.7-.2l1.6.8c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.5-1.2.7-1.9.6-1.1-.2-2.4-.8-3.8-2.1-1.2-1.1-2-2.5-2.2-3.6-.2-.9.1-1.7.4-2.2Z" />
        </svg>
      </a>
      <a
        href={PHONE_HREF}
        aria-label={`Call TEYWET VENTURES at ${PHONE_DISPLAY}`}
        title={`Call ${PHONE_DISPLAY}`}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        >
          <path d="M7.1 3.8 9.5 3.4l1.3 3.3-1.7 1.7a14.5 14.5 0 0 0 6.5 6.5l1.7-1.7 3.3 1.3-.4 2.4a2 2 0 0 1-2.1 1.7A15.7 15.7 0 0 1 5.4 5.9a2 2 0 0 1 1.7-2.1Z" />
        </svg>
      </a>
    </nav>
  );
}
