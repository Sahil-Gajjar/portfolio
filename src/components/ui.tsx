import Link from "next/link";
import type { ReactNode } from "react";

// Every button shares one set of hover, focus and pressed states.
const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-2.5 font-medium transition-[background-color,border-color,transform] duration-300 active:scale-[0.97]";
const styles = {
  solid: `${base} bg-brand text-text hover:bg-brand-hover`,
  outline: `${base} border border-text/60 bg-bg hover:border-text hover:bg-surface`,
  /** For purple backgrounds. */
  light: `${base} bg-text text-bg hover:bg-sand`,
  ghost: `${base} border border-text/50 hover:border-text hover:bg-text/10`,
};

type ButtonLinkProps = { href: string; variant?: keyof typeof styles; download?: boolean; className?: string; children: ReactNode };

export function ButtonLink({ href, variant = "solid", download, className = "", children }: ButtonLinkProps) {
  const classes = `${styles[variant]} ${className}`;
  return href.startsWith("/") && !download ? (
    <Link href={href} className={classes}>{children}</Link>
  ) : (
    <a href={href} download={download} className={classes}>{children}</a>
  );
}

/** Text link with a comfortable touch area. The underline appears on hover. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-flex min-h-11 items-center gap-2.5 break-all leading-none text-accent underline decoration-transparent underline-offset-8 transition-[color,text-decoration-color] duration-300 hover:decoration-accent active:text-text">
      {children}
    </a>
  );
}

export function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-lg border border-text/25 px-2.5 py-0.5 text-[0.95rem]">{item}</li>
      ))}
    </ul>
  );
}
