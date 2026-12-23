// Short clips from Duse's shared iCloud album, picked and trimmed 2026-12-23.
// Every file has its sound and location data removed. Titles and descriptions
// say only what is visible in the clip: no towns, no customer names.
const CLIPS = {
  "stair-railing-timelapse": {
    "src": "/assets/videos/stair-railing-timelapse.mp4",
    "poster": "/assets/videos/stair-railing-timelapse.jpg",
    "title": "Installing a stair railing, sped up",
    "description": "White balusters going in one at a time on a staircase with wood treads, sped up.",
    "w": 540,
    "h": 960,
    "seconds": 15,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "panel-wall-install": {
    "src": "/assets/videos/panel-wall-install.mp4",
    "poster": "/assets/videos/panel-wall-install.jpg",
    "title": "Putting up a wall of trim panels",
    "description": "Wall panels being carried in and set in place along a staircase hallway.",
    "w": 540,
    "h": 960,
    "seconds": 14,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "hook-board-install": {
    "src": "/assets/videos/hook-board-install.mp4",
    "poster": "/assets/videos/hook-board-install.jpg",
    "title": "Hanging a coat hook board, sped up",
    "description": "A solid wood coat hook board being leveled and screwed to the wall, sped up.",
    "w": 540,
    "h": 960,
    "seconds": 15,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "coat-hooks-and-shelves": {
    "src": "/assets/videos/coat-hooks-and-shelves.mp4",
    "poster": "/assets/videos/coat-hooks-and-shelves.jpg",
    "title": "Coat hooks and built-in shelves",
    "description": "White built-in shelves with a wood top and a coat hook board under a sloped ceiling.",
    "w": 540,
    "h": 960,
    "seconds": 5,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "basement-bar": {
    "src": "/assets/videos/basement-bar.mp4",
    "poster": "/assets/videos/basement-bar.jpg",
    "title": "A walk around a basement bar",
    "description": "A finished basement with a long bar, stone tops, glass shelves and drink fridges.",
    "w": 540,
    "h": 960,
    "seconds": 12,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "basement-room": {
    "src": "/assets/videos/basement-room.mp4",
    "poster": "/assets/videos/basement-room.jpg",
    "title": "A finished basement",
    "description": "A finished basement with wood trim, a wrapped post, a bar and a glass-walled gym.",
    "w": 540,
    "h": 960,
    "seconds": 10,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "green-kitchen": {
    "src": "/assets/videos/green-kitchen.mp4",
    "poster": "/assets/videos/green-kitchen.jpg",
    "title": "Green kitchen cabinets going in",
    "description": "A kitchen partway through installation with light green cabinets and drawers.",
    "w": 540,
    "h": 960,
    "seconds": 5,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "kitchen-with-seating": {
    "src": "/assets/videos/kitchen-with-seating.mp4",
    "poster": "/assets/videos/kitchen-with-seating.jpg",
    "title": "Kitchen with a seating counter",
    "description": "A finished kitchen with light cabinets, stone counters and seating for guests.",
    "w": 540,
    "h": 960,
    "seconds": 5,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "gray-kitchen-install": {
    "src": "/assets/videos/gray-kitchen-install.mp4",
    "poster": "/assets/videos/gray-kitchen-install.jpg",
    "title": "Gray kitchen during installation",
    "description": "Gray cabinets, a wine rack and an island in place before the countertops.",
    "w": 540,
    "h": 960,
    "seconds": 8,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "long-kitchen-island": {
    "src": "/assets/videos/long-kitchen-island.mp4",
    "poster": "/assets/videos/long-kitchen-island.jpg",
    "title": "A long kitchen island before the top goes on",
    "description": "A long gray kitchen island set in place before the countertop.",
    "w": 540,
    "h": 960,
    "seconds": 6,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "white-drawers": {
    "src": "/assets/videos/white-drawers.mp4",
    "poster": "/assets/videos/white-drawers.jpg",
    "title": "White drawers with black pulls",
    "description": "A run of white kitchen drawers and doors with black pulls.",
    "w": 540,
    "h": 960,
    "seconds": 4,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "drilling-drawer-handles": {
    "src": "/assets/videos/drilling-drawer-handles.mp4",
    "poster": "/assets/videos/drilling-drawer-handles.jpg",
    "title": "Drilling for drawer pulls",
    "description": "Using a jig to drill white drawer fronts for their pulls.",
    "w": 540,
    "h": 960,
    "seconds": 13,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "green-drawer": {
    "src": "/assets/videos/green-drawer.mp4",
    "poster": "/assets/videos/green-drawer.jpg",
    "title": "Closing a green corner drawer",
    "description": "A green kitchen drawer sliding shut during installation.",
    "w": 540,
    "h": 960,
    "seconds": 4,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "name-inside-cabinet-door": {
    "src": "/assets/videos/name-inside-cabinet-door.mp4",
    "poster": "/assets/videos/name-inside-cabinet-door.jpg",
    "title": "The shop name inside a cabinet door",
    "description": "A gray cabinet door opening to show Creative Woodworks engraved inside.",
    "w": 540,
    "h": 960,
    "seconds": 6,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "name-in-the-door": {
    "src": "/assets/videos/name-in-the-door.mp4",
    "poster": "/assets/videos/name-in-the-door.jpg",
    "title": "Creative Woodworks of WNY, cut into a door",
    "description": "A cabinet door engraved with Creative Woodworks of WNY, next to a rack of doors in the shop.",
    "w": 540,
    "h": 960,
    "seconds": 5,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "sanding-a-door": {
    "src": "/assets/videos/sanding-a-door.mp4",
    "poster": "/assets/videos/sanding-a-door.jpg",
    "title": "Sanding a cabinet door",
    "description": "A wood cabinet door being sanded in the shop.",
    "w": 540,
    "h": 960,
    "seconds": 10,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "shop-drawer-boxes": {
    "src": "/assets/videos/shop-drawer-boxes.mp4",
    "poster": "/assets/videos/shop-drawer-boxes.jpg",
    "title": "Drawer boxes in the shop",
    "description": "Stacks of drawer boxes and cabinet parts in the shop.",
    "w": 540,
    "h": 960,
    "seconds": 10,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "drawer-fits-cabinet": {
    "src": "/assets/videos/drawer-fits-cabinet.mp4",
    "poster": "/assets/videos/drawer-fits-cabinet.jpg",
    "title": "Fitting a drawer in the shop",
    "description": "A wood drawer being fitted to its slides in a cabinet in the shop.",
    "w": 540,
    "h": 960,
    "seconds": 11,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "arched-bookcase": {
    "src": "/assets/videos/arched-bookcase.mp4",
    "poster": "/assets/videos/arched-bookcase.jpg",
    "title": "Built-in bookcase with arches",
    "description": "A wood built-in bookcase with arched openings and cabinets below.",
    "w": 540,
    "h": 960,
    "seconds": 10,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "bookcase-with-lights": {
    "src": "/assets/videos/bookcase-with-lights.mp4",
    "poster": "/assets/videos/bookcase-with-lights.jpg",
    "title": "White bookcase with lights",
    "description": "A white built-in bookcase with cabinets below and lights above the shelves.",
    "w": 540,
    "h": 960,
    "seconds": 5,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "mantel-trim-by-hand": {
    "src": "/assets/videos/mantel-trim-by-hand.mp4",
    "poster": "/assets/videos/mantel-trim-by-hand.jpg",
    "title": "Fitting mantel trim by hand",
    "description": "Small pieces of trim being cut by hand and pressed into a fireplace mantel.",
    "w": 540,
    "h": 960,
    "seconds": 12,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "fireplace-wall-install": {
    "src": "/assets/videos/fireplace-wall-install.mp4",
    "poster": "/assets/videos/fireplace-wall-install.jpg",
    "title": "Building a fireplace accent wall",
    "description": "Paneling and a mantel being installed around a fireplace.",
    "w": 540,
    "h": 960,
    "seconds": 9,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "outdoor-stairs": {
    "src": "/assets/videos/outdoor-stairs.mp4",
    "poster": "/assets/videos/outdoor-stairs.jpg",
    "title": "Rebuilding outdoor stairs",
    "description": "Outdoor stairs taken apart and rebuilt with new treads and a white railing.",
    "w": 540,
    "h": 676,
    "seconds": 13,
    "uploaded": "2026-12-23T12:00:00-05:00"
  },
  "loft-railing": {
    "src": "/assets/videos/loft-railing.mp4",
    "poster": "/assets/videos/loft-railing.jpg",
    "title": "Loft railing in a timber home",
    "description": "A wood loft railing with metal balusters over a kitchen and living room.",
    "w": 540,
    "h": 960,
    "seconds": 8,
    "uploaded": "2026-12-23T12:00:00-05:00"
  }
};

const pick = (names) => names.map((n) => CLIPS[n]);

export const VIDEOS = Object.fromEntries(Object.entries({
  "kitchens": [
    "green-kitchen",
    "kitchen-with-seating",
    "drilling-drawer-handles",
    "gray-kitchen-install",
    "name-inside-cabinet-door",
    "long-kitchen-island",
    "white-drawers",
    "green-drawer"
  ],
  "mudroom-lockers": [
    "hook-board-install",
    "coat-hooks-and-shelves"
  ],
  "built-ins": [
    "arched-bookcase",
    "bookcase-with-lights",
    "drawer-fits-cabinet"
  ],
  "custom-trim": [
    "panel-wall-install",
    "mantel-trim-by-hand",
    "fireplace-wall-install"
  ],
  "basements": [
    "basement-bar",
    "basement-room"
  ],
  "railings": [
    "stair-railing-timelapse",
    "outdoor-stairs",
    "loft-railing"
  ]
}).map(([slug, names]) => [slug, pick(names)]));

export const HOME_VIDEOS = pick([
  "stair-railing-timelapse",
  "panel-wall-install",
  "basement-bar",
  "hook-board-install",
  "name-in-the-door",
  "green-kitchen",
  "mantel-trim-by-hand",
  "arched-bookcase",
  "drawer-fits-cabinet",
  "sanding-a-door",
  "shop-drawer-boxes",
  "outdoor-stairs"
]);
