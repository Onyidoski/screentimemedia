import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import { Reveal, SplitWords } from "@/components/reveal";
import { EMAIL, SOCIALS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with ScreenTime Media: video editing, graphic design, photography, videography, motion design and thumbnail design.",
};

export default function ContactPage() {
  return (
    <section className="px-6 pb-24 pt-32 md:px-10 md:pb-36 md:pt-44">
      <div className="grid gap-16 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <Reveal>
            <p className="label text-signal">Contact</p>
          </Reveal>
          <h1 className="expanded mt-4 font-display text-[11vw] font-black uppercase leading-[0.85] tracking-tight md:text-[5.5vw]">
            <SplitWords text="Tell us" />
            <br />
            <SplitWords text="about it" delay={0.12} />
            <br />
            <span className="hollow">
              <SplitWords text="first" delay={0.24} />
            </span>
          </h1>

          <Reveal delay={0.25}>
            <div className="mt-12 space-y-8">
              <div>
                <p className="label text-fog">Direct</p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-2 inline-block text-xl text-bone underline decoration-line underline-offset-8 transition-colors hover:decoration-signal"
                >
                  {EMAIL}
                </a>
              </div>
              <div>
                <p className="label text-fog">Socials</p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {SOCIALS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="label text-bone transition-colors hover:text-signal"
                    >
                      {s.label} ↗
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <p className="label text-fog">Response time</p>
                <p className="mt-2 max-w-xs leading-relaxed text-fog">
                  Every brief is read by a human and answered within 48 hours.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="md:col-span-6 md:col-start-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
