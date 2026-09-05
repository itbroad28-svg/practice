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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "glass-panel !border-x-0 !border-t-0 !rounded-none" : "bg-transparent"
      }`}
      style={{ transitionTimingFunction: "var(--ease-out)" }}
    >
      <div className="container-page grid h-20 grid-cols-[1fr_auto_1fr] items-center">
        <Link
          href="/"
          className="rise-in flex items-center gap-2 justify-self-start"
          aria-label={`${site.name} — Home`}
        >
          <Image
            src="/images/logo.jpg"
            alt={site.name}
            width={140}
            height={140}
            className="h-11 w-11 rounded-full object-cover ring-2 ring-white/40"
            priority
          />
          <span
            className={`hidden font-display text-lg font-bold tracking-tight sm:inline ${
              solid ? "text-[var(--pine-700)]" : "text-white"
            }`}
          >
            {site.shortName}
          </span>
        </Link>

        <nav className="hidden items-center gap-2 justify-self-center lg:flex" aria-label="Primary">
          {navLinks.map((link, i) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="nav-pill rise-in inline-flex h-10 items-center whitespace-nowrap rounded-[7px] border px-4 text-sm font-medium transition-colors"
                style={
                  {
                    "--d": `${80 + i * 60}ms`,
                    borderColor: active ? "var(--clay-500)" : "rgba(255,255,255,0.35)",
                    background: solid
                      ? active
                        ? "linear-gradient(105deg, var(--pine-700), var(--pine-600))"
                        : "linear-gradient(105deg, rgba(27,33,29,0.04), rgba(27,33,29,0.09))"
                      : "linear-gradient(105deg, rgba(0,0,0,0.35), rgba(255,255,255,0.08))",
                    color: solid ? (active ? "#fff" : "var(--ink)") : "#fff",
                  } as React.CSSProperties
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 justify-self-end lg:flex">
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.shortName}`}
            className={`magnetic transition-colors ${solid ? "text-[var(--pine-700)]" : "text-white"}`}
          >
            <PhoneIcon />
          </a>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className={`magnetic transition-colors ${solid ? "text-[var(--pine-600)]" : "text-white"}`}
          >
            <WhatsAppIcon />
          </a>
          <Button href="/contact" variant="primary">
            Book Now
          </Button>
        </div>

        <button
          className={`inline-flex h-10 w-10 items-center justify-center justify-self-end lg:hidden ${
            solid ? "text-[var(--pine-700)]" : "text-white"
          }`}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-[var(--pine-900)]/97 p-6 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Image
                src="/images/logo.jpg"
                alt={site.name}
                width={100}
                height={100}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-white/40"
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
              className="mt-12 flex flex-1 flex-col gap-5"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07 } } }}
            >
              {navLinks.map((link) => (
                <motion.div key={link.href} variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-3xl font-bold text-white"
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
                className="inline-flex items-center justify-center gap-2 rounded-[var(--r-pill)] border-[1.5px] border-white px-6 py-3 font-semibold text-white"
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
      <path d="M16.02 3C9.4 3 4 8.36 4 15c0 2.35.68 4.55 1.87 6.4L4 29l7.8-1.8A11.96 11.96 0 0 0 16.02 27C22.64 27 28 21.64 28 15S22.64 3 16.02 3Zm0 21.8c-1.98 0-3.83-.55-5.42-1.5l-.39-.23-4.63 1.07 1.1-4.5-.25-.4A9.7 9.7 0 0 1 5.9 15c0-5.58 4.55-10.13 10.12-10.13S26.14 9.42 26.14 15 21.6 24.8 16.02 24.8Zm5.55-7.55c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.47 0 1.46 1.07 2.87 1.22 3.06.15.2 2.1 3.2 5.1 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}
