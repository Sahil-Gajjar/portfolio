"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [current, setCurrent] = useState("");
  const pathname = usePathname();

  // Hides on the way down, returns on the way up, and marks the section being read.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 120) setHidden(false);
      else if (Math.abs(y - last) > 6) setHidden(y > last);
      if (Math.abs(y - last) > 6 || y < 120) last = y;

      const sections = nav.map((item) => document.getElementById(item.href.slice(2)));
      const reached = sections.filter((el) => el && el.getBoundingClientRect().top <= window.innerHeight * 0.45);
      const contact = document.getElementById("contact");
      const past = contact && contact.getBoundingClientRect().top <= window.innerHeight * 0.45;
      setCurrent(past ? "" : (reached.at(-1)?.id ?? ""));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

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
    <header
      onFocus={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,transform] duration-500 ease-smooth ${solid ? "border-line bg-bg" : "border-transparent"} ${hidden && !open ? "-translate-y-full" : ""}`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="inline-flex min-h-11 items-center font-display text-lg font-semibold" onClick={() => setOpen(false)}>
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[0.95rem] lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current === item.href.slice(2) ? "location" : undefined}
              className="nav-link relative py-2 transition-colors duration-300 hover:text-accent aria-[current]:text-accent"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact/" className="rounded-full bg-text px-5 py-2 font-medium text-bg transition-[background-color,transform] duration-300 hover:bg-sand active:scale-[0.97]">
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
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={current && item.href === `/#${current}` ? "location" : undefined} className="border-t border-line py-3.5 font-display text-xl transition-colors active:text-accent aria-[current]:text-accent">
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
