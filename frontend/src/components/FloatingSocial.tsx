"use client";

import { useState, useEffect, useRef } from "react";
import { Facebook, Linkedin, MessageCircle, Mail, Plus } from "lucide-react";

const SOCIAL_LINKS = [
  { href: "https://facebook.com", Icon: Facebook, label: "Facebook" },
  { href: "https://linkedin.com", Icon: Linkedin, label: "LinkedIn" },
  { href: "https://wa.me/93794450486", Icon: MessageCircle, label: "WhatsApp" },
  { href: "mailto:info@kabulcargo.com", Icon: Mail, label: "Email" },
] as const;

const SocialIconButton = ({
  href,
  Icon,
  label,
  className,
}: {
  href: string;
  Icon: React.ElementType;
  label: string;
  className?: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className={className}
  >
    <Icon className="h-5 w-5" strokeWidth={2} />
  </a>
);

export function FloatingSocial() {
  const [open, setOpen] = useState(false);
  const fabRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (fabRef.current && !fabRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Desktop (lg+): vertical icons | Tablet (md–lg): same, smaller */}
      <div
        className="fixed left-6 rtl:left-auto rtl:right-6 top-1/2 -translate-y-1/2 z-[9999] hidden md:flex flex-col gap-3 lg:gap-4"
      >
        {SOCIAL_LINKS.map(({ href, Icon, label }) => (
          <SocialIconButton
            key={label}
            href={href}
            Icon={Icon}
            label={label}
            className="w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-white shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-accent border border-primary/20 text-primary hover:text-white"
          />
        ))}
      </div>

      {/* Mobile: FAB + icon stack */}
      <div
        ref={fabRef}
        className="fixed bottom-6 right-6 rtl:right-auto rtl:left-6 z-[9999] md:hidden flex flex-col items-end"
      >
        {open && (
          <div className="flex flex-col gap-3 mb-3 items-end">
            {SOCIAL_LINKS.map(({ href, Icon, label }) => (
              <SocialIconButton
                key={label}
                href={href}
                Icon={Icon}
                label={label}
                className="w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300 text-primary"
              />
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close social links" : "Open social links"}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 ${
            open ? "bg-accent" : "bg-primary"
          } text-white`}
        >
          <Plus
            className={`h-6 w-6 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
            strokeWidth={2}
          />
        </button>
      </div>
    </>
  );
}
