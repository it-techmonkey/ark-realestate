/**
 * Featured events shown in the homepage popup carousel.
 *
 * Single source of truth: the events page renders these same objects as its
 * cards, so popup and listing can never drift apart. Update the
 * details here and both surfaces follow.
 */
export type FeaturedEvent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  /** ISO date, used by the events page date strip. */
  date: string;
  /** All event days, used by the events page date strip. */
  dates: string[];
  dateLabel: string;
  timeLabel: string;
  venue: string;
  priceLine: string;
  highlights: string[];
  imageSrc: string;
  ctaHref: string;
  /** IANA timezone for the events page date strip; defaults to Dubai there. */
  timeZone?: string;
  timeZoneLabel?: string;
  /** Events page: show the whole portrait flyer (9:16) instead of a cropped cover. */
  fullFlyer?: boolean;
};

export const featuredEvents: FeaturedEvent[] = [
  {
    eyebrow: "International Event",
    title: "Dubai Property Show — Melbourne",
    subtitle: "2 Days Event Only",
    date: "2026-11-28",
    dates: ["2026-11-28", "2026-11-29"],
    dateLabel: "Saturday & Sunday, 28–29 November 2026",
    timeLabel: "10:00 AM to 8:00 PM",
    venue: "Venue to be announced, Melbourne, Australia",
    priceLine: "Apartments from AUD 300,000 · Townhouses from AUD 1M",
    highlights: [
      "Monthly payments from AUD 744 for apartments and AUD 990 for townhouses",
      "Flexible payment plans, 8% discount, 4% DLD waiver and 0.25% monthly payments",
      "Golden Visa opportunities",
    ],
    imageSrc: "/Events/melbourne-november-2026.jpeg",
    ctaHref: "/#contact",
    timeZone: "Australia/Melbourne",
    timeZoneLabel: "Melbourne (AEDT)",
    fullFlyer: true,
  },
  {
    eyebrow: "International Event",
    title: "Dubai Property Expo — Lahore",
    subtitle: "2 Days Event Only",
    date: "2026-11-28",
    dates: ["2026-11-28", "2026-11-29"],
    dateLabel: "Saturday & Sunday, 28–29 November 2026",
    timeLabel: "10:00 AM to 8:00 PM",
    venue: "Venue to be announced, Lahore, Pakistan",
    priceLine: "Apartments from PKR 5 Cr · Townhouses from PKR 10 Cr",
    highlights: [
      "Monthly payments from PKR 1.5 lakh for apartments and PKR 9 lakh for townhouses",
      "8% discount, 4% DLD waiver and 0.25% monthly payments",
      "Flexible payment plans and Golden Visa opportunities",
    ],
    imageSrc: "/Events/lahore-november-2026.jpeg",
    ctaHref: "/#contact",
    timeZone: "Asia/Karachi",
    timeZoneLabel: "Lahore (PKT)",
    fullFlyer: true,
  },
  {
    eyebrow: "International Event",
    title: "Dubai Property Expo — Karachi",
    subtitle: "Multi-Developer Event · 2 Days Only",
    date: "2026-12-05",
    dates: ["2026-12-05", "2026-12-06"],
    dateLabel: "Saturday & Sunday, 5–6 December 2026",
    timeLabel: "10:00 AM to 8:00 PM",
    venue: "Karachi Marriott Hotel, Karachi, Pakistan",
    priceLine: "Apartments from PKR 5 crore · Townhouses from PKR 10 crore",
    highlights: [
      "Monthly payments of PKR 1.5 lakh for apartments and PKR 9 lakh for townhouses",
      "8% discount, 4% DLD waiver and 0.25% monthly payments",
      "Flexible payment plans and a flight to Dubai with every event booking",
    ],
    imageSrc: "/Events/karachi-december-2026.png",
    ctaHref: "/#contact",
    timeZone: "Asia/Karachi",
    timeZoneLabel: "Karachi (PKT)",
    fullFlyer: true,
  },
];
