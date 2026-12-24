export type LocationServiceGroup = {
  id: string;
  num: string;
  title: string;
  pestOption: string;
  serviceSlug?: string;
  items: { label: string; city: string }[];
};

const ALL_TEN_CITIES = [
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

const EIGHT_CITIES = [
  'Chennai',
  'Bangalore',
  'Hyderabad',
  'Coimbatore',
  'Mumbai',
  'Delhi',
  'Pune',
  'Kochi',
] as const;

function buildItems(prefix: string, cities: readonly string[]) {
  return cities.map((city) => ({
    label: `${prefix} in ${city}`,
    city,
  }));
}

export const LOCATION_SERVICE_GROUPS: LocationServiceGroup[] = [
  {
    id: 'cockroach-control',
    num: '01',
    title: 'Cockroach Control Services',
    pestOption: 'Cockroaches',
    serviceSlug: 'cockroach-control',
    items: buildItems('Cockroach Control Services', ALL_TEN_CITIES),
  },
  {
    id: 'rodent-control',
    num: '02',
    title: 'Rat & Rodent Control Services',
    pestOption: 'Rats & Rodents',
    serviceSlug: 'rodent-control',
    items: buildItems('Rat & Rodent Control Services', ALL_TEN_CITIES),
  },
  {
    id: 'snake-removal',
    num: '03',
    title: 'Snake Removal & Control Services',
    pestOption: 'Snakes',
    serviceSlug: 'snake-control',
    items: buildItems('Snake Removal Services', ALL_TEN_CITIES),
  },
  {
    id: 'spider-control',
    num: '04',
    title: 'Spider Control Services',
    pestOption: 'Spiders',
    serviceSlug: 'spider-control',
    items: buildItems('Spider Control Services', ALL_TEN_CITIES),
  },
  {
    id: 'termite-control',
    num: '05',
    title: 'Termite Control Services',
    pestOption: 'Termites',
    serviceSlug: 'termite-control',
    items: buildItems('Termite Control Services', ALL_TEN_CITIES),
  },
  {
    id: 'weed-control',
    num: '06',
    title: 'Weed Control Services',
    pestOption: 'Weed Control',
    items: buildItems('Weed Control Services', EIGHT_CITIES),
  },
  {
    id: 'bed-bug-treatment',
    num: '07',
    title: 'Bed Bug Treatment Services',
    pestOption: 'Bed bugs',
    serviceSlug: 'bed-bug-treatment',
    items: buildItems('Bed Bug Treatment Services', ALL_TEN_CITIES),
  },
  {
    id: 'mosquito-control',
    num: '08',
    title: 'Mosquito Control Services',
    pestOption: 'Mosquitoes',
    serviceSlug: 'mosquito-control',
    items: buildItems('Mosquito Control Services', ALL_TEN_CITIES),
  },
  {
    id: 'ant-control',
    num: '09',
    title: 'Ant Control Services',
    pestOption: 'Ants',
    serviceSlug: 'ant-control',
    items: buildItems('Ant Control Services', ALL_TEN_CITIES),
  },
  {
    id: 'general-pest-management',
    num: '10',
    title: 'General Pest Management Services',
    pestOption: 'Other',
    serviceSlug: 'general-pest-management',
    items: buildItems('General Pest Management Services', ALL_TEN_CITIES),
  },
  {
    id: 'commercial-pest-management',
    num: '11',
    title: 'Commercial Pest Management Services',
    pestOption: 'Commercial Pest Control',
    serviceSlug: 'commercial-pest-management',
    items: buildItems('Commercial Pest Management Services', EIGHT_CITIES),
  },
  {
    id: 'pre-construction-protection',
    num: '12',
    title: 'Pre-Construction Anti-Termite Protection',
    pestOption: 'Termites',
    serviceSlug: 'pre-construction-protection',
    items: buildItems('Pre-Construction Anti-Termite Treatment', EIGHT_CITIES),
  },
  {
    id: 'post-construction-care',
    num: '13',
    title: 'Post-Construction Pest Control Care',
    pestOption: 'Termites',
    serviceSlug: 'post-construction-care',
    items: buildItems('Post-Construction Pest Control Care', EIGHT_CITIES),
  },
  {
    id: 'bee-control',
    num: '14',
    title: 'Bee Removal & Hive Control Services',
    pestOption: 'Bees & Wasps',
    serviceSlug: 'bee-control',
    items: buildItems('Bee Removal Services', ALL_TEN_CITIES),
  },
  {
    id: 'centipede-control',
    num: '15',
    title: 'Centipede Control Services',
    pestOption: 'Centipedes',
    serviceSlug: 'centipede-control',
    items: buildItems('Centipede Control Services', ALL_TEN_CITIES),
  },
  {
    id: 'caterpillar-control',
    num: '16',
    title: 'Caterpillar Control Services',
    pestOption: 'Caterpillars',
    serviceSlug: 'caterpillar-control',
    items: buildItems('Caterpillar Control Services', ALL_TEN_CITIES),
  },
];
