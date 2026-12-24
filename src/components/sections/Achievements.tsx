import { Certificates } from "@/components/Certificates";
import { Reveal } from "@/components/Reveal";
import { otherCertifications } from "@/data/site";

export function Achievements() {
  return (
    <section id="achievements" className="section border-t border-line">
      <div className="wrap">
        <Reveal>
          <h2 className="heading max-w-[48rem]">Odoo Hackathon 2026 finalist, selected from 20,000+ applicants</h2>
          <p className="mt-5 max-w-[38rem] text-lg text-muted">
            I reached the on-site final at Odoo India HQ in September 2026. Select a certificate to see it larger.
          </p>
        </Reveal>
        <div className="mt-10"><Certificates /></div>
        <Reveal className="mt-14">
          <h3 className="text-2xl font-semibold">Other certifications</h3>
          <ul className="mt-4">
            {otherCertifications.map((item) => (
              <li key={item.title} className="flex flex-col border-t border-line py-4 sm:flex-row sm:justify-between sm:gap-6">
                <span className="text-lg">{item.title}</span>
                <span className="text-muted">{item.issuer}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
