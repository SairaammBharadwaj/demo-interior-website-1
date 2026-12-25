function collection(id, name, type, detail, rooms) {
  return {
    id, name, type, medium: '3D design',
    category: ['Restaurant', 'Recreation', 'Office'].includes(type) ? 'Commercial' : 'Residential',
    views: rooms.map((room, index) => ({
      id: 'designs/' + id + '-' + index, room, detail, alt: room + ' in ' + name + '. ' + detail,
    })),
  };
}

export const designs = [
  collection('court', 'The Courtyard', 'Living room',
    'A timber staircase frames a double-height living room.', ['Media wall','Upper gallery','Dining area','Sofa corner']),
  collection('terracotta', 'Terracotta Dining', 'Restaurant',
    'Clay arches, patterned tiles and planting soften the dining booths.', ['Dining hall','Planters','Central aisle','Wall lights']),
  collection('linen', 'Linen & Oak', 'Bedroom',
    'Soft curtains and warm joinery wrap this bedroom.', ['Bedside lighting','TV and desk']),
  collection('arcade', 'Play Room', 'Recreation',
    'A bold ceiling picks up the colours of the lounge seating.', ['Games table','Lounge','Bar','Window seats']),
  collection('prayer', 'The Marble Niche', 'Pooja room',
    'A carved doorway opens to a softly lit shrine.', ['Shrine','Doorway']),
  collection('cinema', 'After Hours', 'Home theatre',
    'Recessed lighting brings warmth to the timber ceiling.', ['Screen wall','Recliners']),
  collection('sand', 'Sand & Stone', 'Living room',
    'A curved sofa defines the seating area in an open hall.', ['Seating area','Television wall']),
  collection('ash', 'Ash Grey', 'Kitchen',
    'A window lights the worktop between grey and white cabinets.', ['Window counter','Storage wall']),
  collection('office', 'City Lines', 'Office',
    'A city mural stretches behind the meeting table.', ['Meeting room','Work table']),
  collection('oasis', 'The Reception', 'Office',
    'Wood panels bring warmth to a glass-lined lobby.', ['Reception desk']),
  collection('honey', 'Honey Oak', 'Kitchen',
    'Pale wood cabinetry keeps a narrow kitchen bright.', ['Sink counter','Tall storage']),
  collection('timber', 'Wood & Light', 'Bedroom',
    'Timber slats and inset lighting frame these bedroom studies.', ['Pale headboard','Slatted ceiling','Dark headboard','Media wall']),
  collection('vault', 'Arched Wardrobes', 'Bedroom',
    'Rounded panels soften a full wall of storage.', ['Bed wall','Wardrobes','Dressing area']),
  collection('pearl', 'Quiet Bedrooms', 'Bedroom',
    'Four bedroom studies explore muted materials and headboard lighting.', ['Taupe panels','Rose accents','White mouldings','Timber storage']),
  collection('brass', 'Brass & Ivory', 'Living room',
    'Pendant rings hang above a tall marble feature wall.', ['Television wall','Pendant lights']),
  collection('nook', 'Amber Corner', 'Living room',
    'Mustard cushions sit against a neutral timber backdrop.', ['Media unit']),
];

export const films = [
  { id: 'walnut', name: 'Walnut & White', type: 'Residence', seconds: 24 },
  { id: 'amber', name: 'An Amber Glow', type: 'Residence', seconds: 24 },
  { id: 'atelier', name: 'The Textile Atelier', type: 'Commercial', seconds: 24 },
  { id: 'sunlight', name: 'Pops of Colour', type: 'Residence', seconds: 24 },
  { id: 'petal', name: 'Soft Contours', type: 'Residence', seconds: 20, portrait: true },
  { id: 'marble', name: 'Marble & Light', type: 'Residence', seconds: 20, portrait: true },
];

export const filmUrl = (film, ext) => '/assets/films/' + film.id + '.' + ext;
