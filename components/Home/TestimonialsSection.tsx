import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import Reveal from "./Reveal";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Dr+Rabia+Abid+Mughal/@32.1772023,74.1897814,17z/data=!3m1!4b1!4m6!3m5!1s0x6a6b84fd8b90c42f:0x2d66f4625513a4f!8m2!3d32.1772023!4d74.1897814!16s%2Fg%2F11msw6hf5_?entry=ttu";

const reviewThemes = [
  {
    title: "Listen first",
    text: "Your symptoms, history, routine, and treatment goals are considered before care is recommended.",
  },
  {
    title: "Explain clearly",
    text: "You receive straightforward guidance about suitable options, timelines, aftercare, and follow-up.",
  },
  {
    title: "Treat responsibly",
    text: "Skin, hair, nail, and aesthetic concerns are approached with patient safety and realistic expectations in mind.",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[var(--warm-cream)] py-14 text-[var(--color-foreground)] lg:py-20">
      <div className="container">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[16px] bg-gradient-to-r from-[var(--color-primary-1)] to-[var(--color-primary-2)] p-7 text-white shadow-[var(--shadow-lift)] sm:p-9">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-white/70">Google reviews</p>
            <div className="mt-7 flex items-end gap-3">
              <span className="font-heading text-[clamp(76px,10vw,126px)] leading-[0.72]">71</span>
              <span className="pb-1 text-[14px] font-bold text-white/80">public reviews</span>
            </div>
            <p className="mt-7 max-w-[390px] text-[13px] leading-[1.75] text-white/76">
              Read recent patient feedback and confirm the latest listing details directly on Google Maps.
            </p>
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-[12px] font-extrabold text-[var(--color-primary-1)] transition hover:-translate-y-0.5">
              Read Google reviews
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-[16px] border border-[var(--color-bordercol)] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-9">
            <p className="eyebrow">Patient-centred dermatology</p>
            <Reveal>
              <h2 className="heading-h2 mt-3 max-w-[680px]">
                Care built around clear guidance and{" "}
                <span className="inline-block rounded-[7px] bg-[var(--color-primary-1)] px-2 text-white">individual needs.</span>
              </h2>
            </Reveal>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {reviewThemes.map((theme) => (
                <article key={theme.title} className="rounded-[10px] bg-[var(--color-primary-3)] p-5">
                  <h3 className="font-heading text-[27px] leading-none">{theme.title}</h3>
                  <p className="mt-3 text-[12px] leading-[1.65] text-[var(--color-ink-2)]">{theme.text}</p>
                </article>
              ))}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-[10px] border border-[var(--color-bordercol)] p-4 text-[12px] font-bold transition hover:border-[var(--color-primary-1)]">
                <MapPin className="h-5 w-5 text-[var(--color-primary-1)]" />
                Gill Road, Civil Lines, Gujranwala
              </a>
              <a href="https://wa.me/923025555466" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-[10px] border border-[var(--color-bordercol)] p-4 text-[12px] font-bold transition hover:border-[var(--color-primary-1)]">
                <MessageCircle className="h-5 w-5 text-[var(--color-primary-1)]" />
                WhatsApp 0302 5555466
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
