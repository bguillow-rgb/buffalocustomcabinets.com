// Project pages. All copy is Duse's own, from his old site
// (buffalocustomcabinets.com, Wayback captures 2010-2019). Typos fixed and
// dashes turned into commas; otherwise his words. Photos are the ones the old
// project pages showed, recovered at full size (see photos.js).
// Added 2026-12-22 for search: seoTitle, the towns in each description, and
// each page's `area` line.
import { PHOTOS } from './photos';
import { VIDEOS } from './videos';

export const PROJECT_PAGES = {
  kitchens: {
    label: 'Kitchens',
    eyebrow: 'Kitchen remodels and refacing',
    title: 'Kitchen Remodel',
    seoTitle: 'Kitchen Remodel & Cabinet Refacing in Buffalo, NY',
    area: 'I remodel and reface kitchens and build custom kitchen cabinets in Buffalo and across the Southtowns.',
    description:
      'Kitchen remodels, custom kitchen cabinets and cabinet refacing in Buffalo, Hamburg, Orchard Park and the Southtowns. Free estimates: 716-570-4516.',
    lede:
      'I complete many kitchen remodels every year for customers throughout Western New York that want to change their layout, add cabinets and reconfigure counter space. But even more popular are <b>kitchen refacing</b> projects.',
    body: [
      'If you are content with the way your kitchen works for your family, you can eliminate roughly half of the expense associated with traditional remodels. I can change worn and damaged drawers and cabinet doors, install new pullouts, or update pantry doors and shelving. I even manufacture new cabinets and add them into the kitchen refacing project. The biggest benefits of a kitchen refacing, aside from cost savings, are that your kitchen remains in working order and the entire project takes days instead of weeks to complete.',
    ],
    sections: [
      {
        title: 'Concerns',
        text: 'Many customers are not satisfied with the quality of box store kitchen cabinets. The quality of the workmanship and materials is poor. Fillers and molding are often used to cover imperfections, and hardware is second rate. In addition, making the most of available kitchen space is a challenge when the dimensions of the cabinets are set to different configurations. Mixing and matching cabinets to make the best fit often ends with a kitchen that looks unfinished and disorganized.',
      },
      {
        title: 'Design',
        text: 'The solution to all of this? Custom kitchen cabinets. I am able to sit with my customers and understand their space planning needs and the look they are going for. Designing within parameters that you set ensures the best use of space and a quality installation. We work together to pick the best materials and hardware, ensuring a long useful life for your kitchen cabinets.',
      },
      {
        title: 'Cost and quality',
        text: 'The cost is often a surprise. Most people tell me they think custom kitchen cabinets would be out of their price range. The reality is that when you are building to specific dimensions and picking your own materials, you can manage cost very effectively without sacrificing quality. Rebates and coupons from the big box stores don\u2019t amount to much when the true savings come from designing and picking materials at your budget. My vendor network delivers great volume pricing that I can pass along to my WNY customers, resulting in further savings.',
      },
    ],
    faq: true,
  },

  'mudroom-lockers': {
    label: 'Mudroom Lockers',
    eyebrow: 'One of my most requested projects',
    title: 'Mudroom Lockers',
    seoTitle: 'Custom Mudroom Lockers in Buffalo & Hamburg, NY',
    area: 'I design, build and install mudroom lockers in Buffalo and across the Southtowns.',
    description:
      'Custom mudroom lockers with benches, built and installed in Buffalo, Hamburg, Orchard Park and the Southtowns. Free estimates: 716-570-4516.',
    lede:
      'Mudroom lockers are one of my most requested projects. You\u2019ll love the new storage space that well designed lockers provide.',
    body: [
      'You\u2019ll also love the usefulness of mudroom lockers as a place to sit while you put on your shoes, put down a bag of groceries, hang your kids\u2019 coats and hide all kinds of things that have a tendency of piling up. Most people plan mudroom locker projects in the mudroom, as you likely guessed. The truth is, they work really well in laundry rooms, kids\u2019 bedrooms and basements. This is another instance when custom work creates a lot of convenience and a very useful addition to your home.',
      'Quality materials are a must, as the wear and tear will destroy prefabricated lockers. I can help you select wood and finishes that will promise years of use without a mark that you can\u2019t wipe away with a wet rag.',
      'There are very few limits when we sit down to talk about your mudroom lockers. In Western New York, these lockers can be a great way to keep your entry foyer neat and clean, even with all of the hats, coats, boots and gloves that winter in WNY brings. <b>The options are endless.</b>',
    ],
  },

  'built-ins': {
    label: 'Built-Ins',
    eyebrow: 'Bookshelves, desks, entertainment centers',
    title: 'Built-Ins',
    seoTitle: 'Custom Built-Ins in Buffalo, NY | Creative Woodworks',
    area: 'I build bookcases, desks and entertainment centers for homes in Buffalo and across the Southtowns.',
    description:
      'Custom built-ins in Buffalo and Western New York: bookshelves, work desks and entertainment centers that add appeal and value to your home.',
    lede:
      'Bookshelves, work desks, entertainment centers. They all add a unique appeal to your home, not to mention value.',
    body: [
      'Quality craftsmanship coupled with good materials and well-planned solutions to your problems make built-ins of all shapes and styles an easy addition to your home. <b>Instantly change the character of any room in your home.</b>',
    ],
  },

  'custom-trim': {
    label: 'Custom Trim',
    eyebrow: 'Finish carpentry',
    title: 'Custom Trim',
    seoTitle: 'Custom Trim & Finish Carpentry in Buffalo, NY',
    area: 'I do trim and finish carpentry in Buffalo and across the Southtowns.',
    description:
      'Custom trim and finish carpentry in Buffalo and Western New York: crown molding, chair rail, decorative railings and mantels.',
    lede:
      'Installation of trim is one of the final steps in the building process and in itself can make a room come alive.',
    body: [
      'Crown molding, chair rail, a decorative railing or mantel brings all of the elements of a room together to create a real statement. Finish carpentry is an art form and requires special attention to materials, colors and of course installation.',
      'I have trimmed some of the most luxurious homes in the area and can honestly say that when I left they were even better. Check out some of my work samples below.',
    ],
  },

  basements: {
    label: 'Basements',
    eyebrow: 'Make the most of your space',
    title: 'Basement Remodel',
    seoTitle: 'Basement Remodel & Finishing in Buffalo, NY',
    area: 'I remodel and finish basements in Buffalo and across the Southtowns.',
    description:
      'Basement remodels in Buffalo and Western New York: custom built-ins, trim and bars that turn storage space into living space.',
    lede:
      'Basement remodels are a great way to maximize the useful space in your home.',
    body: [
      'Most of my customers consider their basements as just another storage option. The reality is, a basement remodel done correctly maximizes storage options while creating useful space for your family. Custom built-ins and custom trim help bring new life to any space. The right lighting and flooring, and your basement will become your new entertainment area.',
      'Basements throughout Western New York are so underutilized. <b>Even a basic renovation can add several hundred square feet of useful space to your home.</b>',
      'Basement remodels are a great way to set your home apart from others. If you are planning to put your home on the market or simply add value over other homes on your street, a basement remodel is a quick and easy way to do just that. Many of my customers opt to leave a portion of their basement unfinished. An access door means you still have storage and utility space available while the remainder of the basement is finished and comfortable. Give me a call to better understand what your options are.',
    ],
  },

  railings: {
    label: 'Railings',
    eyebrow: 'Railing systems',
    title: 'Railing Systems',
    seoTitle: 'Custom Stair Railings in Buffalo, NY | Creative Woodworks',
    area: 'I build and install railings in Buffalo and across the Southtowns.',
    description:
      'Custom railing systems in Buffalo and Western New York: curved iron, oak and wrought iron railings built and installed by Creative Woodworks.',
    lede:
      'Curved iron railing systems, oak railing systems and wrought iron railing systems.',
    // The old railing page was a captioned slideshow with no text; the lede is
    // its three captions, and this line is from his custom trim page.
    body: [
      'A decorative railing brings all of the elements of a room together to create a real statement. Finish carpentry is an art form and requires special attention to materials, colors and of course installation.',
    ],
  },
};

// Attach each page's photos and videos
for (const [slug, page] of Object.entries(PROJECT_PAGES)) {
  page.slug = slug;
  page.photos = PHOTOS[slug] || [];
  page.videos = VIDEOS[slug] || [];
}
