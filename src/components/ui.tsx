import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-2.5 font-medium transition-[background-color,border-color,transform] duration-300 active:scale-[0.98]";
const styles = {
  solid: `${base} bg-brand text-text hover:bg-brand-hover`,
  outline: `${base} border border-text/60 bg-bg hover:border-text`,
};

type ButtonLinkProps = { href: string; variant?: keyof typeof styles; download?: boolean; children: ReactNode };

export function ButtonLink({ href, variant = "solid", download, children }: ButtonLinkProps) {
  return href.startsWith("/") && !download ? (
    <Link href={href} className={styles[variant]}>{children}</Link>
  ) : (
    <a href={href} download={download} className={styles[variant]}>{children}</a>
  );
}

/** Text link with a comfortable touch area. The underline appears on hover. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-flex min-h-11 items-center gap-2.5 break-all leading-none text-accent underline decoration-transparent underline-offset-8 transition-colors hover:decoration-accent">
      {children}
    </a>
  );
}

export function TagList({ items, label, large = false }: { items: string[]; label: string; large?: boolean }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className={`rounded-lg border border-text/25 ${large ? "px-3.5 py-1.5" : "px-2.5 py-0.5 text-[0.95rem]"}`}>{item}</li>
      ))}
    </ul>
  );
}
