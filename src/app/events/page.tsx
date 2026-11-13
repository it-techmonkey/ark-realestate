import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { Calendar, Clock, MapPin, Play } from "lucide-react";
import { featuredEvents } from "@/data/featuredEvent";

const DEFAULT_EVENT_TZ = "Asia/Dubai";
const DEFAULT_EVENT_TZ_LABEL = "Dubai (UTC+4)";
const IMTIAZ_VIDEO_SRC = "/video/imtiaz%2001.mp4";
const IMTIAZ_WHATSAPP_URL = "https://wa.me/971556162589";

/** Noon in this zone — used so calendar day matches the listed date when formatting. */
const EVENT_DAY_REF_OFFSET: Partial<Record<string, string>> = {
  "Asia/Dubai": "+04:00",
  "Africa/Lagos": "+01:00",
  "America/Los_Angeles": "-08:00",
  "Australia/Melbourne": "+11:00",
  "Asia/Karachi": "+05:00",
  "Asia/Kolkata": "+05:30",
  "Europe/Amsterdam": "+01:00",
};

type EventListing = {
  title: string;
  dates: string[];
  scheduleSummary: string;
  location: string;
  excerpt: string;
  imageSrc: string;
  /** IANA timezone for date display; defaults to UAE. */
  timeZone?: string;
  /** Shown in the date strip, e.g. "Hyderabad (IST)". */
  timeZoneLabel?: string;
  /** Pill label above the title; defaults to "Local Event". */
  badge?: string;
  /** CSS object-position for the card image; defaults to "center". */
  imagePosition?: string;
  /** Portrait flyer: show the whole image (9:16, no cropping) instead of a cropped cover. */
  fullFlyer?: boolean;
};

/* Shared with the homepage popup carousel. */
const events: EventListing[] =
  featuredEvents.map((ev): EventListing => ({
    title: `${ev.title} - ${ev.subtitle}`,
    dates: [...ev.dates],
    scheduleSummary: ev.timeLabel,
    location: ev.venue,
    excerpt: `${ev.priceLine}. ${ev.highlights.join(". ")}.`,
    imageSrc: ev.imageSrc,
    badge: ev.eyebrow,
    timeZone: ev.timeZone,
    timeZoneLabel: ev.timeZoneLabel,
    fullFlyer: ev.fullFlyer,
  }));

function eventDayDate(isoDate: string, timeZone: string): Date {
  const offset = EVENT_DAY_REF_OFFSET[timeZone] ?? "+04:00";
  return new Date(`${isoDate}T12:00:00${offset}`);
}

function eventParts(isoDate: string, timeZone: string) {
  const d = eventDayDate(isoDate, timeZone);
  const o = { timeZone };
  return {
    weekdayShort: new Intl.DateTimeFormat("en-US", { ...o, weekday: "short" }).format(d),
    weekdayLong: new Intl.DateTimeFormat("en-US", { ...o, weekday: "long" }).format(d),
    dayNum: new Intl.DateTimeFormat("en-US", { ...o, day: "numeric" }).format(d),
    monthShort: new Intl.DateTimeFormat("en-US", { ...o, month: "short" }).format(d).toUpperCase(),
    monthLong: new Intl.DateTimeFormat("en-US", { ...o, month: "long" }).format(d),
    year: new Intl.DateTimeFormat("en-US", { ...o, year: "numeric" }).format(d),
  };
}

function formatDateRangeLabel(dates: string[], timeZone: string): string {
  if (dates.length === 0) return "";
  const parts = dates.map((iso) => eventParts(iso, timeZone));
  if (dates.length === 1) {
    const p = parts[0];
    return `${p.weekdayLong}, ${p.monthLong} ${p.dayNum}, ${p.year}`;
  }
  const a = parts[0];
  const b = parts[parts.length - 1];
  if (a.monthLong === b.monthLong && a.year === b.year) {
    return `${a.monthLong} ${a.dayNum}–${b.dayNum}, ${a.year}`;
  }
  return `${a.monthLong} ${a.dayNum}, ${a.year} – ${b.monthLong} ${b.dayNum}, ${b.year}`;
}

function EventDateStrip({
  dates,
  timeZone,
  timeZoneLabel,
}: {
  dates: string[];
  timeZone: string;
  timeZoneLabel: string;
}) {
  const years = [...new Set(dates.map((d) => eventParts(d, timeZone).year))];
  const yearLine = years.length === 1 ? years[0] : years.join(" · ");

  return (
    <div className="flex flex-wrap items-end gap-3 sm:gap-5">
      {dates.map((iso) => {
        const p = eventParts(iso, timeZone);
        return (
          <div key={iso} className="flex items-baseline gap-2 border-l-2 border-[#c9a84c]/60 pl-3">
            <span className="text-xs font-medium uppercase tracking-wide text-[#c9a84c]">
              {p.weekdayShort}
            </span>
            <span
              className="font-serif text-3xl font-light tabular-nums text-white/90"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {p.dayNum}
            </span>
            <span className="text-sm text-white/50">{p.monthShort}</span>
          </div>
        );
      })}
      <span className="w-full text-xs text-white/40 sm:w-auto sm:pl-1">
        {yearLine} · {timeZoneLabel}
      </span>
    </div>
  );
}

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <section className="border-b border-white/5 py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-20">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-gradient-to-r from-[#c9a84c] to-transparent" />
              <span className="text-[10px] font-light uppercase tracking-[5px] text-[#c9a84c]">
                Gatherings
              </span>
            </div>
            <h1
              className="mt-4 font-serif text-4xl font-light italic text-white/90 md:text-5xl lg:text-6xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Upcoming <span className="text-[#c9a84c]">Events</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/55 md:text-base">
              Discover upcoming property showcases across the UAE and beyond — reserve your place for curated sessions
              and on-ground advisory.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-white/10 py-12 md:py-16">
        <div className="mx-auto max-w-[1280px] px-6 md:px-20">
          <Reveal>
            <article className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] md:flex md:flex-row-reverse">
              <Link
                href={IMTIAZ_WHATSAPP_URL}
                className="group relative aspect-video w-full shrink-0 overflow-hidden bg-black md:w-[58%]"
                aria-label="Open WhatsApp chat for Imtiaz video"
              >
                <video
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                >
                  <source src={IMTIAZ_VIDEO_SRC} type="video/mp4" />
                </video>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-4 py-2 text-[10px] uppercase tracking-[3px] text-white/80 backdrop-blur-sm transition group-hover:border-[#c9a84c]/60 group-hover:text-[#fcf6ba]">
                    <Play size={14} fill="currentColor" aria-hidden />
                    Tap to WhatsApp
                  </div>
                </div>
              </Link>

              <div className="flex flex-1 flex-col justify-center gap-5 p-6 md:p-8 lg:p-10">
                <div className="w-fit rounded-full border border-[#c9a84c]/40 bg-[#c9a84c]/10 px-3 py-1 text-[10px] uppercase tracking-[2px] text-[#e2c779]">
                  Featured video
                </div>
                <div className="flex items-center gap-3 text-[#c9a84c]">
                  <Play size={16} fill="currentColor" aria-hidden />
                  <span className="text-[10px] uppercase tracking-[3px] text-white/45">
                    Imtiaz moment
                  </span>
                </div>
                <div>
                  <h2
                    className="font-serif text-xl font-medium leading-snug text-white/90 md:text-2xl"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    Imtiaz video highlight
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/55">
                    Added from <code className="text-white/75">public/video</code> and placed
                    into Events as a featured media block. Use controls to play the full clip.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1280px] space-y-10 px-6 md:px-20">
          {events.map((ev, i) => {
            const tz = ev.timeZone ?? DEFAULT_EVENT_TZ;
            const tzLabel = ev.timeZoneLabel ?? DEFAULT_EVENT_TZ_LABEL;
            const rangeLabel = formatDateRangeLabel(ev.dates, tz);
            const weekdayLine = ev.dates.map((iso) => eventParts(iso, tz).weekdayLong).join(", ");

            return (
              <Reveal key={ev.title} delayMs={i * 60}>
                <article className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] md:flex">
                  <div
                    className={
                      ev.fullFlyer
                        ? "relative mx-auto aspect-[9/16] w-full max-w-sm shrink-0 bg-black md:mx-0 md:w-[42%] md:max-w-md"
                        : "relative aspect-[5/3] w-full shrink-0 md:aspect-auto md:w-[42%] md:max-w-md"
                    }
                  >
                    <Image
                      src={ev.imageSrc}
                      alt={ev.title}
                      fill
                      className={ev.fullFlyer ? "object-contain" : "object-cover"}
                      style={{ objectPosition: ev.imagePosition ?? "center" }}
                      sizes="(max-width: 768px) 100vw, 360px"
                      priority={i === 0}
                      unoptimized
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-center gap-6 p-6 md:gap-7 md:p-8 lg:p-10">
                    <div className="w-fit rounded-full border border-[#c9a84c]/40 bg-[#c9a84c]/10 px-3 py-1 text-[10px] uppercase tracking-[2px] text-[#e2c779]">
                      {ev.badge ?? "Local Event"}
                    </div>
                    <EventDateStrip dates={ev.dates} timeZone={tz} timeZoneLabel={tzLabel} />

                    <div>
                      <h2
                        className="font-serif text-xl font-medium leading-snug text-white/90 md:text-2xl"
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        {ev.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-white/50">{ev.excerpt}</p>
                    </div>

                    <div className="space-y-4 border-t border-white/10 pt-5 text-sm">
                      <div className="flex gap-3">
                        <Calendar size={16} className="mt-0.5 shrink-0 text-[#c9a84c]" aria-hidden />
                        <div>
                          <p className="text-[11px] uppercase tracking-wide text-white/40">When</p>
                          <p className="mt-0.5 text-white/85">
                            {rangeLabel}
                            <span className="text-white/40"> · </span>
                            <span className="text-white/55">{weekdayLine}</span>
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Clock size={16} className="mt-0.5 shrink-0 text-[#c9a84c]" aria-hidden />
                        <div>
                          <p className="text-[11px] uppercase tracking-wide text-white/40">Hours</p>
                          <p className="mt-0.5 text-white/70">{ev.scheduleSummary}</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <MapPin size={16} className="mt-0.5 shrink-0 text-[#c9a84c]" aria-hidden />
                        <div>
                          <p className="text-[11px] uppercase tracking-wide text-white/40">Where</p>
                          <p className="mt-0.5 text-white/70">{ev.location}</p>
                        </div>
                      </div>
                    </div>

                    <Link
                      href="/#contact"
                      className="btn-magnetic inline-flex w-fit items-center gap-2 border border-[#c9a84c]/50 px-5 py-2.5 text-sm text-[#c9a84c] transition-colors hover:bg-[#c9a84c] hover:text-[#060606]"
                    >
                      Request invitation <span aria-hidden>→</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-t border-white/10 py-16 md:py-20">
        <Reveal>
          <div className="mx-auto max-w-lg px-6 text-center md:px-8">
            <h2
              className="font-serif text-2xl font-light italic text-white/90 md:text-3xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Host a private event with ARK Vision
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              Bespoke viewings and corporate hospitality for qualified buyers and partners.
            </p>
            <Link
              href="/#contact"
              className="btn-magnetic mt-8 inline-block bg-[#c9a84c] px-8 py-3 text-sm font-medium text-[#060606] hover:bg-[#fcf6ba]"
            >
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
