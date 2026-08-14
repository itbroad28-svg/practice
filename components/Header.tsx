"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, site } from "@/lib/site";
import Button from "./Button";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = !isHome || scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-white shadow-[var(--shadow-card)]" : "bg-transparent"
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label="Mediplex Health Care Centre — Home">
          <Image
            src="/brand/logo.svg"
            alt="Mediplex Health Care Centre"
            width={160}
            height={50}
            className={`h-10 w-auto transition ${solid ? "" : "brightness-0 invert"}`}
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors ${
                pathname === link.href
                  ? "text-[var(--color-green-600)]"
                  : solid
                  ? "text-[var(--color-ink-900)] hover:text-[var(--color-green-600)]"
                  : "text-white hover:text-[var(--color-green-300)]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href={site.phoneHref}
            aria-label="Call Mediplex"
            className={solid ? "text-[var(--color-navy-700)]" : "text-white"}
          >
            <PhoneIcon />
          </a>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className={solid ? "text-[var(--color-green-600)]" : "text-white"}
          >
            <WhatsAppIcon />
          </a>
          <Button href="/contact" variant="primary">
            Book Now
          </Button>
        </div>

        <button
          className="md:hidden inline-flex h-10 w-10 items-center justify-center"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <svg
            viewBox="0 0 24 24"
            width="26"
            height="26"
            fill="none"
            stroke={solid ? "#122C4A" : "white"}
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-[var(--color-navy-900)] p-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <Image
                src="/brand/logo.svg"
                alt="Mediplex Health Care Centre"
                width={140}
                height={44}
                className="h-9 w-auto brightness-0 invert"
              />
              <button
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center text-white"
              >
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="white" strokeWidth="2">
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </svg>
              </button>
            </div>

            <motion.nav
              className="mt-12 flex flex-1 flex-col gap-6"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06 } } }}
            >
              {navLinks.map((link) => (
                <motion.div
                  key={link.href}
                  variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-3xl font-display font-bold text-white"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>

            <div className="flex flex-col gap-3 pb-4">
              <Button href="/contact" variant="primary" className="w-full">
                Book Now
              </Button>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] border-[1.5px] border-white px-6 py-3 font-semibold text-white"
              >
                WhatsApp Us
              </a>
              <a href={site.phoneHref} className="text-center font-semibold text-white/80">
                {site.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor">
      <path d="M16.02 3C9.4 3 4 8.36 4 15c0 2.35.68 4.55 1.87 6.4L4 29l7.8-1.8A11.96 11.96 0 0 0 16.02 27C22.64 27 28 21.64 28 15S22.64 3 16.02 3Z" opacity="0" />
      <path d="M16.02 3C9.4 3 4 8.36 4 15c0 2.35.68 4.55 1.87 6.4L4 29l7.8-1.8A11.96 11.96 0 0 0 16.02 27C22.64 27 28 21.64 28 15S22.64 3 16.02 3Zm0 21.8c-1.98 0-3.83-.55-5.42-1.5l-.39-.23-4.63 1.07 1.1-4.5-.25-.4A9.7 9.7 0 0 1 5.9 15c0-5.58 4.55-10.13 10.12-10.13S26.14 9.42 26.14 15 21.6 24.8 16.02 24.8Z" />
    </svg>
  );
}
