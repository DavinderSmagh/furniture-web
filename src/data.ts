export const categories = [
  "All",
  "Beds",
  "Wardrobes",
  "Dining Tables",
  "TV Units",
  "Sofa Tables",
  "Study Tables",
  "Shoe Cabinets",
  "Storage Solutions",
  "Modular Kitchens",
  "Custom Furniture",
];

export const products = [
  {
    name: "The Serein Bed",
    category: "Beds",
    description: "A quiet statement in solid wood, shaped for slow mornings.",
    material: "Solid oak · Natural oil",
    image: "photo-1505693416388-ac5ce068fe85",
    tag: "Made to measure",
  },
  {
    name: "Arbor Wardrobe",
    category: "Wardrobes",
    description: "Considered storage with a softer, more personal rhythm.",
    material: "Oak veneer · Brushed brass",
    image: "photo-1595526114035-0d45ed16cfbf",
    tag: "Bestseller",
  },
  {
    name: "Gather Dining Table",
    category: "Dining Tables",
    description: "A generous centrepiece for all the things that happen around it.",
    material: "Solid ash · Hand-finished",
    image: "photo-1449247709967-d4461a6a6103",
    tag: "Made to measure",
  },
  {
    name: "Solace Media Console",
    category: "TV Units",
    description: "Clean lines, concealed storage, and room for everything else.",
    material: "Walnut veneer · Matte finish",
    image: "photo-1600210492486-724fe5c67fb0",
    tag: "Made to order",
  },
  {
    name: "Quiet Hours Sofa Table",
    category: "Sofa Tables",
    description: "A slender companion for slow evenings and everyday essentials.",
    material: "Solid ash · Natural oil",
    image: "photo-1538688525198-9b88f6f53126",
    tag: "Made to measure",
  },
  {
    name: "The Sunday Desk",
    category: "Study Tables",
    description: "A grounded workspace that makes room for better thinking.",
    material: "Solid walnut · Natural oil",
    image: "photo-1497366754035-f200968a6e72",
    tag: "Made to measure",
  },
  {
    name: "Atelier Sideboard",
    category: "Storage Solutions",
    description: "Everyday essentials, tucked away behind tactile timber doors.",
    material: "Oak veneer · Ceramic pull",
    image: "photo-1600607687939-ce8a6c25118c",
    tag: "Small-batch",
  },
  {
    name: "Aster Kitchen",
    category: "Modular Kitchens",
    description: "A hard-working heart of the home, planned around you.",
    material: "Oak · Quartz · Soft-close",
    image: "photo-1600607687920-4e2a09cf159d",
    tag: "Fully bespoke",
  },
  {
    name: "Nook Shoe Cabinet",
    category: "Shoe Cabinets",
    description: "A thoughtful first impression, with a place for everything.",
    material: "FSC-certified ply · Oak veneer",
    image: "photo-1600210491892-03d54c0aaf87",
    tag: "Made to order",
  },
  {
    name: "Your Everyday Piece",
    category: "Custom Furniture",
    description: "A clean-sheet design, made to fit a need that’s entirely your own.",
    material: "Your choice · Your finish",
    image: "photo-1600607687939-ce8a6c25118c",
    tag: "Fully bespoke",
  },
];

export const projects = [
  {
    title: "A softer kind of living",
    type: "Living room",
    location: "Mohali, Punjab",
    image: "photo-1600210492486-724fe5c67fb0",
  },
  {
    title: "Room to slow down",
    type: "Bedroom",
    location: "Chandigarh",
    image: "photo-1505693416388-ac5ce068fe85",
  },
  {
    title: "The everyday gathering",
    type: "Dining",
    location: "Zirakpur, Punjab",
    image: "photo-1449247709967-d4461a6a6103",
  },
  {
    title: "A kitchen in its element",
    type: "Kitchen",
    location: "New Chandigarh",
    image: "photo-1600607687920-4e2a09cf159d",
  },
  {
    title: "Work, made warmer",
    type: "Office",
    location: "Mohali, Punjab",
    image: "photo-1497366754035-f200968a6e72",
  },
  {
    title: "A place for the in-between",
    type: "Storage",
    location: "Panchkula",
    image: "photo-1600607687939-ce8a6c25118c",
  },
];

export const services = [
  {
    title: "Bespoke Furniture",
    detail: "Made around your space, your routines, and the details that make a house yours.",
    image: "photo-1600210491892-03d54c0aaf87",
  },
  {
    title: "Modular Kitchens",
    detail: "Beautifully practical kitchens, planned with considered materials and considered living in mind.",
    image: "photo-1600607687920-4e2a09cf159d",
  },
  {
    title: "Wardrobes & Storage",
    detail: "Thoughtful joinery that turns awkward corners and everyday clutter into calm.",
    image: "photo-1595526114035-0d45ed16cfbf",
  },
  {
    title: "Complete Interiors",
    detail: "A cohesive approach to woodwork, from the first sketch to the last fitting.",
    image: "photo-1600607687939-ce8a6c25118c",
  },
  {
    title: "Office & Commercial Furniture",
    detail: "Furniture for offices and shared spaces that helps people feel at home at work.",
    image: "photo-1497366754035-f200968a6e72",
  },
  {
    title: "Repair & Restoration",
    detail: "A little patience and the right hands can give a well-loved piece another chapter.",
    image: "photo-1600210492486-724fe5c67fb0",
  },
];

export const photo = (id: string, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
