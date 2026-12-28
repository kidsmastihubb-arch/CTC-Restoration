export interface ServiceInfo {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  cardImage: string;
  cardAlt: string;
  heroImage: string;
  heroAlt: string;
  intro: (city: string, regionContext: string) => string;
  problems: { title: string; body: string }[];
  process: { title: string; body: string }[];
  serviceSchema: string;
}

export interface CityInfo {
  slug: string;
  name: string;
  county: string;
  context: string;
  neighborhoods: string;
  image: string;
  imageAlt: string;
}

export const SERVICES: ServiceInfo[] = [
  {
    slug: 'water-damage-restoration',
    name: 'Water Damage Restoration',
    shortName: 'Water Damage Restoration',
    tagline: 'Full recovery from leaks, floods, and plumbing failures.',
    cardImage:
      'https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cardAlt: 'Water damage restoration work inside a property',
    heroImage:
      'https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroAlt: 'Water damage restoration professional at work inside an Arizona property',
    intro: (city) =>
      `When water damage strikes a property in ${city}, the clock starts immediately. Moisture soaks into drywall, subfloors, and framing within hours, and the longer it sits, the more extensive the restoration becomes. CTC Restoration provides water damage restoration for homes and businesses in ${city}, beginning with a phone call to understand what happened at your property.`,
    problems: [
      {
        title: 'Plumbing failures',
        body: 'Burst supply lines, failed water heaters, and broken fixture connections release water quickly and often in places you cannot see, such as inside cabinets and wall cavities.',
      },
      {
        title: 'Appliance overflows',
        body: 'Washing machine hoses, dishwashers, and refrigerator ice maker lines can fail without warning, releasing water across floors and into surrounding rooms.',
      },
      {
        title: 'Roof and ceiling leaks',
        body: 'Water entering through a damaged roof or around flashing travels downward, staining ceilings and soaking insulation before it becomes visible inside the room.',
      },
      {
        title: 'Hidden moisture',
        body: 'Water that looks cleaned up on the surface can remain trapped under flooring and behind baseboards, leading to warping, odors, and mold if not properly dried.',
      },
    ],
    process: [
      {
        title: 'Assessment',
        body: 'The affected areas are evaluated to determine how far water traveled and which materials absorbed moisture, looking beyond the obvious wet spots.',
      },
      {
        title: 'Water removal',
        body: 'Standing water is extracted from floors, carpets, and hard surfaces to stop it from spreading into dry, unaffected areas of the property.',
      },
      {
        title: 'Drying',
        body: 'Drying equipment and moisture monitoring bring wet materials back to acceptable levels, preventing secondary damage and mold growth.',
      },
      {
        title: 'Cleanup and repair',
        body: 'Damaged materials are cleaned, removed, or replaced, moving the property back toward its pre-damage condition.',
      },
    ],
    serviceSchema: 'Water Damage Restoration',
  },
  {
    slug: 'water-removal',
    name: 'Water Removal',
    shortName: 'Water Removal',
    tagline: 'Fast extraction of standing water from floors and surfaces.',
    cardImage:
      'https://images.pexels.com/photos/38325/vacuum-cleaner-carpet-cleaner-housework-housekeeping-38325.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cardAlt: 'Water extraction equipment on wet carpet',
    heroImage:
      'https://images.pexels.com/photos/38325/vacuum-cleaner-carpet-cleaner-housework-housekeeping-38325.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroAlt: 'Standing water being extracted from a wet carpet in an Arizona home',
    intro: (city) =>
      `Standing water is the most urgent part of any water damage event. In ${city}, water that sits for even a day can seep through floor coverings into the subfloor and wick up walls. Water removal is the first, most time-critical step: extract the water, then deal with everything the water touched. Call CTC Restoration and we will discuss the water removal your ${city} property needs.`,
    problems: [
      {
        title: 'Deep saturation',
        body: 'Water pools in the lowest points of a room and soaks downward through carpet, padding, and seams in hard flooring until it reaches the subfloor.',
      },
      {
        title: 'Spreading moisture',
        body: 'Unextracted water does not stay put. It migrates along floor joists and wall bases, expanding the damaged area with every hour that passes.',
      },
      {
        title: 'Contaminated water',
        body: 'Water from drains, appliances, or outdoors may carry debris and contaminants that require careful removal and sanitizing of affected surfaces.',
      },
    ],
    process: [
      {
        title: 'Locate the water',
        body: 'Water collects in low spots and hidden cavities. We identify where it pooled and where it traveled before extraction begins.',
      },
      {
        title: 'Extract standing water',
        body: 'Extraction equipment removes pooled water from floors and pulls trapped moisture out of carpet and padding.',
      },
      {
        title: 'Check what is underneath',
        body: 'Surface water is only part of the problem. We check padding, subflooring, and wall bases for moisture that extraction alone cannot reach.',
      },
      {
        title: 'Hand off to drying',
        body: 'Once the bulk water is gone, structural drying brings remaining moisture levels down before repairs are made.',
      },
    ],
    serviceSchema: 'Water Removal',
  },
  {
    slug: 'water-extraction',
    name: 'Water Extraction',
    shortName: 'Water Extraction',
    tagline: 'Powerful removal of trapped moisture from carpets and flooring.',
    cardImage:
      'https://images.pexels.com/photos/28447774/pexels-photo-28447774.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cardAlt: 'Property affected by water requiring professional extraction',
    heroImage:
      'https://images.pexels.com/photos/28447774/pexels-photo-28447774.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroAlt: 'Flooded Arizona property needing professional water extraction',
    intro: (city) =>
      `Water extraction goes deeper than mopping up what you can see. Professional extraction pulls water out of carpet padding, cracks in tile, and the seams of wood flooring, which is what ordinary shop vacuums leave behind. For ${city} properties, CTC Restoration provides water extraction as part of a complete response to water damage. Call us to discuss what your floors need.`,
    problems: [
      {
        title: 'Water trapped in padding',
        body: 'Carpet padding acts like a sponge. Without strong extraction, padding stays wet long after the carpet surface feels dry to the touch.',
      },
      {
        title: 'Seamed and glued flooring',
        body: 'Wood and laminate floors trap water at seams and edges. Extraction reduces how much moisture works into the material itself.',
      },
      {
        title: 'Weight of standing water',
        body: 'Large volumes of water, such as from a burst supply line, need professional extraction equipment rather than household tools.',
      },
    ],
    process: [
      {
        title: 'Evaluate the flooring',
        body: 'Carpet, pad, wood, and tile each hold water differently, so the extraction approach is matched to the flooring type.',
      },
      {
        title: 'Extract surface and trapped water',
        body: 'Heavy-duty extraction removes both the visible water and the moisture trapped below the surface layer.',
      },
      {
        title: 'Reduce drying time',
        body: 'Thorough extraction dramatically shortens the drying phase, which limits total damage and repair costs.',
      },
      {
        title: 'Confirm with moisture readings',
        body: 'Moisture checks confirm how much water remains before the drying phase is planned.',
      },
    ],
    serviceSchema: 'Water Extraction',
  },
  {
    slug: 'structural-drying',
    name: 'Structural Drying',
    shortName: 'Structural Drying',
    tagline: 'Drying walls, floors, and framing to prevent lasting damage.',
    cardImage:
      'https://images.pexels.com/photos/36035072/pexels-photo-36035072.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cardAlt: 'Interior room being dried and restored after water damage',
    heroImage:
      'https://images.pexels.com/photos/36035072/pexels-photo-36035072.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroAlt: 'Structural drying equipment set up inside a room under restoration',
    intro: (city) =>
      `After the standing water is gone, the structure itself is still wet. Studs, subfloors, drywall, and insulation hold moisture that surface fans cannot fix. Structural drying in ${city} means measured, monitored drying of the building materials themselves — the step that decides whether a property recovers cleanly or develops hidden problems later. CTC Restoration handles structural drying for ${city} properties; call to discuss yours.`,
    problems: [
      {
        title: 'Moisture inside wall cavities',
        body: 'Wet insulation and framing inside walls stay damp for weeks without directed drying, creating conditions for mold and decay.',
      },
      {
        title: 'Warped subfloors',
        body: 'Subflooring that dries slowly and unevenly can buckle and swell, causing floors above to loosen and creak.',
      },
      {
        title: 'Mold-friendly conditions',
        body: 'Building materials held above roughly 60 percent relative humidity for more than a couple of days become a growth risk.',
      },
    ],
    process: [
      {
        title: 'Map the moisture',
        body: 'Moisture readings identify which structural materials are wet and how deeply, so drying is aimed at the right places.',
      },
      {
        title: 'Set up drying equipment',
        body: 'Air movers and dehumidifiers are positioned to pull moisture out of materials and capture it from the air.',
      },
      {
        title: 'Monitor daily progress',
        body: 'Readings are taken as drying progresses so equipment can be adjusted and no cavity is left damp behind finished surfaces.',
      },
      {
        title: 'Verify dry standards',
        body: 'Drying is complete when materials reach moisture levels consistent with their dry, pre-damage state — not just when they feel dry.',
      },
    ],
    serviceSchema: 'Structural Drying',
  },
  {
    slug: 'water-damage-cleanup',
    name: 'Water Damage Cleanup',
    shortName: 'Water Damage Cleanup',
    tagline: 'Cleaning and sanitizing after leaks, overflows, and floods.',
    cardImage:
      'https://images.pexels.com/photos/36050822/pexels-photo-36050822.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cardAlt: 'Damaged wall surface being cleaned up after water damage',
    heroImage:
      'https://images.pexels.com/photos/36050822/pexels-photo-36050822.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroAlt: 'Water-damaged wall and surfaces being cleaned during restoration',
    intro: (city) =>
      `Water damage leaves more than wet materials behind. Debris, stains, odors, and contaminants all need to be cleaned up before a property feels like home again. CTC Restoration provides water damage cleanup for ${city} homes and businesses — clearing out what the water left behind and preparing the space for drying and repairs. Call to discuss the cleanup your property needs.`,
    problems: [
      {
        title: 'Debris and damaged materials',
        body: 'Swollen baseboards, delaminated flooring, and ruined belongings need to be sorted and removed before restoration can proceed.',
      },
      {
        title: 'Stains and residues',
        body: 'Water leaves mineral deposits, dye transfer, and residue on floors, walls, and fixtures that require proper cleaning to remove.',
      },
      {
        title: 'Odors',
        body: 'Damp materials quickly develop musty odors. Cleanup targets the source of the smell rather than masking it.',
      },
    ],
    process: [
      {
        title: 'Sort and remove',
        body: 'Damaged materials and debris are identified and removed to clear the space for cleaning and drying.',
      },
      {
        title: 'Clean and sanitize',
        body: 'Surfaces that the water touched are cleaned and sanitized, with particular attention to areas affected by gray or unsanitary water.',
      },
      {
        title: 'Treat odors at the source',
        body: 'Deodorizing addresses the damp materials and hidden moisture that cause musty smells, not just the air in the room.',
      },
      {
        title: 'Prepare for restoration',
        body: 'Once cleanup is complete, the space is ready for structural drying and repair work.',
      },
    ],
    serviceSchema: 'Water Damage Cleanup',
  },
  {
    slug: 'flood-damage-cleanup',
    name: 'Flood Damage Cleanup',
    shortName: 'Flood Damage Cleanup',
    tagline: 'Recovery after storms, flash floods, and rising water.',
    cardImage:
      'https://images.pexels.com/photos/28447806/pexels-photo-28447806.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cardAlt: 'Flood defenses around a property after heavy rain',
    heroImage:
      'https://images.pexels.com/photos/28447806/pexels-photo-28447806.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroAlt: 'Arizona property protected by flood barriers during heavy rainfall',
    intro: (city) =>
      `Flooding hits differently than a plumbing leak. Storm water enters in volume, carries soil and debris, and affects everything at floor level and above it. In ${city}, monsoon storms and flash floods can push water into homes and businesses with little warning. CTC Restoration provides flood damage cleanup in ${city}, from clearing out the water and debris through drying and sanitizing the affected areas. Call to talk through what your property needs.`,
    problems: [
      {
        title: 'Widespread floor-level damage',
        body: 'Floodwater affects every room it reaches, soaking carpets, baseboards, cabinetry, and anything stored on or near the floor.',
      },
      {
        title: 'Contaminated floodwater',
        body: 'Water that has traveled over ground picks up soil, chemicals, and bacteria, so flood cleanup always includes sanitizing.',
      },
      {
        title: 'Multiple damaged systems',
        body: 'Flooding can affect flooring, walls, electrical, and HVAC components at the same time, requiring a coordinated cleanup plan.',
      },
    ],
    process: [
      {
        title: 'Assess the flood impact',
        body: 'The extent of floodwater intrusion is mapped, including how far it traveled and which materials it contaminated.',
      },
      {
        title: 'Remove water and debris',
        body: 'Floodwater, mud, silt, and damaged materials are removed from the property.',
      },
      {
        title: 'Sanitize affected areas',
        body: 'Surfaces contacted by floodwater are cleaned and sanitized to address contamination the water carried in.',
      },
      {
        title: 'Dry and document',
        body: 'The structure is dried with monitored equipment, with the damage and recovery documented for your records.',
      },
    ],
    serviceSchema: 'Flood Damage Cleanup',
  },
  {
    slug: 'water-damage-repair',
    name: 'Water Damage Repair',
    shortName: 'Water Damage Repair',
    tagline: 'Repairing and replacing materials the water destroyed.',
    cardImage:
      'https://images.pexels.com/photos/16863840/pexels-photo-16863840.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cardAlt: 'Damaged interior room in need of water damage repair',
    heroImage:
      'https://images.pexels.com/photos/16863840/pexels-photo-16863840.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroAlt: 'Damaged interior surfaces requiring water damage repair work',
    intro: (city) =>
      `Once the water is out and the structure is dry, the visible work begins: repairing what the water damaged. That can mean replacing sections of drywall, reinstalling baseboards and trim, laying new flooring, or repainting ceilings. CTC Restoration provides water damage repair for ${city} properties, working from a clear scope that we discuss with you directly. Call to talk through the repairs your property needs.`,
    problems: [
      {
        title: 'Swollen and stained drywall',
        body: 'Drywall that has wicked up water softens, swells, and stains, and affected sections typically need to be cut out and replaced.',
      },
      {
        title: 'Ruined flooring',
        body: 'Warped hardwood, delaminated laminate, and waterlogged carpet often cannot be saved and need to be replaced.',
      },
      {
        title: 'Damaged trim and cabinetry',
        body: 'Baseboards, door casings, and cabinet bases absorb water at their lowest edges and show damage first.',
      },
    ],
    process: [
      {
        title: 'Define the repair scope',
        body: 'Repairs are scoped once materials are dry, so the work covers everything the water damaged and nothing it did not.',
      },
      {
        title: 'Remove damaged materials',
        body: 'Compromised drywall, flooring, and trim are removed cleanly to prepare the space for new materials.',
      },
      {
        title: 'Rebuild and finish',
        body: 'New materials are installed, finished, and matched to the surrounding surfaces.',
      },
      {
        title: 'Final walkthrough',
        body: 'The completed repairs are reviewed with you to confirm the property is back in pre-damage condition.',
      },
    ],
    serviceSchema: 'Water Damage Repair',
  },
  {
    slug: 'ceiling-water-damage-repair',
    name: 'Ceiling Water Damage Repair',
    shortName: 'Ceiling Water Damage Repair',
    tagline: 'Fixing stained, sagging, and damaged ceilings.',
    cardImage:
      'https://images.pexels.com/photos/4030028/pexels-photo-4030028.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cardAlt: 'Room interior with ceiling damage under repair',
    heroImage:
      'https://images.pexels.com/photos/4030028/pexels-photo-4030028.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroAlt: 'Interior ceiling and room undergoing water damage repair',
    intro: (city) =>
      `Ceiling damage is one of the most visible signs of water trouble, and one of the most important to take seriously. A stained or sagging ceiling in a ${city} property means water is — or was — pooling above the drywall, often from a roof leak, an upstairs bathroom, or an attic AC unit. CTC Restoration provides ceiling water damage repair in ${city}, from addressing the source of the leak to repairing and refinishing the ceiling itself.`,
    problems: [
      {
        title: 'Brown stains and discoloration',
        body: 'Water traveling through attic insulation and framing leaves stains that spread each time the leak is active.',
      },
      {
        title: 'Sagging drywall',
        body: 'Ceiling drywall that has absorbed enough water can sag and eventually fail, making prompt repair a safety issue, not just a cosmetic one.',
      },
      {
        title: 'Insulation damage above',
        body: 'Wet insulation loses effectiveness and holds moisture against the ceiling, so repair often includes the materials above the drywall.',
      },
    ],
    process: [
      {
        title: 'Find and stop the source',
        body: 'The leak feeding the ceiling damage is identified so repairs are not ruined by the next storm or plumbing cycle.',
      },
      {
        title: 'Remove damaged ceiling material',
        body: 'Sagging and stained drywall sections are removed, along with any wet insulation above them.',
      },
      {
        title: 'Dry the cavity',
        body: 'The space above the ceiling is dried before new materials close it up.',
      },
      {
        title: 'Install and refinish',
        body: 'New drywall is installed, textured, and finished to match the rest of the ceiling.',
      },
    ],
    serviceSchema: 'Ceiling Water Damage Repair',
  },
  {
    slug: 'wall-water-damage-restoration',
    name: 'Wall Water Damage Restoration',
    shortName: 'Wall Water Damage Restoration',
    tagline: 'Drying and restoring water-damaged walls the right way.',
    cardImage:
      'https://images.pexels.com/photos/36050822/pexels-photo-36050822.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cardAlt: 'Damaged wall surface with peeling paint under restoration',
    heroImage:
      'https://images.pexels.com/photos/36050822/pexels-photo-36050822.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroAlt: 'Wall with water damage and peeling paint undergoing restoration',
    intro: (city) =>
      `Walls hide most of the damage a leak does. Water runs down inside the cavity, soaks the bottom of the insulation, and leaves the painted surface looking fine until the paint bubbles or the baseboard stains. Wall water damage restoration in ${city} means opening up, drying, and rebuilding the wall properly instead of covering over damp materials. CTC Restoration handles wall water damage restoration for ${city} properties — call to discuss what your walls need.`,
    problems: [
      {
        title: 'Bubbling paint and staining',
        body: 'Paint and wall coverings show water damage first — bubbling, peeling, or staining along and above baseboards.',
      },
      {
        title: 'Wet insulation and framing',
        body: 'Inside the cavity, insulation holds moisture against the drywall and studs, which can lead to mold and deterioration.',
      },
      {
        title: 'Damage behind fixtures',
        body: 'Walls around showers, sinks, and washing machines hide leaks that damage the wall from behind the surface.',
      },
    ],
    process: [
      {
        title: 'Inspect behind the surface',
        body: 'Moisture readings and, where needed, small openings reveal what the wall cavity actually looks like.',
      },
      {
        title: 'Dry or remove wet materials',
        body: 'Wall cavities are dried with directed airflow, and materials that cannot be saved are removed.',
      },
      {
        title: 'Treat and sanitize',
        body: 'Cavity surfaces are treated as needed, particularly where the water came from drains or outdoors.',
      },
      {
        title: 'Rebuild the wall',
        body: 'New insulation, drywall, and finish restore the wall to match the surrounding surfaces.',
      },
    ],
    serviceSchema: 'Wall Water Damage Restoration',
  },
  {
    slug: 'basement-water-removal',
    name: 'Basement Water Removal',
    shortName: 'Basement Water Removal',
    tagline: 'Clearing water from the lowest level of your property.',
    cardImage:
      'https://images.pexels.com/photos/17654210/pexels-photo-17654210.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cardAlt: 'Lower-level property affected by standing floodwater',
    heroImage:
      'https://images.pexels.com/photos/17654210/pexels-photo-17654210.jpeg?auto=compress&cs=tinysrgb&w=1600',
    heroAlt: 'Lower level of a property affected by standing water needing removal',
    intro: (city) =>
      `Gravity sends every drop of water to the lowest space in a property, which is why lower levels and sunken rooms flood first during plumbing failures and storm events. In ${city}, water that reaches a lower level needs prompt, thorough removal — it is the space where water collects, hides, and does the most damage to stored belongings and structural materials. CTC Restoration provides basement water removal in ${city}; call to discuss your situation.`,
    problems: [
      {
        title: 'Water pooling at the lowest point',
        body: 'Lower levels collect water from every source above them, so even a modest leak can become a significant standing-water problem.',
      },
      {
        title: 'Soaked stored belongings',
        body: 'Boxes, furniture, and keepsakes stored at the lowest level take the brunt of any flooding event.',
      },
      {
        title: 'Moisture migrating upward',
        body: 'Damp lower-level materials feed moisture into the floors and walls above if the water is not fully removed and dried.',
      },
    ],
    process: [
      {
        title: 'Assess the space',
        body: 'The water source, depth, and affected materials are evaluated before removal begins.',
      },
      {
        title: 'Pump and extract',
        body: 'Standing water is pumped and extracted out, including water that has pooled in hidden low spots.',
      },
      {
        title: 'Dry walls and floors',
        body: 'Drying equipment removes moisture trapped in concrete, flooring, and walls below grade.',
      },
      {
        title: 'Sanitize and deodorize',
        body: 'The space is cleaned and deodorized so it is ready to be used for storage or living space again.',
      },
    ],
    serviceSchema: 'Basement Water Removal',
  },
];

export const CITIES: CityInfo[] = [
  {
    slug: 'phoenix-az',
    name: 'Phoenix',
    county: 'Maricopa County',
    context:
      'Phoenix is the capital of Arizona and the center of the Valley of the Sun, a sprawling desert metro where monsoon storms, AC condensate overflows, and slab-level plumbing leaks are the most common water damage culprits.',
    neighborhoods:
      'Downtown Phoenix, Arcadia, Biltmore, Ahwatukee, Maryvale, Desert Ridge, North Mountain, and Encanto',
    image:
      'https://images.pexels.com/photos/15708056/pexels-photo-15708056.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Aerial view of the Phoenix, Arizona metro area in the Sonoran Desert',
  },
  {
    slug: 'scottsdale-az',
    name: 'Scottsdale',
    county: 'Maricopa County',
    context:
      'Scottsdale stretches from the McDowell Sonoran Preserve through Old Town, mixing desert estates, golf course communities, and mid-century homes where irrigation line breaks and roof leaks during monsoon season drive most water damage calls.',
    neighborhoods:
      'Old Town Scottsdale, North Scottsdale, Gainey Ranch, McCormick Ranch, and Arcadia Osborn',
    image:
      'https://images.pexels.com/photos/12759006/pexels-photo-12759006.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Aerial view of the Scottsdale, Arizona area and surrounding desert',
  },
  {
    slug: 'tempe-az',
    name: 'Tempe',
    county: 'Maricopa County',
    context:
      'Tempe blends ASU campus housing, older central neighborhoods, and the office corridor around Tempe Town Lake, where older plumbing and high-occupancy rentals make quick response to water damage especially important.',
    neighborhoods:
      'Downtown Tempe, Maple Ash, Hyde Park, and the Oasis district near Tempe Town Lake',
    image:
      'https://images.pexels.com/photos/41773948/pexels-photo-41773948.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'City street reflecting heavy rainfall in the Tempe, Arizona area',
  },
  {
    slug: 'mesa-az',
    name: 'Mesa',
    county: 'Maricopa County',
    context:
      'Mesa is one of the largest cities in Arizona by area, spanning historic districts near downtown, post-war neighborhoods, and newer growth toward the Superstition Mountains, with water damage commonly traced to water heater failures and irrigation leaks.',
    neighborhoods:
      'Downtown Mesa, The Islands, Eastmark, and the Dobson Ranch area',
    image:
      'https://images.pexels.com/photos/30052871/pexels-photo-30052871.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Desert mountains and landscape east of Mesa, Arizona',
  },
  {
    slug: 'chandler-az',
    name: 'Chandler',
    county: 'Maricopa County',
    context:
      "Chandler's mix of master-planned communities and the Price Road technology corridor means both homes and commercial spaces need water damage response, with slab leaks and appliance failures among the most common causes.",
    neighborhoods:
      'Downtown Chandler, Ocotillo, Sun Groves, and the Andersen Springs area',
    image:
      'https://images.pexels.com/photos/33327971/pexels-photo-33327971.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Aerial view of the Chandler, Arizona area and desert beyond',
  },
  {
    slug: 'gilbert-az',
    name: 'Gilbert',
    county: 'Maricopa County',
    context:
      "Gilbert grew fast from farm town to one of the Phoenix metro area's largest suburbs, and its newer housing stock still sees its share of water damage from supply line failures, water heaters, and monsoon roof leaks.",
    neighborhoods:
      'Heritage District, Power Ranch, Morrison Ranch, and Agritopia',
    image:
      'https://images.pexels.com/photos/37699199/pexels-photo-37699199.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Aerial view of suburban Gilbert, Arizona and the surrounding desert',
  },
  {
    slug: 'glendale-az',
    name: 'Glendale',
    county: 'Maricopa County',
    context:
      'Glendale pairs its historic Old Towne district and sports-and-entertainment corridor with wide stretches of post-war housing, where aging supply lines and storm-season roof damage are frequent sources of water damage.',
    neighborhoods:
      'Old Towne Glendale, Downtown Glendale, and the Arrowhead area',
    image:
      'https://images.pexels.com/photos/33438420/pexels-photo-33438420.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Cleanup crews managing floodwater in the Glendale, Arizona area',
  },
  {
    slug: 'peoria-az',
    name: 'Peoria',
    county: 'Maricopa County',
    context:
      'Peoria runs from the Lake Pleasant area through Vistancia and into its older core near 83rd Avenue, a spread-out city where monsoon wind damage to roofs and failing water heaters lead the list of water damage causes.',
    neighborhoods:
      'Vistancia, Westwing, Fletcher Heights, and central Peoria near Old Town',
    image:
      'https://images.pexels.com/photos/28447767/pexels-photo-28447767.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Residential property surrounded by floodwater in the Peoria, Arizona area',
  },
  {
    slug: 'surprise-az',
    name: 'Surprise',
    county: 'Maricopa County',
    context:
      'Surprise is one of the fastest-growing cities in the West Valley, with new construction and active adult communities alike, where moving-in damage, irrigation breaks, and monsoon storms are common water damage sources.',
    neighborhoods:
      'Surprise City Center, Marley Park, Sierra Montana, and Sun City West border areas',
    image:
      'https://images.pexels.com/photos/28645259/pexels-photo-28645259.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Desert landscape surrounding Surprise, Arizona',
  },
  {
    slug: 'goodyear-az',
    name: 'Goodyear',
    county: 'Maricopa County',
    context:
      "Goodyear sits in the West Valley between the Estrella Mountains and the agribusiness belt, a growing city where slab leaks, water heater failures, and storm runoff from the mountains drive most water damage calls.",
    neighborhoods:
      'Estrella, Palm Valley, Canyon Trails, and the Goodyear downtown district',
    image:
      'https://images.pexels.com/photos/15708056/pexels-photo-15708056.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Desert terrain and mountains near Goodyear, Arizona',
  },
];

export function serviceCityPath(serviceSlug: string, citySlug: string): string {
  return `/${serviceSlug}-${citySlug}`;
}

export function getService(slug: string): ServiceInfo | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getCity(slug: string): CityInfo | undefined {
  return CITIES.find((c) => c.slug === slug);
}
