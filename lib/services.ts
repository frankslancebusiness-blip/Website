export type ServiceDetail = {
  slug: string;
  num: string;
  category: string;
  warrantyBadge?: string;
  title: string;
  shortDesc: string;
  image: string;
  overview: string;
  whyItComes: string[];
  signs: string[];
  treatmentDetails: { step: string; detail: string }[];
  whatToDo: { title: string; items: string[] }[];
};

export const services: ServiceDetail[] = [
  {
    slug: 'termite-control',
    num: '01',
    category: 'Wood & Structure',
    warrantyBadge: '3 Years Warranty',
    title: 'Termite control',
    shortDesc:
      'Backed by a 3-year warranty — drill-fill-seal termite barrier protection for your woodwork.',
    image: '/images/services/termite-control.jpg',
    overview:
      'Subterranean and drywood termites quietly damage wooden doors, cupboards, wardrobes, and structural timber long before visible holes appear. Our drill-fill-seal barrier method targets hidden colonies, protects your woodwork, and comes backed by a 3-year service warranty for termite control.',
    whyItComes: [
      'Damp walls, bathroom/kitchen plumbing leaks, and high soil moisture around the foundation.',
      'Direct soil-to-wood contact on door frames, skirting boards, or ground-floor wardrobes.',
      'Cracks in flooring, expansion joints, or unsealed utility pipe openings that let termites travel upward.',
      'Stored cardboard, damp paper, or untreated scrap timber left near walls or staircases.',
    ],
    signs: [
      'Narrow mud tubes running along walls, door frames, or bathroom corners.',
      'Wooden doors or cabinets that sound hollow when tapped or crumble easily.',
      'Discarded translucent wings near windowsills or lights after monsoon rains.',
      'Blistered paint or fine sawdust-like pellets near furniture joints.',
    ],
    treatmentDetails: [
      {
        step: '01 · Moisture & Woodwork Inspection',
        detail:
          'We inspect wall-to-floor junctions, door frames, kitchen cabinets, wardrobes, and damp areas to map active mud tubes and risk zones.',
      },
      {
        step: '02 · Precision Drill-Fill-Seal Barrier',
        detail:
          'Small discreet holes are drilled along perimeter skirting and affected woodwork, injected with termiticide solution to form a continuous protective barrier, and sealed neatly with matching filler.',
      },
      {
        step: '03 · Wood & Spot Treatment',
        detail:
          'Infested frames, hinges, and furniture joints receive targeted wood treatment to stop active feeding and prevent spread.',
      },
      {
        step: '04 · 3-Year Warranty & Follow-Up',
        detail:
          'Termite control treatments are backed by our 3-year service warranty. Our technician highlights moisture sources or unsealed gaps and explains post-treatment follow-up checks.',
      },
    ],
    whatToDo: [
      {
        title: 'What to do right now',
        items: [
          'Do not scrape off mud tubes or spray household aerosol sprays—this scatters the colony to other rooms.',
          'Move damp cardboard boxes, books, and clothing away from affected wardrobes.',
          'Book an inspection promptly before hollow damage spreads to adjacent furniture.',
        ],
      },
      {
        title: 'How to prevent termites returning',
        items: [
          'Fix leaking bathroom taps, sink traps, and exterior wall dampness quickly.',
          'Avoid storing firewood, cartons, or unused timber directly against exterior walls.',
          'Schedule periodic checks after the monsoon season, especially on ground-floor rooms.',
        ],
      },
    ],
  },
  {
    slug: 'cockroach-control',
    num: '02',
    category: 'Kitchen & Hygiene',
    title: 'Cockroach control',
    shortDesc: 'Targeted treatment for kitchens, bathrooms and hard-to-reach spaces.',
    image: '/images/services/cockroach-control.jpg',
    overview:
      'Cockroaches contaminate kitchen surfaces, utensils, and food storage while hiding deep inside hinges, drains, and appliance motors. We combine odourless gel baiting with targeted drain and crack treatment without emptying your entire kitchen.',
    whyItComes: [
      'Food crumbs, grease residue behind stoves, and uncovered leftovers overnight.',
      'Warm, moist hiding spots inside sink cabinets, refrigerator compressors, and microwave hinges.',
      'Entry through kitchen floor drains, bathroom traps, gaps under main doors, or grocery cartons.',
      'Damp clutter such as stored paper bags and cardboard under sinks.',
    ],
    signs: [
      'Seeing small nymphs or adults near sinks, gas stoves, or dish racks at night.',
      'Tiny dark pepper-like droppings inside cabinet hinges or drawer corners.',
      'Small dark-brown egg capsules (oothecae) tucked behind drawers or appliances.',
      'A faint musty odour inside closed pantry cabinets.',
    ],
    treatmentDetails: [
      {
        step: '01 · Kitchen & Drain Inspection',
        detail:
          'We check cabinet hinges, sink plumbing, appliance backs, and utility drains to identify harborage points.',
      },
      {
        step: '02 · Odourless Gel Baiting',
        detail:
          'Pinpoint drops of low-odour gel bait are placed inside hinges, drawer channels, and cracks—attracting cockroaches back to their harbourage for colony-level control.',
      },
      {
        step: '03 · Residual Crack & Drain Treatment',
        detail:
          'Floor traps, drain outlets, and exterior wall crevices are treated to block incoming movement from plumbing lines.',
      },
      {
        step: '04 · Hygiene & Sealing Tips',
        detail:
          'We point out sink gaps and carton habits so treated zones stay clear over time.',
      },
    ],
    whatToDo: [
      {
        title: 'What to do before & after service',
        items: [
          'Keep open food, fruits, and drinking water covered during treatment.',
          'Do not wipe away the small gel bait dots placed inside hinges and corners—they continue working for weeks.',
          'Avoid harsh floor cleaners directly on treated perimeter cracks for 48 hours.',
        ],
      },
      {
        title: 'Daily prevention habits',
        items: [
          'Wipe kitchen counters dry at night and empty wet garbage bins daily.',
          'Seal gaps around sink drain pipes and fit mesh strainers on floor drains.',
          'Unpack grocery delivery cartons outside rather than storing cardboard under the sink.',
        ],
      },
    ],
  },
  {
    slug: 'bed-bug-treatment',
    num: '03',
    category: 'Bedroom & Upholstery',
    title: 'Bed bug treatment',
    shortDesc: 'A considered approach to restoring comfort to your bedrooms.',
    image: '/images/services/bed-bug-treatment.jpg',
    overview:
      'Bed bugs hide inside mattress seams, wooden bed joints, headboards, and switchboards, coming out at night to feed. Because eggs are resistant to quick surface sprays, effective control requires thorough crevice treatment and planned follow-up.',
    whyItComes: [
      'Hitchhiking home inside travel luggage, backpacks, or clothing after hotel or train journeys.',
      'Bringing in second-hand wooden beds, sofas, or mattresses without inspection.',
      'Spreading through shared apartment walls, electrical conduits, or laundry rooms.',
      'Clutter beside beds giving bugs undisturbed hiding crevices close to sleeping areas.',
    ],
    signs: [
      'Itchy red bite marks appearing in small lines or clusters after sleeping.',
      'Tiny rust-coloured blood spots on bedsheets or pillowcases.',
      'Dark ink-like specks, shed skins, or tiny white eggs tucked inside mattress piping and bed slats.',
      'Live flat reddish-brown bugs in headboard joints or sofa seams.',
    ],
    treatmentDetails: [
      {
        step: '01 · Seam & Furniture Inspection',
        detail:
          'We inspect mattress piping, box springs, bed frames, curtains, bedside tables, and wall sockets.',
      },
      {
        step: '02 · Deep Crevice & Joint Application',
        detail:
          'Targeted residual treatment is applied carefully to bed joints, mattress seams, sofa folds, and wall cracks where bed bugs hide during the day.',
      },
      {
        step: '03 · Scheduled Follow-Up Visit',
        detail:
          'A planned second visit targets any newly hatched nymphs to break the complete life cycle.',
      },
      {
        step: '04 · Safe Re-Entry Guidance',
        detail:
          'Our technician advises on airing out the room and washing linens safely before sleeping.',
      },
    ],
    whatToDo: [
      {
        title: 'What to do right away',
        items: [
          'Wash all bedsheets, pillowcases, and curtains in hot water (60°C where fabric allows) and dry on high heat or strong sunlight.',
          'Do not shift infested mattresses or pillows into other bedrooms—this spreads bed bugs across the home.',
          'Declutter items stored under the bed into sealed plastic bags before treatment.',
        ],
      },
      {
        title: 'Preventing future hitchhikers',
        items: [
          'Inspect hotel mattress corners and keep luggage on racks rather than beds or carpets while travelling.',
          'Vacuum luggage seams and wash travel clothes immediately after returning home.',
          'Inspect pre-owned furniture thoroughly before bringing it indoors.',
        ],
      },
    ],
  },
  {
    slug: 'ant-control',
    num: '04',
    category: 'Crawling Pests',
    title: 'Ant control',
    shortDesc: 'Find the source and manage unwanted ant activity at its root.',
    image: '/images/services/ant-control.jpg',
    overview:
      'Killing visible trailing ants with surface sprays only splits colonies and pushes them to pop up elsewhere. We locate nesting trails and use targeted baiting and perimeter barriers to stop infestations at the colony level.',
    whyItComes: [
      'Tiny sweet or oily food residues on countertops, dining tables, or honey/sugar jars.',
      'Outdoor soil nests along garden pavers, window sills, and cracked exterior mortar.',
      'Warm weather or heavy rain driving outdoor colonies indoors in search of shelter and food.',
      'Moisture around sinks, potted indoor plants, and bathroom tiles.',
    ],
    signs: [
      'Long marching trails along kitchen counters, window frames, or baseboards.',
      'Small piles of fine sand or soil pushed up between floor tiles or outdoor pavers.',
      'Winged ants emerging indoors near windows or light fixtures.',
    ],
    treatmentDetails: [
      {
        step: '01 · Trail & Nest Tracking',
        detail:
          'We follow ant trails back to wall cracks, window frames, or garden perimeter entry points.',
      },
      {
        step: '02 · Colony-Targeted Gel Baiting',
        detail:
          'Worker ants carry slow-acting bait back to the nest, addressing the hidden queen and colony rather than just surface foragers.',
      },
      {
        step: '03 · Exterior Perimeter Barrier',
        detail:
          'Window sills, balcony edges, and external wall cracks receive targeted barrier care to stop new trails entering.',
      },
    ],
    whatToDo: [
      {
        title: 'Do’s & don’ts during treatment',
        items: [
          'Do not spray household repellents over bait points—ants must feed on and carry the bait back to the nest.',
          'Keep sugar, sweets, and honey jars tightly sealed and wipe sticky spills immediately.',
          'Seal hairline gaps along window frames and granite backsplash joints with silicone.',
        ],
      },
    ],
  },
  {
    slug: 'rodent-control',
    num: '05',
    category: 'Rat & Rodent Proofing',
    title: 'Rat & rodent control',
    shortDesc: 'Inspection-led rat and mouse control to secure your home and stores.',
    image: '/images/services/rodent-control.jpg',
    overview:
      'Rats and mice chew electrical wiring, contaminate food stores, and carry germs into kitchens, false ceilings, and warehouses. Our approach traces how rodents enter your building and combines safe containment with proofing advice.',
    whyItComes: [
      'Gaps under exterior doors, broken drain grates, or unsealed AC and plumbing pipe sleeves.',
      'Accessible pet food, open rice/grain bags, or uncovered outdoor waste bins.',
      'Overhanging tree branches touching roofs or terrace walls providing easy pathways.',
      'Cluttered storerooms, false ceilings, and utility shafts offering quiet nesting cover.',
    ],
    signs: [
      'Scratching or scurrying sounds inside false ceilings, lofts, or behind cabinets at night.',
      'Dark spindle-shaped droppings near wall edges, gas lines, or pantry shelves.',
      'Gnaw marks on food packets, wooden doors, or electrical cables.',
      'Greasy rub marks along baseboards and repeated travel pathways.',
    ],
    treatmentDetails: [
      {
        step: '01 · Entry Point & Runway Mapping',
        detail:
          'We inspect perimeter walls, drainage vents, false ceilings, and kitchen gaps to locate entry routes and nesting zones.',
      },
      {
        step: '02 · Tamper-Resistant Baiting & Trapping',
        detail:
          'Lockable bait stations, mechanical traps, or glue boards are placed strategically along confirmed runways—out of reach of children and pets.',
      },
      {
        step: '03 · Structural Proofing Recommendations',
        detail:
          'We mark every pipe gap, door sweep, and vent opening that needs mesh or cement sealing so new rats stay out.',
      },
      {
        step: '04 · Monitoring & Clearance Check',
        detail:
          'Follow-up checks confirm activity has stopped and stations remain effective.',
      },
    ],
    whatToDo: [
      {
        title: 'What to do immediately',
        items: [
          'Store grains, pet food, and snacks in airtight metal, glass, or heavy-duty plastic containers.',
          'Clean up spilled food and wipe away droppings wearing gloves and a mask.',
          'Avoid leaving loose open poison pellets in reach of pets or children.',
        ],
      },
      {
        title: 'Long-term rat & rodent proofing',
        items: [
          'Install metal door sweeps under main and utility doors.',
          'Seal AC pipe holes and plumbing wall gaps with steel wool and cement/sealant.',
          'Trim tree branches away from balconies, roofs, and compound walls.',
        ],
      },
    ],
  },
  {
    slug: 'mosquito-control',
    num: '06',
    category: 'Vector Control',
    title: 'Mosquito control',
    shortDesc: 'Reduce mosquito activity around your home and outdoor spaces.',
    image: '/images/services/mosquito-control.jpg',
    overview:
      'Mosquitoes breed rapidly in small pockets of stagnant water and rest in shaded indoor corners, gardens, and balconies. We combine resting-zone treatment with breeding-site checks to reduce adult activity and larvae.',
    whyItComes: [
      'Stagnant water in flowerpot saucers, AC drip trays, terrace puddles, or uncovered drums.',
      'Overgrown garden shrubs, shaded balcony plants, and damp corners where adults rest by day.',
      'Open doors and unscreened windows during dusk and early morning hours.',
      'Blocked rainwater gutters or outdoor containers holding water after rain.',
    ],
    signs: [
      'Frequent bites indoors during evening or early morning hours.',
      'Mosquitoes resting behind curtains, under beds, or inside bathrooms.',
      'Visible wriggling larvae in stagnant flowerpot trays, sumps, or terrace water.',
    ],
    treatmentDetails: [
      {
        step: '01 · Breeding Source Audit',
        detail:
          'We check balconies, terraces, garden pots, drains, and water storage spots to pinpoint breeding locations.',
      },
      {
        step: '02 · Resting-Zone & Wall Treatment',
        detail:
          'Residual or targeted fogging/misting is applied to outdoor foliage, boundary walls, shaded corners, and entryways.',
      },
      {
        step: '03 · Larvicidal Care for Stagnant Spots',
        detail:
          'Non-potable stagnant drains or water collections that cannot be emptied receive appropriate larval treatment.',
      },
      {
        step: '04 · Perimeter Reduction Plan',
        detail:
          'We advise on recurring intervals during peak humid and monsoon months.',
      },
    ],
    whatToDo: [
      {
        title: 'Weekly home checklist',
        items: [
          'Empty and scrub flowerpot plates, birdbaths, cooler trays, and AC drain buckets once a week.',
          'Keep overhead water tanks, sumps, and buckets tightly covered with lids.',
          'Clear blocked terrace rainwater outlets and trim dense shrubs near windows.',
        ],
      },
      {
        title: 'During & after treatment',
        items: [
          'Fit fine mesh screens on bedroom and kitchen windows.',
          'Keep doors closed around dusk when mosquito flight activity peaks.',
        ],
      },
    ],
  },
  {
    slug: 'bee-control',
    num: '07',
    category: 'Stinging Insects',
    title: 'Bee removal & hive control',
    shortDesc: 'Safe, controlled hive removal for balconies, eaves, and gardens.',
    image: '/images/services/bee-control.jpg',
    overview:
      'Honeybee and wasp hives built on apartment balconies, window sunshades, water tanks, or garden trees pose a serious sting risk to children, elderly residents, and pets. Our trained technicians use protective gear and planned evening timing to remove hives safely.',
    whyItComes: [
      'Sheltered ledges under balcony ceilings, AC outdoor units, sunshades, and roof eaves.',
      'Flowering terrace plants, fruit trees, and open sugary waste attracting scout bees.',
      'Quiet, undisturbed compound trees, overhead tank rooms, or loft corners.',
      'Seasonal swarming when growing colonies split to establish a new nest.',
    ],
    signs: [
      'Visible comb or paper-like hive forming under balcony slabs, window grills, or trees.',
      'Steady flight traffic of bees or wasps hovering around one roof edge or wall vent.',
      'Audible buzzing near false ceilings, shutter boxes, or parapet corners.',
    ],
    treatmentDetails: [
      {
        step: '01 · Hive Size & Access Assessment',
        detail:
          'We inspect the exact height, species, and surrounding foot-traffic area to plan safe protective access.',
      },
      {
        step: '02 · Scheduled Evening Safe Removal',
        detail:
          'Work is timed when flight activity settles; technicians wear full protective suits and safely clear or relocate the hive while keeping residents indoors.',
      },
      {
        step: '03 · Residue Cleaning & Repellent Finish',
        detail:
          'Honeycomb residue and pheromone scent marks are cleaned off the ledge so scout bees are discouraged from rebuilding in the same spot.',
      },
    ],
    whatToDo: [
      {
        title: 'Safety steps right now',
        items: [
          'Keep windows and balcony doors closed near the hive and keep children and pets indoors.',
          'Never throw water, smoke, stones, or household sprays at an active hive—disturbed bees defend aggressively.',
          'Call a trained team so the full comb and scent trail are cleared safely.',
        ],
      },
    ],
  },
  {
    slug: 'spider-control',
    num: '08',
    category: 'Webs & Corners',
    title: 'Spider control',
    shortDesc: 'Targeted web clearing and perimeter care for cleaner rooms and balconies.',
    image: '/images/services/spider-control.jpg',
    overview:
      'Spiders spin persistent webs across high ceilings, balconies, window grills, and storerooms whenever small flying insects gather indoors. We remove active webs and apply discreet corner and exterior perimeter treatment to reduce re-nesting.',
    whyItComes: [
      'Bright outdoor porch and balcony lights attracting tiny moths, gnats, and flies that spiders feed on.',
      'Unscreened windows, ventilator louvers, and gaps around sliding balcony doors.',
      'Rarely disturbed ceiling corners, utility shafts, car parking areas, and storeroom racks.',
      'Lush balcony creepers and exterior greenery touching window frames.',
    ],
    signs: [
      'Repeated cobwebs in ceiling angles, behind curtains, and around light fixtures.',
      'Small white silk egg sacs tucked under outdoor furniture, window frames, or eaves.',
      'Spiders hiding behind wall frames, shoe racks, or garden pots.',
    ],
    treatmentDetails: [
      {
        step: '01 · High-Reach Web & Egg Sac Removal',
        detail:
          'Existing cobwebs and egg sacs are cleared from ceiling corners, grills, eaves, and veranda beams.',
      },
      {
        step: '02 · Corner & Perimeter Barrier Care',
        detail:
          'Low-odour residual application along window frames, eaves, vents, and baseboards discourages new webs from forming.',
      },
      {
        step: '03 · Prey-Insect Reduction Advice',
        detail:
          'We recommend mesh checks and warm-light adjustments so fewer flying insects draw spiders to your doorways.',
      },
    ],
    whatToDo: [
      {
        title: 'How to reduce cobwebs naturally',
        items: [
          'Keep balcony and porch lights switched off when not needed, or switch to warm-spectrum bulbs that attract fewer bugs.',
          'Seal gaps around exhaust fans, utility vents, and sliding door channels.',
          'Vacuum behind wardrobes, shoe racks, and outdoor chairs monthly.',
        ],
      },
    ],
  },
  {
    slug: 'snake-control',
    num: '09',
    category: 'Perimeter Safety',
    title: 'Snake removal & control',
    shortDesc: 'Prompt rescue response and perimeter repellent barriers for compounds.',
    image: '/images/services/snake-control.jpg',
    overview:
      'Flooding, monsoon rains, overgrown vacant plots, and rodent trails can push snakes into residential compounds, garages, and garden areas. We support urgent sighting clearance alongside perimeter repellent treatment and habitat cleanup guidance.',
    whyItComes: [
      'Presence of rats, frogs, or lizards around compound walls that attract snakes hunting for prey.',
      'Overgrown grass, stacked bricks, coconut husks, or scrap wood offering cool daytime hiding spots.',
      'Gaps under main compound gates, open stormwater drains, and adjoining vacant land.',
      'Heavy rain or summer heat driving snakes toward shaded verandas and motor rooms.',
    ],
    signs: [
      'Direct sighting in gardens, car porches, staircase corners, or shoe racks.',
      'Shed dry snake skins near boundary walls, water sumps, or storerooms.',
      'Smooth winding tracks across sandy garden soil or dusty garage floors.',
    ],
    treatmentDetails: [
      {
        step: '01 · Safe Capture & Area Clearance',
        detail:
          'For active sightings, keep a safe watch from a distance while our responders handle containment and safe relocation away from residential areas.',
      },
      {
        step: '02 · Perimeter Repellent Granules & Barrier',
        detail:
          'Approved perimeter snake-repellent granules and barrier applications are laid along compound walls, gate lines, and garden borders.',
      },
      {
        step: '03 · Prey & Shelter Elimination',
        detail:
          'Because snakes follow rodents and frogs, we inspect for rat burrows, drain gaps, and debris piles to remove the root attraction.',
      },
    ],
    whatToDo: [
      {
        title: 'If you spot a snake right now',
        items: [
          'Stay at least 6–8 feet back, keep children and pets inside, and watch the snake from a safe distance without trying to hit or corner it.',
          'Wear closed shoes and use a torch when walking in gardens or garages after dark.',
          'Clear tall weeds, stacked pots, and scrap piles along boundary walls, and fit fine mesh on open drain outlets.',
        ],
      },
    ],
  },
  {
    slug: 'centipede-control',
    num: '10',
    category: 'Damp & Drain Pests',
    title: 'Centipede control',
    shortDesc: 'Drain, damp-zone, and exterior crack care to stop centipedes indoors.',
    image: '/images/services/centipede-control.jpg',
    overview:
      'Centipedes thrive in damp soil, wet bathrooms, utility drains, and dark crevices under flowerpots—and can deliver painful bites if stepped on barefoot. We target moisture-zone entry points and treat perimeter cracks and drain traps.',
    whyItComes: [
      'Damp bathroom floors, leaky utility wash areas, and unsealed floor drain traps.',
      'Wet leaf litter, mulch, and damp potted plants placed directly against exterior walls.',
      'Heavy rains pushing soil-dwelling centipedes indoors under main doors and patio gaps.',
      'Other small insects like silverfish or cockroaches inside drains providing a food source.',
    ],
    signs: [
      'Fast-moving multi-legged centipedes emerging from bathroom drains or under door mats at night.',
      'Sightings in ground-floor utility rooms, damp shoe cabinets, or garden verandas after rain.',
      'Damp grout lines or hairline wall cracks near floor level.',
    ],
    treatmentDetails: [
      {
        step: '01 · Damp & Entry-Zone Inspection',
        detail:
          'We check ground-floor doors, bathroom floor traps, utility balconies, and garden perimeter walls.',
      },
      {
        step: '02 · Drain, Crack & Perimeter Barrier',
        detail:
          'Residual treatment is applied around door thresholds, exterior foundation walls, potted-plant bases, and non-potable drain surrounds.',
      },
      {
        step: '03 · Prey Reduction & Drying Guidance',
        detail:
          'Controlling co-existing drain insects and fixing damp leaks helps prevent repeat entry.',
      },
    ],
    whatToDo: [
      {
        title: 'Keeping bathrooms & doorways clear',
        items: [
          'Fit tight-sealing floor drain covers and rubber door sweeps on ground-floor doors.',
          'Elevate flowerpots on stands so water does not pool directly against house walls.',
          'Keep bathrooms dry after use, fix dripping taps, and shake out floor mats and shoes before wearing.',
        ],
      },
    ],
  },
  {
    slug: 'caterpillar-control',
    num: '11',
    category: 'Garden & Foliage',
    title: 'Caterpillar control',
    shortDesc: 'Targeted care for garden trees, creepers, and hairy caterpillars.',
    image: '/images/services/caterpillar-control.jpg',
    overview:
      'Seasonal hairy caterpillars and leaf-eating larvae multiply quickly on neem trees, mango trees, hibiscus, and compound creepers—falling onto balconies, walls, and play areas where contact can cause skin irritation and rashes.',
    whyItComes: [
      'Seasonal moths and butterflies laying egg clusters on tender garden leaves after rains.',
      'Overhanging compound trees, creepers, and balcony planters touching exterior walls.',
      'Porch lights at night attracting adult moths that lay eggs on nearby foliage.',
    ],
    signs: [
      'Chewed leaves, stripped stems, or silk webbing on garden plants and boundary trees.',
      'Clusters of hairy caterpillars crawling up compound walls, pillars, or balcony grills.',
      'Tiny dark green droppings on veranda floors underneath potted plants or tree branches.',
    ],
    treatmentDetails: [
      {
        step: '01 · Foliage & Trunk Inspection',
        detail:
          'We inspect affected shrubs, balcony pots, compound trees, and adjacent boundary walls for larval clusters.',
      },
      {
        step: '02 · Targeted Foliar & Trunk Banding Care',
        detail:
          'Responsible foliar spraying and trunk-barrier treatment control active caterpillars while taking care around household plants and pets.',
      },
      {
        step: '03 · Wall & Patio Barrier Protection',
        detail:
          'Exterior ledges and compound walls receive perimeter protection to stop caterpillars migrating onto verandas and laundry areas.',
      },
    ],
    whatToDo: [
      {
        title: 'Safe handling & prevention',
        items: [
          'Never touch hairy caterpillars with bare hands—wear thick gloves or sweep gently using a long-handled brush.',
          'Prune heavily infested branches touching compound walls or clotheslines and dispose of cuttings in sealed bags.',
          'Inspect undersides of terrace and balcony leaves weekly during seasonal weather changes.',
        ],
      },
    ],
  },
  {
    slug: 'general-pest-management',
    num: '12',
    category: 'Whole Home Care',
    title: 'General pest management',
    shortDesc: 'Ongoing, practical care for a broad range of common household pests.',
    image: '/images/services/general-pest-management.jpg',
    overview:
      'Designed as comprehensive preventive care for homes and apartments, our General Pest Management covers common crawling insects—including cockroaches, ants, silverfish, and spiders—keeping your entire living space protected year-round.',
    whyItComes: [
      'Seasonal humidity and temperature shifts bringing insects indoors for shelter.',
      'Daily household foot traffic, deliveries, and open balconies or utility areas.',
      'Untreated bathroom drains, wardrobes, and storerooms accumulating dust and dampness.',
    ],
    signs: [
      'Occasional cockroaches or ants appearing in kitchens and wash areas.',
      'Silverfish spotted inside bookshelves, wardrobes, or cardboard boxes.',
      'Cobwebs and spiders gathering around balconies, ceiling corners, and storerooms.',
    ],
    treatmentDetails: [
      {
        step: '01 · Whole-Home Walkthrough',
        detail:
          'We assess the kitchen, bathrooms, bedrooms, utility balcony, and exterior doorways.',
      },
      {
        step: '02 · Multi-Method Care',
        detail:
          'Combines kitchen gel baiting with targeted perimeter and drain applications tailored to your home.',
      },
      {
        step: '03 · Quarterly or Annual Maintenance',
        detail:
          'Optional scheduled visits keep pest pressure low across summer and monsoon seasons.',
      },
    ],
    whatToDo: [
      {
        title: 'Keeping your home protected',
        items: [
          'Declutter storerooms and keep cardboard cartons off damp floors.',
          'Keep kitchen and bathroom sink drains covered with fine strainers.',
          'Schedule preventive visits every 3–6 months before pest populations build up.',
        ],
      },
    ],
  },
  {
    slug: 'commercial-pest-management',
    num: '13',
    category: 'Business & IPM',
    title: 'Commercial pest management',
    shortDesc: 'Discreet, tailored pest management for offices, kitchens, and warehouses.',
    image: '/images/services/commercial-pest-management.jpg',
    overview:
      'Restaurants, offices, warehouses, clinics, and retail spaces need reliable pest control without disrupting customers or operations. We build scheduled IPM (Integrated Pest Management) plans with clear service logs and discreet timings.',
    whyItComes: [
      'High daily footfall, incoming supply cartons, and frequent loading-bay deliveries.',
      'Commercial kitchens, pantries, grease traps, and continuous warm equipment areas.',
      'Large storage racks, false ceilings, and shared building utility shafts.',
    ],
    signs: [
      'Pest sightings by staff or customers in dining, pantry, or storage zones.',
      'Damaged stock packaging or gnaw marks in warehouse cartons.',
      'Increased drain flies or cockroaches near commercial dishwashing and prep stations.',
    ],
    treatmentDetails: [
      {
        step: '01 · Facility Risk Audit',
        detail:
          'We map prep zones, receiving docks, storage racks, restrooms, and waste-holding rooms.',
      },
      {
        step: '02 · Off-Hours Discreet Service',
        detail:
          'Scheduled treatments happen outside peak business or dining hours with minimal disruption.',
      },
      {
        step: '03 · Monitoring & Service Documentation',
        detail:
          'Bait stations, sticky monitors, and clear visit reports help your team track trends and maintain hygiene standards.',
      },
    ],
    whatToDo: [
      {
        title: 'Best practices for commercial teams',
        items: [
          'Inspect incoming vendor cartons at the receiving dock before moving stock inside.',
          'Maintain strict nightly deep-cleaning around prep tables, grease traps, and waste areas.',
          'Log any staff sighting immediately so technicians can target that zone on priority.',
        ],
      },
    ],
  },
  {
    slug: 'pre-construction-protection',
    num: '14',
    category: 'New Construction',
    title: 'Pre-construction protection',
    shortDesc: 'Plan ahead with stage-wise pre-construction anti-termite treatment.',
    image: '/images/services/pre-construction-protection.jpg',
    overview:
      'Protecting a new building during construction is far easier and more thorough than drilling finished floors later. We apply stage-by-stage anti-termite soil treatment from excavation through plinth filling so your structure starts protected.',
    whyItComes: [
      'Subterranean termites live naturally in soil beneath almost every building plot.',
      'Once concrete slabs and flooring are laid, untreated soil lets termites climb unseen through expansion joints and plumbing ducts.',
      'Wood debris or roots left inside foundation trenches attract colonies directly under the building.',
    ],
    signs: [
      'Because subterranean colonies live underground, there are rarely surface signs during excavation—making preventive barrier treatment essential before flooring is poured.',
    ],
    treatmentDetails: [
      {
        step: '01 · Foundation Trench & Bottom Treatment',
        detail:
          'Excavated foundation pits, column bases, and side walls are treated before concrete footing work.',
      },
      {
        step: '02 · Refill Earth & Plinth Level Barrier',
        detail:
          'Backfilled soil along masonry walls and compacted earth beneath the ground floor slab receive uniform termiticide coverage.',
      },
      {
        step: '03 · External Perimeter Apron',
        detail:
          'Once exterior walls are complete, a protective soil barrier is created around the outer building perimeter.',
      },
    ],
    whatToDo: [
      {
        title: 'Checklist for homeowners & builders',
        items: [
          'Remove all scrap wood, bamboo shuttering, and tree roots from trenches before backfilling.',
          'Coordinate treatment stages with your civil engineer before plinth concrete is poured.',
          'Keep construction debris away from the treated perimeter apron.',
        ],
      },
    ],
  },
  {
    slug: 'post-construction-care',
    num: '15',
    category: 'Finished Property',
    title: 'Post-construction care',
    shortDesc: 'Low-visibility anti-termite and pest care for finished homes and villas.',
    image: '/images/services/post-construction-care.jpg',
    overview:
      'Ideal for newly completed homes, renovated apartments, or established properties that did not receive pre-construction protection. We protect existing tiles, marble, modular kitchens, and woodwork cleanly with minimal drilling visibility.',
    whyItComes: [
      'Buildings constructed without stage-wise soil anti-termite treatment.',
      'New interior woodwork, modular kitchens, and false ceilings installed over unsealed wall junctions.',
      'Surrounding garden landscaping or damp boundary walls adjoining the building.',
    ],
    signs: [
      'Mud trails emerging from tile grout lines, skirting edges, or electrical switchboards.',
      'Early termite or wood-borer dust around newly installed doors or wardrobes.',
      'Pests entering finished homes through unscreened balconies or utility shafts.',
    ],
    treatmentDetails: [
      {
        step: '01 · Non-Destructive Interior Assessment',
        detail:
          'We evaluate tiles, wooden skirting, modular cabinets, and outer walls to plan low-visibility treatment points.',
      },
      {
        step: '02 · Clean Perimeter & Woodwork Care',
        detail:
          'Discrete micro-drilling along tile edges, doorframe bases, and perimeter walls seals off sub-floor entry routes cleanly.',
      },
      {
        step: '03 · Whole-Property Handover Guidance',
        detail:
          'Practical tips for keeping newly furnished interiors protected season after season.',
      },
    ],
    whatToDo: [
      {
        title: 'Before & after moving in',
        items: [
          'Schedule post-construction anti-termite and general pest care before heavy furniture is fixed in place.',
          'Ensure bathroom tile grouting and kitchen sink silicone seals are watertight.',
          'Book an annual visual inspection for ground-floor woodwork and exterior walls.',
        ],
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return services.find((s) => s.slug === slug);
}
