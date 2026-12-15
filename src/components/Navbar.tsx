"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, FileText, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

const NAV_ITEMS = [
  { label: "3D Stack", href: "#architecture" },
  { label: "Projects", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "Snapshots", href: "#dossier" },
  { label: "Background", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none no-print">
        <div
          className={`max-w-7xl mx-auto pointer-events-auto rounded-2xl transition-all duration-300 ${
            scrolled
              ? "glass-panel shadow-[0_10px_32px_rgba(0,0,0,0.2)] px-3.5 sm:px-5 py-2.5"
              : "bg-transparent border border-transparent px-1 py-1.5"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            {/* Brand Identity */}
            <button
              onClick={() => scrollTo(0)}
              className="flex items-center gap-2.5 text-left group cursor-pointer min-w-0"
              aria-label="Scroll to top"
            >
              <img
                src={PROFILE.profileImage}
                alt={PROFILE.fullName}
                className="w-8 h-8 rounded-lg object-cover object-[50%_32%] border border-[var(--border-strong)] shrink-0"
              />
              <div className="leading-none min-w-0">
                <span className="block text-sm font-semibold tracking-tight truncate">
                  {PROFILE.nickname}
                </span>
                <span className="block font-mono-tech text-[10px] tracking-[0.12em] text-[var(--text-muted)] mt-0.5 truncate">
                  {PROFILE.chineseName} · Wēn Zhì Liàng
                </span>
              </div>
            </button>

            {/* Desktop Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNav(item.href)}
                  className="px-3 py-1.5 rounded-lg text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/cv"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>CV</span>
              </Link>

              <button
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                className="w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              <button
                onClick={() => handleNav("#contact")}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[var(--text)] text-[var(--bg)] hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle mobile menu"
                className="lg:hidden w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] flex items-center justify-center cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 top-20 z-50 lg:hidden glass-panel rounded-2xl p-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNav(item.href)}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <Link
                href="/cv"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium border border-[var(--border)] bg-[var(--bg-elevated)] mt-1"
              >
                <span>Resume / Print PDF CV</span>
                <FileText className="w-4 h-4 text-[var(--accent)]" />
              </Link>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[var(--text)] text-[var(--bg)]"
              >
                <span>WhatsApp {PROFILE.nickname}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
