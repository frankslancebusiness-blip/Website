import type { Metadata } from 'next';
import { ThemePreviewer } from '../components/ThemePreviewer';
import { getSiteUrl, SITE } from '../lib/site';
import './globals.css';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE.name} | Pest Control Across Chennai, Tamil Nadu & India`,
    template: `%s | ${SITE.name}`,
  },
  description:
    'Rajuu Pest Control Services (Mugappair West, Chennai) provides residential and commercial termite, cockroach, bed bug, mosquito, and rodent control across every city, district, and state in India.',
  keywords: [
    'Rajuu Pest Control Services',
    'pest control Mugappair West',
    'pest control Chennai',
    'pest control near me Chennai',
    'pest control Anna Nagar',
    'pest control Ambattur',
    'pest control Porur',
    'pest control Velachery',
    'pest control OMR Chennai',
    'pest control Tamil Nadu',
    'pest control services India',
    'termite control Chennai',
    'warranty termite treatment Chennai',
    'pre construction anti termite treatment',
    'post construction termite control',
    'cockroach control Chennai',
    'cockroach gel treatment Chennai',
    'bed bug treatment Chennai',
    'mosquito control Chennai',
    'rodent control Chennai',
    'ant control services Chennai',
    'rat control Chennai',
    'bee removal services Chennai',
    'snake removal services Chennai',
    'spider control services Chennai',
    'centipede control Chennai',
    'caterpillar control Chennai',
    'weed control services India',
    'child safe pest control Chennai',
    'pet friendly pest control Chennai',
    'commercial pest control Chennai',
    'pest control Bangalore Hyderabad Coimbatore Mumbai Delhi Pune Kochi Hosur Madurai',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: SITE.name,
    title: `${SITE.name} | Safe Home... Healthy Life...`,
    description:
      'Reliable residential and commercial pest control services in Mugappair West and across Chennai.',
    images: [
      {
        url: '/images/about-office.jpg',
        width: 1461,
        height: 1076,
        alt: `${SITE.name} in Mugappair West, Chennai`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | Pest Control in Chennai`,
    description:
      'Termite, cockroach, bed bug, mosquito, and rodent control in Mugappair West, Chennai.',
    images: ['/images/about-office.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {children}
        <ThemePreviewer />
      </body>
    </html>
  );
}
