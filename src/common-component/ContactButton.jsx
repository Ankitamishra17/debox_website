import React from "react";

/**
 * Contact buttons: WhatsApp + Call
 * Requires: React + Tailwind CSS
 *
 * Usage:
 *   <WhatsAppButton phone="919876543210" message="Hi, I'd like to know more." />
 *   <CallButton phone="+919876543210" />
 *   <FloatingContactButtons phone="919876543210" />
 */

// WhatsApp number must be digits only, with country code, no "+" or spaces.
const cleanNumber = (n) => String(n).replace(/\D/g, "");

const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.5 0 .18 5.32.18 11.86c0 2.09.55 4.13 1.59 5.93L0 24l6.37-1.67a11.84 11.84 0 0 0 5.67 1.45h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.39-8.44ZM12.05 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.78.99 1.01-3.69-.24-.38a9.87 9.87 0 0 1-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.93-9.85 9.93Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
  </svg>
);

const PhoneIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

export function WhatsAppButton({
  phone,
  message = "Hello! I'd like to know more.",
  label = "Chat on WhatsApp",
  className = "",
}) {
  const href = `https://wa.me/${cleanNumber(phone)}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white shadow-md transition hover:bg-[#1ebe5b] hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300 active:scale-95 ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      {label}
    </a>
  );
}

export function CallButton({
  phone,
  label = "Call us",
  className = "",
}) {
  // tel: links keep "+" and digits only
  const href = `tel:${String(phone).replace(/[^\d+]/g, "")}`;

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 active:scale-95 ${className}`}
    >
      <PhoneIcon className="h-5 w-5" />
      {label}
    </a>
  );
}

/** Round icon-only buttons pinned to the bottom-right of the screen */
export function FloatingContactButtons({
  phone,
  whatsappPhone,
  message = "Hello! I'd like to know more.",
}) {
  const wa = whatsappPhone ?? phone;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={`tel:${String(phone).replace(/[^\d+]/g, "")}`}
        aria-label="Call us"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:scale-110 hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
      >
        <PhoneIcon className="h-6 w-6" />
      </a>

      <a
        href={`https://wa.me/${cleanNumber(wa)}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110 hover:bg-[#1ebe5b] focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}

/**
 * Side-docked buttons: screen ke side (left ya right edge) pe,
 * vertically center me. Hover pe label bahar slide hota hai.
 * side="right" (default) ya side="left"
 */
export function SideContactButtons({
  phone,
  whatsappPhone,
  message = "Hello! I'd like to know more.",
  side = "right",
}) {
  const wa = whatsappPhone ?? phone;
  const isRight = side === "right";

  const base =
    "group flex items-center gap-2 overflow-hidden px-3 py-3 text-white shadow-lg transition-all duration-300 focus:outline-none focus-visible:ring-4";
  const edge = isRight ? "rounded-l-xl flex-row" : "rounded-r-xl flex-row-reverse";
  const label =
    "max-w-0 whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[120px] group-hover:opacity-100 group-focus-visible:max-w-[120px] group-focus-visible:opacity-100";

  return (
    <div
      className={`fixed top-120 z-50 flex -translate-y-1/2 flex-col gap-2 ${
        isRight ? "right-0 items-end" : "left-0 items-start"
      }`}
    >
      <a
        href={`https://wa.me/${cleanNumber(wa)}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`${base} ${edge} bg-[#25D366] hover:bg-[#1ebe5b] focus-visible:ring-green-300`}
      >
        <span className={label}>WhatsApp</span>
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
      </a>

      <a
        href={`tel:${String(phone).replace(/[^\d+]/g, "")}`}
        aria-label="Call us"
        className={`${base} ${edge} bg-blue-600 hover:bg-blue-700 focus-visible:ring-blue-300`}
      >
        <span className={label}>Call us</span>
        <PhoneIcon className="h-6 w-6 shrink-0" />
      </a>
    </div>
  );
}

/** Demo: drop into App.jsx to preview */
export default function ContactButtonsDemo() {
  const phone = "919708455757"; // country code + number

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <p className="text-gray-600">Page content</p>
      <SideContactButtons phone={`+${phone}`} whatsappPhone={phone} side="right" />
    </div>
  );
}