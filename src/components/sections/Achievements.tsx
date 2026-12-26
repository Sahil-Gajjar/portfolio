import { Certificates } from "@/components/Certificates";
import { otherCertifications } from "@/data/site";

export function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="wrap">
        <h2 className="heading max-w-[48rem]">Odoo Hackathon 2026 finalist, selected from 20,000+ applicants</h2>
        <p className="mt-5 max-w-[38rem] text-lg text-muted">
          I reached the on-site final at Odoo India HQ in September 2026. Select a certificate to see it larger.
        </p>
        <div className="mt-12"><Certificates /></div>
        <h3 className="mt-16 text-2xl font-semibold">Other certifications</h3>
        <ul className="mt-5 grid gap-x-10 gap-y-5 md:grid-cols-3">
          {otherCertifications.map((item) => (
            <li key={item.title} className="border-t border-line pt-4">
              <p className="text-lg leading-snug">{item.title}</p>
              <p className="mt-1 text-muted">{item.issuer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
