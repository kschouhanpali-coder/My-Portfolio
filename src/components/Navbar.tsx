"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  matchIds: string[];
  routePrefix?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#home", matchIds: ["home"] },
  { label: "About", href: "/#about", matchIds: ["about"] },
  {
    label: "Work",
    href: "/#experience",
    matchIds: ["experience"],
  },
  {
    label: "Projects",
    href: "/#projects",
    matchIds: ["projects"],
    routePrefix: "/projects",
  },
  {
    label: "Skills",
    href: "/#skills",
    matchIds: ["skills"],
  },
  {
    label: "Resume",
    href: "/resume",
    matchIds: [],
    routePrefix: "/resume",
  },
  { label: "Contact", href: "/#contact", matchIds: ["contact"] },
];

const SECTION_IDS = [
  "home",
  "about",
  "experience",
  "projects",
  "skills",
  "contact",
];

function subscribeTheme(callback: () => void) {
  window.addEventListener("ksc-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("ksc-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): "dark" | "light" {
  const saved = window.localStorage.getItem("ksc-theme");
  return saved === "dark" ? "dark" : "light";
}

function getThemeServerSnapshot(): "dark" | "light" {
  return "light";
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    if (pathname !== "/") return;

    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollPos = window.scrollY + 170;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = theme === "dark" ? "light" : "dark";
    const applyTheme = () => {
      window.localStorage.setItem("ksc-theme", next);
      document.documentElement.setAttribute("data-theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      window.dispatchEvent(new Event("ksc-theme-change"));
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!docWithVT.startViewTransition || prefersReducedMotion) {
      applyTheme();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = docWithVT.startViewTransition(() => {
      flushSync(() => {
        applyTheme();
      });
    });

    void transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 1800,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  const isItemActive = (item: NavItem) => {
    if (item.routePrefix && pathname.startsWith(item.routePrefix)) {
      return true;
    }
    if (pathname === "/") {
      return item.matchIds.includes(activeSection);
    }
    return false;
  };

  return (
    <>
      {mobileOpen ? (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm lg:hidden"
        />
      ) : null}

      <div className="sticky top-5 z-50 mx-auto w-full px-4 sm:px-6">
        <header
          className={`floating-pill relative mx-auto flex max-w-[92vw] items-center justify-between gap-6 rounded-full px-5 py-2.5 transition-all duration-300 lg:w-max lg:gap-8 lg:px-6 ${
            scrolled ? "shadow-[0_12px_36px_rgba(0,0,0,0.45)]" : ""
          }`}
        >
          {/* Brand Wordmark */}
          <Link
            href="/#home"
            className="brand-wordmark bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-xl font-extrabold tracking-tight text-transparent transition hover:opacity-90 focus:outline-none"
            aria-label="Kritesh Singh Chouhan Home"
          >
            KRITESH
          </Link>

          {/* Desktop Nav Items */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
                    active
                      ? "nav-link-active text-white"
                      : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="nav-active-indicator absolute inset-0 -z-10 rounded-full bg-white/15"
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Theme Toggle & Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="theme-toggle-btn relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-slate-300 transition hover:scale-105 hover:bg-white/10 hover:text-white active:scale-95"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    className="flex items-center justify-center"
                  >
                    <Sun className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    className="flex items-center justify-center"
                  >
                    <Moon className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <span
                className={`hamburger-bar h-0.5 w-4 rounded-full bg-slate-100 transition-transform duration-300 ${
                  mobileOpen ? "translate-y-[4px] rotate-45" : ""
                }`}
              />
              <span
                className={`hamburger-bar h-0.5 w-4 rounded-full bg-slate-100 transition-transform duration-300 ${
                  mobileOpen ? "-translate-y-[4px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>

          {/* Mobile Glass Drawer */}
          {mobileOpen ? (
            <div className="mobile-drawer-surface absolute top-[calc(100%+0.65rem)] left-0 right-0 rounded-3xl border border-white/15 bg-[#0b1020]/95 p-3 shadow-2xl backdrop-blur-2xl lg:hidden">
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {NAV_ITEMS.map((item) => {
                  const active = isItemActive(item);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
                        active
                          ? "bg-blue-500/15 font-semibold text-cyan-300"
                          : "text-slate-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                      ) : null}
                    </Link>
                  );
                })}
              </nav>
            </div>
          ) : null}
        </header>
      </div>
    </>
  );
}
