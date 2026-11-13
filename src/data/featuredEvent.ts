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
    title: "Dubai Property Showcase — Lagos, Nigeria",
    subtitle: "Multideveloper Event · 2 Days Only",
    date: "2026-11-13",
    dates: ["2026-11-13", "2026-11-14"],
    dateLabel: "Friday & Saturday, 13–14 November 2026",
    timeLabel: "10:00 AM to 8:00 PM",
    venue: "Lagos Marriott Hotel, Ikeja, Lagos, Nigeria",
    priceLine: "Apartments USD 185,000 onwards · Townhouses USD 780,000 onwards",
    highlights: [
      "Invest and get a UAE Golden Visa",
      "Free Dubai trip vouchers",
      "Danube, Binghatti, EMAAR and AZIZI under one roof",
      "7-year payment plan, 4% DLD waiver, 0.25% monthly EMI and up to 8% discount",
    ],
    imageSrc: "/Events/lagos-november-2026.jpeg",
    ctaHref: "/#contact",
    timeZone: "Africa/Lagos",
    timeZoneLabel: "Lagos (WAT)",
    fullFlyer: true,
  },
  {
    eyebrow: "Local Event",
    title: "Dubai Property Expo — Abu Dhabi",
    subtitle: "Multideveloper Event · 1 Day Only",
    date: "2026-11-14",
    dates: ["2026-11-14"],
    dateLabel: "Saturday, 14 November 2026",
    timeLabel: "10:00 AM to 8:00 PM",
    venue: "Le Royal Méridien, Abu Dhabi, United Arab Emirates",
    priceLine: "Apartments from AED 650,000 · Townhouses from AED 1.2M",
    highlights: [
      "EMAAR, SOBHA, AZIZI, Object 1, IMTIAZ, DAMAC, Danube and Reportage",
      "8% discount, 4% DLD waiver and 0.25% monthly payments",
      "Food and beverages, valet parking and spin-the-wheel prizes",
    ],
    imageSrc: "/Events/abu-dhabi-november-2026.jpeg",
    ctaHref: "/#contact",
    timeZone: "Asia/Dubai",
    timeZoneLabel: "Abu Dhabi (UTC+4)",
    fullFlyer: true,
  },
  {
    eyebrow: "International Event",
    title: "SOBHA Realty UAE Real Estate Showcase — San Jose",
    subtitle: "2 Days Event Only",
    date: "2026-11-14",
    dates: ["2026-11-14", "2026-11-15"],
    dateLabel: "Saturday & Sunday, 14–15 November 2026",
    timeLabel: "10:00 AM onwards",
    venue: "DoubleTree by Hilton, 2050 Gateway Pl, San Jose, CA 95110, United States",
    priceLine: "Apartments from USD 330,000 · 4 BR townhouses from USD 1.1M",
    highlights: [
      "An exclusive UAE real estate showcase by SOBHA Realty",
      "4% DLD waiver",
      "Payment plan: 20% during construction and 80% on keys",
    ],
    imageSrc: "/Events/san-jose-sobha-november-2026.jpeg",
    ctaHref: "/#contact",
    timeZone: "America/Los_Angeles",
    timeZoneLabel: "San Jose (PST)",
    fullFlyer: true,
  },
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
];
