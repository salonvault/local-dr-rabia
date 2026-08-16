import Image from "next/image";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import footerBackground from "../../public/assets/blue_bg.png";
import { FaInstagram } from "react-icons/fa6";

const links = [
  { label: "Home", href: "#hero" },
  { label: "Results", href: "#services" },
  { label: "Clinic", href: "#studio" },
  { label: "Services", href: "#treatments" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const services = ["Acne Care", "Pigmentation", "Hair Loss", "Laser Treatments", "Injectables", "Skin Screening"];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/drrabiaabid_dermatologist/", icon: FaInstagram },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--warm-cream)] px-4 py-6 text-white md:px-7">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[8px] border border-[rgba(0,102,179,0.26)] bg-[#005596] shadow-[var(--shadow-soft)]">
        <Image
          src={footerBackground}
          alt=""
          fill
          sizes="(max-width: 1320px) 100vw, 1320px"
          className="object-cover"
          placeholder="blur"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,35,68,0.82),rgba(0,85,150,0.58)),linear-gradient(180deg,rgba(0,49,91,0.18),rgba(0,35,68,0.86))]" />

        <div className="relative z-10 grid gap-10 px-5 py-8 md:px-8 lg:grid-cols-[1.45fr_0.8fr_0.8fr_1fr] lg:py-10">
          <div>
            <a href="#hero" className="font-heading text-[38px] font-normal leading-none" aria-label="Dr. Rabia Abid Mughal home">
              Dr. Rabia Abid Mughal
            </a>
            <p className="mt-5 max-w-[380px] text-[13px] leading-[1.8] text-white/72">
              Evidence-based care for skin, hair, nail, and aesthetic concerns in Civil Lines, Gujranwala.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/18 bg-white/10 text-white/78 transition hover:border-[#8fd3ff]/60 hover:bg-[var(--color-primary-1)] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#8fd3ff]">Explore</h3>
            <nav className="mt-5 grid gap-3 text-[13px] text-white/72">
              {links.map((link) => (
                <a key={link.label} href={link.href} className="transition-colors hover:text-[#8fd3ff]">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#8fd3ff]">Services</h3>
            <div className="mt-5 grid gap-3 text-[13px] text-white/72">
              {services.map((service) => (
                <span key={service}>{service}</span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#8fd3ff]">Contact</h3>
            <p className="mt-5 max-w-[280px] text-[13px] leading-[1.75] text-white/72">
              Gill Road, near Railway Station, Civil Lines, Gujranwala. Monday: 4:00 PM–7:00 PM.
            </p>
            <a href="mailto:rabiaabidmughal@gmail.com" className="mt-3 block text-[12px] text-white/78 transition hover:text-white">
              rabiaabidmughal@gmail.com
            </a>
            <a
              href="https://wa.me/923025555466"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-10 items-center justify-center gap-2 rounded-[7px] bg-[var(--color-primary-1)] px-5 text-[12px] font-bold text-white transition hover:bg-[var(--color-primary-2)]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp the clinic
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-3 border-t border-white/14 bg-black/10 px-5 py-5 text-[12px] text-white/62 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© 2026 Dr. Rabia Abid Mughal. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" /> Civil Lines, Gujranwala · 0302 5555466
          </p>
        </div>
      </div>
    </footer>
  );
}
