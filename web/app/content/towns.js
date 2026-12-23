// Town pages (Bob, 2026-12-22: rank across the Southtowns). One page per town
// covering kitchens and mudrooms together, never one per service and town.
//
// Rules for this file:
// - Never say or imply a photo or job is from a town unless Duse confirms it.
// - Home ages: U.S. Census Bureau, ACS 2020-2024 5-year estimates, table B25034,
//   by town (pulled 2026-12-22). Evans cottage history: Town of Evans LWRP, dos.ny.gov.
// - Refacing cost and timing are Duse's own old-site claims.

export const TOWN_PAGES = [
  {
    slug: 'hamburg-ny',
    name: 'Hamburg',
    label: 'Hamburg',
    places: ['Hamburg', 'Blasdell', 'Lake View'],
    description:
      'Custom kitchens, cabinet refacing and mudroom lockers for homes in Hamburg, Blasdell and Lake View, NY. Free estimates: 716-570-4516.',
    lede: 'I remodel and reface kitchens, and I build and install mudroom lockers for homes in Hamburg, Blasdell and Lake View.',
    card: 'Kitchens, refacing and mudroom lockers, including Blasdell and Lake View.',
    hero: '2025_kitchen-wood-stone',
    sections: [
      {
        h: 'Should you remodel or reface your kitchen?',
        p: [
          'Homes in the Town of Hamburg vary a lot in age. About 1 in 7 was built before 1940 and about 1 in 6 has gone up since 2000.',
          'If your layout works and the cabinet doors are what look tired, <a href="/kitchens">refacing</a> is a good fit. I keep the cabinet boxes and build new solid wood doors and dovetailed drawers for them. If the kitchen is closed off or short on counter space, a full remodel with cabinets built to the room makes more sense.',
        ],
      },
      {
        h: 'Where should mudroom lockers go?',
        p: [
          'Pick the door your family uses every day. If you come in through the garage, the wall just inside that door is usually the best spot.',
          'I\u2019ve also built lockers at the end of a hallway, and there\u2019s a photo of that set below. There are more examples on <a href="/mudroom-lockers">my mudroom lockers page</a>.',
        ],
      },
    ],
    photos: ['2018_01_img_0618', '2016_02_img_1229', '2018_01_img_2289', '2018_01_img_1980-copy', '2018_01_img_0639', '2018_01_img_0206-1-1'],
    faq: [
      { q: 'Do you work in Blasdell and Lake View?', a: 'Yes. I work in all of the Town of Hamburg, including the Village of Hamburg, Blasdell and Lake View.' },
      { q: 'How long does kitchen refacing take?', a: 'Plan on about 4 to 7 days at your house for most kitchens. I build the doors and drawers before I start there.' },
      { q: 'Are estimates free?', a: 'Yes. Call or text me at 716-570-4516 and we can set up a time to look at the room.' },
    ],
  },
  {
    slug: 'orchard-park-ny',
    name: 'Orchard Park',
    label: 'Orchard Park',
    places: ['Orchard Park'],
    description:
      'Custom kitchens, cabinet refacing, mudroom lockers and built-ins for homes in Orchard Park, NY. Free estimates: 716-570-4516.',
    lede: 'I do kitchen remodels and refacing for homes in Orchard Park, and I build and install mudroom lockers and family room built-ins.',
    card: 'Kitchens, mudroom lockers and family room built-ins.',
    hero: '2022_kitchen-white-seating',
    sections: [
      {
        h: 'What does a kitchen from the 70s, 80s or 90s need?',
        p: [
          'Nearly half of the homes in Orchard Park were built between 1970 and 1999. If your cabinets are original to the house and the layout still works, refacing may be all they need.',
          'You can see islands, pull-out shelves and a trash and recycling drawer on <a href="/kitchens">my kitchens page</a>. If you want to open the kitchen up to the family room, that\u2019s a full remodel with new cabinets built for the new layout.',
        ],
      },
      {
        h: 'How do you plan a mudroom for a busy family?',
        p: [
          'Start with the biggest things that come through the door, like sports bags and winter coats, and we can size the lockers around them.',
          'Open lockers with hooks are easiest for kids. A tall cabinet with doors next to them can hold brooms, the vacuum or extra pantry items. You can see both in <a href="/mudroom-lockers">my mudroom photos</a>.',
        ],
      },
      {
        h: 'What can you add to a family room?',
        p: [
          'I build bookcases and cabinets around fireplaces and TVs, in painted or stained wood. There are several on <a href="/built-ins">my built-ins page</a>.',
        ],
      },
    ],
    photos: ['2018_01_img_0711-copy', '2018_01_img_0474-1', '2018_01_img_0582-1', '2016_02_img_0933', '2018_01_img_0524', '2016_02_img_0916'],
    faq: [
      { q: 'Can you build cabinets for a laundry room?', a: 'Yes. I build cabinets around the washer and dryer, with a counter over the machines if you want one.' },
      { q: 'Do you build bathroom vanities?', a: 'Yes. I build painted and stained vanities, and there are photos of several on my built-ins page.' },
    ],
  },
  {
    slug: 'west-seneca-ny',
    name: 'West Seneca',
    label: 'West Seneca',
    places: ['West Seneca'],
    description:
      'Kitchen cabinets, cabinet refacing, mudroom lockers and basement remodels for homes in West Seneca, NY. Free estimates: 716-570-4516.',
    lede: 'I build kitchen cabinets, reface existing kitchens, install mudroom lockers and remodel basements for homes in West Seneca.',
    card: 'Kitchen cabinets, refacing, mudroom lockers and basements.',
    hero: '2021_kitchen-gray-island',
    sections: [
      {
        h: 'How do you get more storage out of a small kitchen?',
        p: [
          'More than a third of the homes in West Seneca were built in the 1950s and 1960s. If your kitchen is on the small side, custom cabinets can help you use all of it.',
          'Cabinets built to your measurements can run all the way to the ceiling, with crown molding at the top, and use the few inches a standard size would leave empty. Roll-out pantry shelves, deep drawers for pots and a narrow spice pull-out next to the range all add storage without making the room bigger. You can see each of those on <a href="/kitchens">my kitchens page</a>.',
        ],
      },
      {
        h: 'What if you don\u2019t have a mudroom?',
        p: [
          'Lockers can go near a side door, in the laundry room or in the basement. A short set with a bench gives everyone a hook for their coat and a place for boots.',
          'I build <a href="/mudroom-lockers">every set of lockers</a> to the wall it\u2019s going on, so a short wall can still work.',
        ],
      },
      {
        h: 'What can you do with the basement?',
        p: [
          'A finished basement is a good way to add living space to a smaller house. I build bars, bookcases, window seats and trim for <a href="/basements">basement remodels</a>, and you can leave part of it unfinished for storage.',
        ],
      },
    ],
    photos: ['2018_01_img_2285', '2018_01_img_0649', '2018_01_img_2264-1-copy', '2010_12_img_2329', '2018_01_img_2297-1', '2016_02_img_1745'],
    faq: [
      { q: 'How much does kitchen refacing cost?', a: 'If the cabinet boxes are in good shape, refacing runs roughly half the cost of a full remodel. I can give you a price after I see the kitchen.' },
      { q: 'Can you build a basement bar?', a: 'Yes. I\u2019ve built basement bars with wood and granite tops, back bar cabinets and wine racks.' },
    ],
  },
  {
    slug: 'east-aurora-ny',
    name: 'East Aurora',
    label: 'East Aurora',
    places: ['East Aurora'],
    description:
      'Custom cabinets, kitchens, mudroom lockers and trim for older and newer homes in East Aurora, NY. Free estimates: 716-570-4516.',
    lede: 'I remodel kitchens and build custom cabinets, mudroom lockers and trim for homes in East Aurora. Everything is built to the room, which helps in an older house.',
    card: 'Custom cabinets, kitchens, mudroom lockers and trim.',
    hero: '2025_arched-bookcase',
    sections: [
      {
        h: 'Why do older houses need custom cabinets?',
        p: [
          'About 3 in 10 homes in the Town of Aurora, which includes the Village of East Aurora, were built before 1940. Walls and floors in a house that age are often out of level or out of square.',
          'I measure the room and build the cabinets to fit it, so you don\u2019t need wide filler strips to cover the gaps. The same goes for <a href="/built-ins">built-ins</a> around a fireplace or under a window.',
        ],
      },
      {
        h: 'Will new cabinets look right in an old house?',
        p: [
          'East Aurora is home to the Roycroft campus, an Arts and Crafts community of furniture makers, printers and metalworkers that started in the 1890s. If your house still has its original woodwork, we can pick a wood, stain and door style that goes with it.',
          'I also do <a href="/custom-trim">crown molding, chair rail and mantels</a>, which helps a new kitchen look like it belongs with the rest of the house.',
        ],
      },
      {
        h: 'Where do lockers go in an older house?',
        p: [
          'A back hall or the wall by the kitchen door is a good place to start. I\u2019ve built lockers in stained wood and cherry as well as painted white. They\u2019re all on <a href="/mudroom-lockers">my mudroom lockers page</a>.',
        ],
      },
    ],
    photos: ['2016_03_6-copy', '2016_02_img_2074-edit', '2018_01_img_2298-copy', '2016_03_img_0254', '2018_01_img_0533-1', '2016_03_8-copy'],
    faq: [
      { q: 'Can you replace a stair railing?', a: 'Yes. I build and install <a href="/railings">railings</a> along with the rest of the trim.' },
      { q: 'How do I get an estimate?', a: 'Call or text me at 716-570-4516, or send me a note through the contact page. Estimates are free.' },
    ],
  },
  {
    slug: 'derby-angola-ny',
    name: 'Derby and Angola',
    label: 'Derby & Angola',
    places: ['Derby', 'Angola', 'Evans'],
    description:
      'Kitchen remodels, mudroom lockers and built-ins for homes and lake cottages in Derby, Angola and Evans, NY. Free estimates: 716-570-4516.',
    lede: 'I do kitchen remodels and refacing, and I build and install mudroom lockers and built-ins for homes and lake cottages in Derby, Angola and the rest of the Town of Evans.',
    card: 'Homes and lake cottages in the Town of Evans.',
    hero: '2023_fireplace-benches',
    sections: [
      {
        h: 'What does a lake cottage kitchen need?',
        p: [
          'The Evans lakeshore started out as a summer cottage area. If you\u2019re living in a cottage year-round, the kitchen needs more storage and counter space than it did for a few weeks in July.',
          'More than half of the homes in the Town of Evans were built before 1960. If your kitchen is small or an odd shape, <a href="/kitchens">custom cabinets</a> can use the corners and short walls that standard sizes don\u2019t fit.',
        ],
      },
      {
        h: 'Where do the beach towels and wet boots go?',
        p: [
          'One set of lockers can handle both. You get hooks for towels in the summer and coats in the winter, a bench to sit on and open cubbies below so boots can dry out.',
          'I can help you pick a finish that wipes clean with a wet rag. There are examples on <a href="/mudroom-lockers">my mudroom lockers page</a>.',
        ],
      },
      {
        h: 'How do you add storage to a small cottage?',
        p: [
          'A window seat with shelves under it gives you seating and storage in the same spot. I\u2019ve also built bookcases with a long bench between them. Both are in the photos below.',
        ],
      },
    ],
    photos: ['2018_01_img_1602', '2016_03_12', '2010_12_img_2329', '2018_01_img_0526-1', '2018_01_img_2300-copy', '2016_03_2'],
    faq: [
      { q: 'Do you work on summer homes and cottages?', a: 'Yes. I build cabinets, lockers and built-ins for summer homes and lake cottages as well as year-round homes.' },
      { q: 'Do you work in the rest of the Town of Evans?', a: 'Yes, including Derby, the Village of Angola and the homes along the lake.' },
    ],
  },
];

export const town = (slug) => TOWN_PAGES.find((t) => t.slug === slug);
