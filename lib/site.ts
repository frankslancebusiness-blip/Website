export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    return process.env.NODE_ENV === 'development'
      ? 'http://localhost:3000'
      : 'https://rajuupestcontrol.in';
  }
  return raw.replace(/\/+$/, '');
}

export const POPULAR_CITIES = [
  'Chennai',
  'Bangalore',
  'Hyderabad',
  'Coimbatore',
  'Mumbai',
  'Delhi',
  'Pune',
  'Kochi',
  'Hosur',
  'Madurai',
] as const;

export const SERVICE_AREAS = [
  'Mugappair West',
  'Mugappair East',
  'Anna Nagar',
  'Ambattur',
  'Korattur',
  'Nolambur',
  'Padi',
  'Koyambedu',
  'Maduravoyal',
  'Porur',
  'T. Nagar',
  'Adyar',
  'Velachery',
  'Tambaram',
  'OMR',
  'ECR',
  'Guindy',
  'Chennai',
  'Coimbatore',
  'Madurai',
  'Tiruchirappalli',
  'Salem',
  'Tirunelveli',
  'Erode',
  'Vellore',
  'Thoothukudi',
  'Thanjavur',
  'Hosur',
  'Nagercoil',
  'Tiruppur',
  'Kanchipuram',
  'Cuddalore',
  'Tamil Nadu',
  'Bengaluru',
  'Hyderabad',
  'Vijayawada',
  'Visakhapatnam',
  'Kochi',
  'Thiruvananthapuram',
  'Mumbai',
  'Pune',
  'Delhi NCR',
  'Noida',
  'Gurugram',
  'Ahmedabad',
  'Surat',
  'Kolkata',
  'Jaipur',
  'India',
] as const;

export const SITE = {
  name: 'Rajuu Pest Control Services',
  shortName: 'RAJUU',
  tagline: 'PEST CONTROL SERVICES',
  slogan: 'Safe Home... Healthy Life...',
  phoneDisplay: '+91 - 9791032252',
  phoneHref: 'tel:+919791032252',
  whatsappNumber: '919791032252',
  whatsappHref:
    'https://wa.me/919791032252?text=Hello%2C%20I%27d%20like%20to%20request%20a%20pest%20inspection.',
  whatsappTeamHref:
    'https://wa.me/919791032252?text=Hello%2C%20I%27d%20like%20to%20talk%20to%20your%20team%20about%20pest%20control%20services.',
  email: 'rajuupestcontrol@gmail.com',
  emailHref: 'mailto:rajuupestcontrol@gmail.com',
  address: 'No. 7/404, Mugappair West, Chennai - 600 037',
  hours: 'Mon – Sat · 9:00 AM – 7:00 PM',
} as const;

export const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
      'https://www.instagram.com/rajuuenterprises?utm_source=qr&bqrl=MTZzMWwzMDc1aDlyNA%3D%3D',
  },
  {
    label: 'Facebook',
    href:
      process.env.NEXT_PUBLIC_FACEBOOK_URL ||
      'https://www.facebook.com/people/Rajuu-Enterprises/61555549543435/?ref=1',
  },
] as const;

export const HOME_NAV_LINKS = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Locations', '#locations'],
  ['Why Rajuu', '#why'],
  ['Contact', '#contact'],
] as const;

export const INDUSTRIES = [
  'Restaurants',
  'Hotels',
  'Offices',
  'Healthcare',
  'Warehouses',
  'Retail',
  'Education',
  'Commercial buildings',
] as const;

export const WHY_ITEMS = [
  [
    '01',
    'People-first professionals',
    'Experienced technicians who listen before recommending.',
  ],
  [
    '02',
    'Plans with purpose',
    'Treatment tailored to the pest, property and situation.',
  ],
  [
    '03',
    'Clear, transparent pricing',
    'Understand the proposed service before you decide.',
  ],
  [
    '04',
    'Scheduling that suits you',
    'Convenient appointments planned around your day.',
  ],
  [
    '05',
    '3-year termite warranty',
    'Written 3-year warranty provided exclusively for termite control treatments.',
  ],
  [
    '06',
    'Responsible by design',
    'Practical care guided by your space and environment.',
  ],
] as const;

export const PROCESS_STEPS = [
  [
    '01',
    'Tell us what’s happening',
    'Share a few details about the property and pest concern.',
  ],
  [
    '02',
    'Choose a convenient time',
    'We’ll arrange an inspection that works for you.',
  ],
  [
    '03',
    'Get a considered plan',
    'Your technician will explain the options and next steps.',
  ],
  [
    '04',
    'Let us take care of it',
    'Once you’re happy to proceed, we’ll complete the service.',
  ],
] as const;

export const FAQS = [
  [
    'Are your treatments safe for children, elderly family members, and pets?',
    'Yes. We carefully select pest-control products and follow recommended application procedures to minimize unnecessary exposure. Our technicians also provide clear instructions on pets, sensitive household areas, ventilation, and re-entry times.',
  ],
  [
    'How does pest control treatment work?',
    'We begin by understanding your concern and inspecting the affected areas. Your technician will explain suitable treatment options before any work begins.',
  ],
  [
    'How long does the treatment take?',
    'Timing depends on the size of the property and the pest concern. We’ll share an estimate after learning more about your space.',
  ],
  [
    'Do I need to leave my home during treatment?',
    'That depends on the treatment plan. Your technician will explain any preparation or access guidance before your appointment.',
  ],
  [
    'How can I prepare my property?',
    'Preparation varies by service. We’ll provide clear, practical instructions when your inspection is scheduled.',
  ],
  [
    'Do you offer residential and commercial services?',
    'Yes. We work with homeowners and a range of commercial properties, with plans tailored to the space.',
  ],
  [
    'How can I request an inspection?',
    'Use the enquiry form below, or reach us on WhatsApp. Our team will follow up to arrange a convenient time.',
  ],
] as const;

export function unsplashPhoto(id: string, width = 1300): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
}
