import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { site } from "@/data/site";

const links = [
  { icon: GitHubIcon, label: "GitHub", href: site.github },
  { icon: LinkedInIcon, label: "LinkedIn", href: site.linkedin },
  { icon: Mail, label: "Email", href: `mailto:${site.email}` },
  { icon: WhatsAppIcon, label: "WhatsApp", href: site.whatsapp },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-4 py-8 text-[0.95rem] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}, {site.location}</p>
        <ul className="flex flex-wrap gap-x-6">
          {links.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a className="inline-flex min-h-11 items-center gap-2 hover:text-text" href={href}>
                <Icon size={18} aria-hidden="true" /> {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
