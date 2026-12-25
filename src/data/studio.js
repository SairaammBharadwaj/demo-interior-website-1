const location = {
  street: ['H. No. 5-100, Road Number 6', 'Budha Nagar, Buddha Nagar Colony', 'Mallikarjuna Nagar, Boduppal'],
  city: 'Hyderabad',
  region: 'Telangana',
  postalCode: '500092',
};

export const studio = {
  name: 'Dream Space Interiors',
  phone: '+91 99897 12208',
  telephone: 'tel:+919989712208',
  email: 'dreamspaceinteriors22@gmail.com',
  whatsapp: 'https://wa.me/919989712208',
  instagram: 'https://www.instagram.com/dreamspaceinteriors22/',
  youtube: 'https://www.youtube.com/@dsinteriors_hyd',
  location,
  address: [...location.street, `${location.city}, ${location.region} ${location.postalCode}`],
  map: 'https://www.google.com/maps/search/?api=1&query=DS+INTERIORS%2C+H+5-100%2C+Road+Number+6%2C+Budha+Nagar%2C+Buddha+Nagar+Colony%2C+Mallikarjuna+Nagar%2C+Boduppal%2C+Hyderabad%2C+Telangana+500092',
};

// Each project groups views regenerated from one set of studio photographs.
export const projects = [
  {
    id: 'arch',
    name: 'The Arched House',
    type: 'Residential',
    views: [
      {
        id: 'arch-living',
        room: 'Living room',
        alt: 'Ivory sofa, brass wall flowers and a walnut arch framing the entrance',
        detail: 'The walnut arch frames the front door. Brass flowers above the sofa pick up the light from the pendants.',
      },
      {
        id: 'arch-dining',
        room: 'Dining room',
        alt: 'Timber dining table seen through a softly lit carved entrance',
        detail: 'A carved surround marks the dining area without closing it off. The chevron blind echoes the one in the living room.',
      },
      {
        id: 'arch-wardrobe',
        room: 'Main bedroom',
        alt: 'Ivory wardrobe doors with a dark floral band below walnut overhead cupboards',
        detail: 'The floral band runs across the wardrobe doors at handle height. Deep cupboards above take storage up to the ceiling.',
      },
      {
        id: 'arch-guest',
        room: 'Guest bedroom',
        alt: 'Floating walnut shelves, a floral border and a patterned window blind in a guest room',
        detail: 'The walnut shelves echo the stripes across the door. A floral border brings a little colour to the wall above the screen.',
      },
    ],
  },
  {
    id: 'dd-colony',
    name: 'DD Colony Residence',
    type: 'Residential',
    views: [
      {
        id: 'dd-lounge',
        room: 'Family lounge',
        alt: 'Corner sofa and round glass table under a pendant, with illuminated display shelves opposite',
        detail: 'A pendant hangs low over the glass table. Across the room, individual lights pick out the objects on each timber shelf.',
      },
      {
        id: 'dd-living',
        room: 'Living room',
        alt: 'Dark timber ceiling grid, white slatted media wall and an etched glass display cabinet',
        detail: 'The display cabinet frames the opening between rooms. Its etched glass lets light through behind the objects on the shelves.',
      },
      {
        id: 'dd-kitchen',
        room: 'Kitchen',
        alt: 'L-shaped kitchen with green upper cupboards, a burgundy drawer band and a black stone counter',
        detail: 'A burgundy stripe follows the drawers around the corner. Curved glass shelves soften the end of the green wall cabinets.',
      },
    ],
  },
  {
    id: 'attapur',
    name: 'Attapur Residence',
    type: 'Residential',
    views: [
      {
        id: 'attapur-kitchen',
        room: 'Kitchen',
        alt: 'U-shaped ivory kitchen with dark timber overhead cabinets and a window by the sink',
        detail: 'A continuous worktop wraps around three sides. Dark overhead cabinets keep everyday storage within reach of the lighter working area.',
      },
      {
        id: 'attapur-bedroom',
        room: 'Bedroom',
        alt: 'Upholstered ivory wall, illuminated floral screen and a long mirrored dressing table',
        detail: 'A backlit screen on one side of the bed balances a dressing mirror on the other. Low drawers connect the two.',
      },
      {
        id: 'attapur-hall',
        room: 'Entrance hall',
        alt: 'An iron stair rail, arched timber door and pale veined stone floor in the entrance hall',
        detail: 'The stair rail draws the eye towards the arched doorway. Sheer curtains soften the light reflected by the polished stone floor.',
      },
    ],
  },
  {
    id: 'vijayawada',
    name: 'Vijayawada Residence',
    type: 'Residential',
    views: [
      {
        id: 'vijayawada-bedroom',
        room: 'Bedroom',
        alt: 'Cream tufted headboard framed on two sides by a glowing wooden floral lattice',
        detail: 'Light falls through a floral lattice that turns the corner above the bed. A small floating drawer keeps the floor clear.',
      },
      {
        id: 'vijayawada-study',
        room: 'Reading nook',
        alt: 'Built-in corner bench with storage, walnut bookshelves and a desk by the window',
        detail: 'A long shelf ties the reading bench to the desk by the window. Drawers beneath the seats make use of the corner.',
      },
      {
        id: 'vijayawada-living',
        room: 'Living room',
        alt: 'Walnut media cabinet with glass display cupboards and white drawers beside a patterned glass partition',
        detail: 'Glass cupboards frame the screen and put a collection of tableware on display. Drawers below keep small items out of sight.',
      },
      {
        id: 'vijayawada-kitchen',
        room: 'Kitchen',
        alt: 'Daylit kitchen with plum drawers, a black worktop and an arched metal window grille',
        detail: 'Daylight falls across the worktop through an arched grille. A narrow plum trim above the wall cupboards matches the drawers below.',
      },
    ],
  },
  {
    id: 'roar',
    name: 'ROAR 360 Gym',
    type: 'Commercial',
    views: [
      {
        id: 'roar-track',
        room: 'Training floor',
        alt: 'Indoor green training track alongside treadmills, exposed brick and a black ceiling',
        detail: 'The turf lane runs beside the treadmills. Floor markings separate moving equipment from the open training space.',
      },
      {
        id: 'roar-entry',
        room: 'Entrance',
        alt: 'Warm timber and black steel partition with a mesh door beside the marked track',
        detail: 'A timber frame and steel mesh divide the entrance from the training floor while keeping a view through to reception.',
      },
      {
        id: 'roar-lounge',
        room: 'Member lounge',
        alt: 'Two black sofas facing each other on a timber floor against a red brick wall',
        detail: 'A pair of low sofas makes room for a break between sessions. The brick wall links the lounge to the training floor.',
      },
    ],
  },
];

export function projectView(id) {
  const project = projects.find(item => item.views.some(view => view.id === id));
  if (!project) throw new Error('Unknown project view ' + id);
  return { project, view: project.views.find(view => view.id === id) };
}

export function enquiryText({ project, view, property, area, budget, work } = {}) {
  const intro = project && view
    ? `I liked the ${view.room.toLowerCase()} in ${project.name} and would love to discuss my space.`
    : 'I would like to discuss an interior design project.';
  const details = [
    ['Property', property],
    ['Location', area],
    ['Budget', budget],
    ['Work needed', work],
  ].filter(([, value]) => value?.trim())
    .map(([label, value]) => `${label}: ${value.trim()}`);
  return [`Hello ${studio.name}! ${intro}`, details.join('\n')].filter(Boolean).join('\n\n');
}

export function projectEnquiry(project, view, details) {
  const message = enquiryText({ ...details, project, view });
  return `${studio.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const thumbnailWidth = 144;
export const imageWidths = [384, 768, 1536];

export function imageUrl(id, width) {
  const path = id.startsWith('designs/') ? id : 'projects/' + id;
  return `/assets/${path}-${width}.webp`;
}
