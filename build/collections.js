import { projects, projectView } from '../src/data/studio.js';
import { servicePath, projectPath } from '../src/data/paths.js';

const services = [
  {
    name: 'Residential interiors',
    intro: 'A home plan starts with the routes you take every day. Think about where bags land at the door, who shares the dining table and which rooms need quiet.',
    focus: 'Plan for the busiest hour',
    advice: 'Trace a weekday morning on your floor plan. Mark the doors that swing into a passage, the chairs that pull back into it and the storage that needs to be within reach. These are useful starting points for a layout discussion.',
    brief: 'Bring a floor plan, the sizes of furniture you want to keep and one routine you wish worked better.',
    images: ['arch-living', 'dd-lounge', 'vijayawada-study'],
  },
  {
    name: 'Modular kitchens',
    intro: 'Where do you put down a hot pan? The answer helps decide the position of the hob, the counter space beside it and the drawers below.',
    focus: 'Give each task a place',
    advice: 'Follow a meal from washing vegetables to serving. A continuous surface between the sink and hob helps with preparation. Check whether an open dishwasher or a deep drawer would block someone carrying plates to the table.',
    brief: 'Share the wall lengths, window and plumbing positions, appliance sizes and how many people cook together.',
    images: ['attapur-kitchen', 'dd-kitchen', 'vijayawada-kitchen'],
  },
  {
    name: 'Bedroom design',
    intro: 'A restful bedroom needs space to move around the bed, storage that opens easily and light that suits both early mornings and late nights.',
    focus: 'Check the wardrobe with its doors open',
    advice: 'Mark the bed and wardrobe on the floor with tape. Leave room to stand in front of a drawer when it is fully extended. Then check the view from the pillow for mirror reflections and direct light from the dressing area.',
    brief: 'Send your mattress size, wardrobe needs and a photo of the wall with the window.',
    images: ['vijayawada-bedroom', 'attapur-bedroom', 'arch-wardrobe'],
  },
  {
    name: 'Living spaces',
    intro: 'A living room can host a conversation, an evening film and a route to the rest of the house. The seating plan has to make room for all three.',
    focus: 'Start with the walk through the room',
    advice: 'Draw a line from the entrance to the dining area. Place the main seats so that someone following that line can pass behind the conversation. Check the television for window glare at the time you usually watch.',
    brief: 'Share a view from the entrance, your seating count and any display pieces you want to keep.',
    images: ['dd-living', 'arch-dining', 'vijayawada-living'],
  },
  {
    name: 'Commercial interiors',
    intro: 'From the first sight of reception to the busiest stretch of the floor, a commercial layout should make the next step obvious to a first-time visitor.',
    focus: 'Separate movement from activity',
    advice: 'In a gym, a clear route past equipment matters just as much as the training area. In an office, a visitor should reach a meeting room without interrupting a working team. Map staff and visitor routes separately, then look for crossings.',
    brief: 'Bring your site dimensions, expected peak occupancy, equipment list and any building restrictions.',
    images: ['roar-track', 'roar-entry', 'roar-lounge'],
  },
  {
    name: 'Turnkey projects',
    intro: 'Interior work connects decisions about layout, lighting, materials and installation. Agreeing on the order of those decisions helps keep the work coordinated.',
    focus: 'Decide what needs to happen first',
    advice: 'A bedside light depends on the bed position. A kitchen outlet depends on the appliance. Confirm those dimensions before electrical work and check finish samples together before cabinetry goes into production.',
    brief: 'Share the possession date, current site condition, rooms in scope and any work already arranged.',
    images: ['attapur-hall', 'arch-guest', 'dd-kitchen'],
  },
];

const introductions = {
  arch: 'Follow a walnut arch from the entrance into a home where carved openings and floral details connect the living room, dining area and bedrooms.',
  'dd-colony': 'At DD Colony, glass and open shelving carry daylight between two seating areas. A green and burgundy kitchen brings a change of colour around the corner.',
  attapur: 'In this Attapur home, dark timber sets off a pale kitchen worktop. The contrast continues in the bedroom lighting and the ironwork beside the stairs.',
  vijayawada: 'A window bench, floating bedside drawer and glass-fronted cupboards show three ways to fit storage into a Vijayawada home without losing daylight.',
  roar: 'At ROAR 360 Gym, the green track defines a route past the equipment. Timber, steel and exposed brick lead from reception to a quieter member lounge.',
};

export const servicePages = services.map(service => ({
  ...service, path: servicePath(service.name),
  views: service.images.map(id => projectView(id).view),
}));
export const projectPages = projects.map(project => ({
  ...project, path: projectPath(project.name), intro: introductions[project.id],
}));
export const pages = [...servicePages, ...projectPages];
