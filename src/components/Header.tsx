"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu and returns focus to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${solid ? "border-line bg-bg" : "border-transparent"}`}>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="inline-flex min-h-11 items-center font-display text-lg font-semibold" onClick={() => setOpen(false)}>
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[0.95rem] lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="py-2 transition-opacity hover:opacity-65">
              {item.label}
            </Link>
          ))}
          <Link href="/contact/" className="rounded-full bg-text px-5 py-2 font-medium text-bg transition-opacity hover:opacity-85">
            Contact
          </Link>
        </nav>
        <button
          ref={menuButton}
          type="button"
          className="-mr-2 grid size-11 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div
        id="mobile-menu"
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-500 ease-smooth lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <nav aria-label="Mobile" className="overflow-hidden">
          <div className="wrap flex flex-col pb-6">
            {[...nav, { label: "Contact", href: "/contact/" }].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-t border-line py-3.5 font-display text-xl">
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
