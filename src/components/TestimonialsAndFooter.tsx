import { MessageCircle, MapPin, Phone, Mail } from 'lucide-react';
import {
  TESTIMONIALS,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
} from '../data/estates';

export default function TestimonialsAndFooter() {
  const generalWhatsAppUrl = buildWhatsAppUrl(
    'Hello Valora Estates, I would like to speak with a private coastal property advisor.'
  );

  return (
    <>
      {/* Client Testimonials */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9E8248] dark:text-[#C8AD72]">
            05. Private Owners
          </p>
          <h2
            className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1A1A1A] dark:text-[#F5F3EE]"
            style={{ textWrap: 'balance' }}
          >
            Trusted by Discerning Families
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between border border-[#E5E1D8] dark:border-[#24272E] bg-[#FFFFFF] dark:bg-[#14161B] p-7"
            >
              <blockquote className="font-display text-xl leading-relaxed text-[#1A1A1A] dark:text-[#F0EDE6]">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-7 border-t border-[#EFECE5] dark:border-[#22252C] pt-4 text-xs">
                <p className="font-semibold text-[#1A1A1A] dark:text-[#F5F3EE]">{item.author}</p>
                <p className="mt-0.5 text-[#6A655C] dark:text-[#9D988E]">{item.role}</p>
                <p className="mt-1 text-[#9E8248] dark:text-[#C8AD72]">
                  {item.estate} · Acquired {item.year}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Multi-Column RERA-Compliant Footer */}
      <footer className="border-t border-[#E5E1D8] dark:border-[#24272E] bg-[#14161B] text-[#E6E2D9]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand Column */}
            <div>
              <a
                href="#top"
                className="font-display text-2xl font-semibold tracking-tight text-[#FAF9F6]"
              >
                Valora <span className="text-[#C8AD72]">Estates</span>
              </a>
              <p className="mt-4 text-sm leading-relaxed text-[#B2ACA0]">
                Private coastal villas and architectural sanctuaries across Alibaug, Goa, and South Mumbai. Represented exclusively by appointment.
              </p>
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 border border-[#C8AD72]/60 px-4 py-2.5 text-xs font-medium text-[#E4CFA1] hover:bg-[#C8AD72] hover:text-[#0D0E11] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Concierge
              </a>
            </div>

            {/* Navigation Column */}
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C8AD72]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C7C2B7]">
                <li>
                  <a href="#villas" className="hover:text-[#FAF9F6] transition-colors">
                    Featured Coastal Villas
                  </a>
                </li>
                <li>
                  <a href="#floor-plans" className="hover:text-[#FAF9F6] transition-colors">
                    Architectural Floor Plans
                  </a>
                </li>
                <li>
                  <a href="#emi-calculator" className="hover:text-[#FAF9F6] transition-colors">
                    Home Loan EMI Calculator
                  </a>
                </li>
                <li>
                  <a href="#vip-pass" className="hover:text-[#FAF9F6] transition-colors">
                    VIP Private Viewing Pass
                  </a>
                </li>
              </ul>
            </div>

            {/* Destinations Column */}
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C8AD72]">
                Private Galleries
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#C7C2B7]">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8AD72]" />
                  <span>Worli Sea Face, South Mumbai 400018</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8AD72]" />
                  <span>Mandwa–Awas Coastal Road, Alibaug 402201</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8AD72]" />
                  <span>Assagao Heritage Lane, North Goa 403507</span>
                </li>
              </ul>
            </div>

            {/* Contact & Desk */}
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#C8AD72]">
                Private Advisory
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#C7C2B7]">
                <li className="flex items-center gap-2 tabular-nums">
                  <Phone className="h-4 w-4 shrink-0 text-[#C8AD72]" />
                  <a
                    href={generalWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAF9F6] transition-colors"
                  >
                    {WHATSAPP_NUMBER_DISPLAY}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#C8AD72]" />
                  <span>concierge@valoraestates.in</span>
                </li>
                <li className="pt-2 text-xs text-[#9D988E]">
                  Daily Viewings: 9:30 AM – 6:30 PM IST (By prior VIP pass confirmation only)
                </li>
              </ul>
            </div>
          </div>

          {/* RERA Compliance Disclosure */}
          <div className="mt-14 border-t border-[#FAF9F6]/12 pt-8 text-xs leading-relaxed text-[#9C978C]">
            <p className="font-medium text-[#C7C2B7]">
              RERA Compliance &amp; Registration Disclosure
            </p>
            <p className="mt-2 max-w-5xl">
              Valora Estates Advisory LLP is registered under MahaRERA (Reg. No. A51900038412) and GoaRERA (Reg. No. AGGO04241907). Project registrations: Villa Samudra (P52000048192), Casa Solana (PRGO03241982), The Worli Horizon (P51900051408), Dune Pavilion (P52000050814), Villa Miramar (PRGO06251104), and Villa Aurelia (P51800053920). All architectural renders, floor areas, dimensions, and guide prices shown are indicative and subject to statutory approvals and formal allotment agreements.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[#FAF9F6]/8 pt-6">
              <p>© 2026 Valora Estates. All rights reserved.</p>
              <div className="flex flex-wrap gap-6">
                <a href="#top" className="hover:text-[#FAF9F6] transition-colors">
                  Privacy Policy
                </a>
                <a href="#top" className="hover:text-[#FAF9F6] transition-colors">
                  Terms of Advisory
                </a>
                <a href="#vip-pass" className="hover:text-[#FAF9F6] transition-colors">
                  MahaRERA Portal Notice
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
