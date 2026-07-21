/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Centralized brand and project configuration for Aurelia Heights
export const BRAND_CONFIG = {
  projectName: "AURELIA HEIGHTS",
  tagline: "THE ART OF LIVING ABOVE",
  location: "Mumbai · Maharashtra",
  locationDetail: "Worli, Mumbai Skyline",
  developerName: "AURELIA DEVELOPMENTS",
  contactWhatsAppNumber: "+919876543210", // Fictional configuration number easily changeable
  contactEmail: "concierge@aureliadevelopments.com",
  contactPhone: "+91 22 8888 9999",
  officeAddress: "Aurelia Pavilion, Senapati Bapat Marg, Lower Parel, Mumbai 400013",
};

export const IMAGES = {
  // Ultra-exclusive modern high-rise glass tower shot during sunset golden hour
  hero: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1920&auto=format&fit=crop",
  
  // Cinematic editorial architecture crop
  intro: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop",
  
  // Architecture interactive states
  facade: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
  landscape: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
  arrival: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop",
  
  // Residence floor plan backups / interactive mockups
  residences: {
    signature: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
    grand: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    penthouse: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop",
    floorPlanSignature: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop",
    floorPlanGrand: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop",
    floorPlanPenthouse: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop",
  },

  // Premium lifestyle section banner
  lifestyle: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1920&auto=format&fit=crop",

  // Master plan schematic backing visual (architectural drawing on dark luxury board)
  masterPlan: "https://images.unsplash.com/photo-1504297050568-910d24c426d3?q=80&w=1920&auto=format&fit=crop",
};

export const NAVIGATION_LINKS = [
  { label: "PROJECT", href: "#project" },
  { label: "ARCHITECTURE", href: "#architecture" },
  { label: "RESIDENCES", href: "#residences" },
  { label: "AMENITIES", href: "#amenities" },
  { label: "LIFESTYLE", href: "#lifestyle" },
  { label: "GALLERY", href: "#gallery" },
  { label: "LOCATION", href: "#location" },
];

export const INTRO_STATS = [
  { value: "38", label: "FLOORS OF ELEVATED DESIGN" },
  { value: "2 & 3", label: "CURATED BEDROOM CONFIGURATIONS" },
  { value: "25+", label: "WORLD-CLASS PRIVATE AMENITIES" },
  { value: "360°", label: "UNOBSTRUCTED skyline VIEWS" },
];

export const ARCHITECTURE_TABS = [
  {
    id: "facade",
    title: "THE FACADE",
    subtitle: "A Sculpted Silhouette",
    description: "A majestic structural dialogue between steel, low-emissivity structural glass, and natural stone. The facade features gentle geometric curves sculpted specifically to break coastal winds, control thermal gain, and reflect the ever-shifting silver hues of the Arabian Sea sky.",
    image: IMAGES.facade,
  },
  {
    id: "landscape",
    title: "THE LANDSCAPE",
    subtitle: "A Coastal Oasis Elevated",
    description: "Layered podium gardens and curated green belts designed by world-renowned landscape architects. Aurelia Heights integrates indigenous flora, flowing salt-water features, reflexology pathways, and private cabanas to offer an escape that feels deeply disconnected from city clamor.",
    image: IMAGES.landscape,
  },
  {
    id: "arrival",
    title: "THE ARRIVAL",
    subtitle: "Quiet Drama, Refined Scaled",
    description: "The double-height porte-cochère establishes an immediate shift in pace. Crafted from Portuguese limestone and brushed brass, the reception lobby features slow falling water installations, bespoke museum-grade artworks, and full concierge support to elevate every entry into an event.",
    image: IMAGES.arrival,
  },
];

export const RESIDENCES_DATA = [
  {
    id: "signature",
    name: "THE SIGNATURE",
    type: "2 BEDROOM",
    area: "1,250 SQ. FT.",
    bedrooms: "2",
    bathrooms: "2.5",
    balconies: "1 Wrap-around",
    description: "A masterclass in spatial efficiency, the Signature residence offers panoramic city views, an open-plan kitchen featuring Italian Arabescato marble countertops, and custom oak flooring.",
    image: IMAGES.residences.signature,
    floorPlan: IMAGES.residences.floorPlanSignature,
    features: ["Smart Home Automation", "Integrated Gaggenau Appliances", "Floor-to-Ceiling 3.4m Glazing", "Walk-in Wardrobe System"],
  },
  {
    id: "grand",
    name: "THE GRAND",
    type: "3 BEDROOM",
    area: "1,850 SQ. FT.",
    bedrooms: "3",
    bathrooms: "3.5",
    balconies: "2 Sky Terraces",
    description: "Crafted for entertaining, the Grand residence boasts an expansive formal living room, a discrete wet kitchen, dedicated service staff quarters, and high-contrast master bathroom fittings.",
    image: IMAGES.residences.grand,
    floorPlan: IMAGES.residences.floorPlanGrand,
    features: ["Private Lift Lobby Access", "Sub-Zero Wine Preservation", "Premium Travertine Bathrooms", "Smart Multi-Zone Climate Control"],
  },
  {
    id: "penthouse",
    name: "THE PENTHOUSE",
    type: "4 BEDROOM DUPLEX",
    area: "3,200 SQ. FT.",
    bedrooms: "4",
    bathrooms: "5",
    balconies: "3 Panoramic Terraces + Private Pool",
    description: "Occupying the absolute peak of Aurelia Heights, the duplex Penthouse boasts custom sky-gardens, double-height voids, a private infinity plunge pool, and unrestricted 360-degree views of the city skyline and coastal horizon.",
    image: IMAGES.residences.penthouse,
    floorPlan: IMAGES.residences.floorPlanPenthouse,
    features: ["Private Rooftop Pool", "120-bottle Temperature Vault", "Dedicated Butler Service Entrance", "Bespoke Dornbracht Brassware"],
  },
];

export const AMENITIES_DATA = [
  {
    id: "pool",
    num: "01 / 08",
    name: "THE INFINITY SKY POOL",
    description: "Suspended on the 28th floor, our temperature-controlled infinity pool merges seamlessly with the coastal horizon, framed by premium sun-lounger decks and custom dining options.",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "lounge",
    num: "02 / 08",
    name: "THE SKY LOUNGE",
    description: "An exclusive resident-only bar and evening salon. Enjoy bespoke cocktails, curated library access, and custom acoustic zoning ideal for high-end business conversations or quiet relaxation.",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "gym",
    num: "03 / 08",
    name: "THE PRIVATE ATHLETIC CLUB",
    description: "Fully equipped with high-performance Technogym Artis gear, private training suites, and floor-to-ceiling windows showing the city skyline to keep you motivated.",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "wellness",
    num: "04 / 08",
    name: "WELLNESS & SPA SUITES",
    description: "Experience absolute restoration with private hammams, finish saunas, cryogenic cold plunge rooms, and dedicated treatment chambers managed by visiting world-class therapists.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "gardens",
    num: "05 / 08",
    name: "LANDSCAPED ZEN GARDENS",
    description: "Slow down amongst curated bonsai trees, organic lavender hedges, reflexology gravel trails, and serene water installations designed to facilitate daily mental clarity.",
    image: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "clubhouse",
    num: "06 / 08",
    name: "THE AURELIA CLUBHOUSE",
    description: "A sprawling private entertainment domain featuring a gold-class cinema theater, a vintage cigar humidor lounge, and soundproof business boardrooms.",
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "dining",
    num: "07 / 08",
    name: "PRIVATE BANQUET & DINING ROOM",
    description: "Host private gatherings with full access to a commercial-grade back kitchen ready for visiting Michelin-starred chefs, accompanied by bespoke tablewares and Sommelier services.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "kids",
    num: "08 / 08",
    name: "CREATIVE CHILDREN'S PAVILION",
    description: "A beautifully designed, sensory-rich environment for children. Includes curated activity zones, miniature wooden climbing courses, and interactive educational tables.",
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=1200&auto=format&fit=crop",
  },
];

export const GALLERY_CATEGORIES = [
  { id: "all", label: "ALL SPACES" },
  { id: "architecture", label: "ARCHITECTURE" },
  { id: "interiors", label: "INTERIORS" },
  { id: "amenities", label: "AMENITIES" },
  { id: "lifestyle", label: "LIFESTYLE" },
];

export const GALLERY_IMAGES = [
  {
    id: 1,
    category: "architecture",
    src: IMAGES.hero,
    alt: "Aurelia Heights Tower Exterior Golden Hour",
    title: "Rising Majestic Over Worli, Mumbai Skyline",
  },
  {
    id: 2,
    category: "interiors",
    src: IMAGES.residences.signature,
    alt: "Signature Living Room Interior",
    title: "Bespoke Italian Kitchen and Open Living Layout",
  },
  {
    id: 3,
    category: "amenities",
    src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=800&auto=format&fit=crop",
    alt: "Infinity Pool overlooking skyline",
    title: "The 28th Floor Temperature-Controlled Sky Pool",
  },
  {
    id: 4,
    category: "lifestyle",
    src: IMAGES.lifestyle,
    alt: "Luxury Dining Table Setup with Skyline View",
    title: "Curated Private Entertaining Evenings",
  },
  {
    id: 5,
    category: "architecture",
    src: IMAGES.facade,
    alt: "Facade Steel and Glass Detail",
    title: "Sleek Glass and Stone Facade Geometries",
  },
  {
    id: 6,
    category: "interiors",
    src: IMAGES.residences.grand,
    alt: "Grand Dining Suite",
    title: "Elegant Marble Top Dining and Custom Chandelier",
  },
  {
    id: 7,
    category: "amenities",
    src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=800&auto=format&fit=crop",
    alt: "The Resident Club Lounge",
    title: "Aurelia Evening Club and Whisky Lounge",
  },
  {
    id: 8,
    category: "lifestyle",
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    alt: "Modern High Rise Architectural Abstract",
    title: "Catching the Morning Marine Light",
  },
];

export const MASTER_PLAN_HOTSPOTS = [
  {
    id: "entrance",
    x: 18,
    y: 78,
    title: "Grand Porte-Cochère & Entrance Lobby",
    description: "Double-height landscaped entrance arrival with direct private security, stone cladding, water fixtures, and executive drop-off lanes.",
  },
  {
    id: "podium",
    x: 45,
    y: 55,
    title: "Zen Pod Gardens & Walking Trail",
    description: "Curated open lawns, modern seating, lavender paths, water canals, and miniature reflexology trails on the main landscaped platform.",
  },
  {
    id: "pool_deck",
    x: 68,
    y: 35,
    title: "The Infinity Pool Deck",
    description: "Temperature-regulated swimming pool featuring underwater sound speakers, bespoke poolside juice bar, private cabanas, and sunbeds.",
  },
  {
    id: "clubhouse_zone",
    x: 32,
    y: 28,
    title: "The Private Social Pavilion",
    description: "Includes the gold-class private screening theatre, the elegant business boardrooms, and private banqueting suites.",
  },
  {
    id: "sky_terrace",
    x: 82,
    y: 18,
    title: "Panoramic Sky Lounge Terrace",
    description: "The 38th-floor observation terrace, fireplace seating, and cocktail deck offering unobstructed 360-degree views of the coastline.",
  },
];

export const LOCATION_LANDMARKS = [
  {
    time: "15 MIN",
    name: "CHHATRAPATI SHIVAJI AIRPORT",
    description: "Seamless connectivity via the sea link bypass",
  },
  {
    time: "08 MIN",
    name: "WORLI METRO TERMINAL",
    description: "Providing rapid links into prime commercial hubs",
  },
  {
    time: "20 MIN",
    name: "BANDRA KURLA COMPLEX (BKC)",
    description: "Mumbai's primary international financial & corporate capital",
  },
  {
    time: "12 MIN",
    name: "THE CATHEDRAL & JOHN CONNON SCHOOL",
    description: "Access to the city's finest elite educational institutes",
  },
  {
    time: "10 MIN",
    name: "WORLI SEA FACE RESORTWALK",
    description: "Fine coastal dining options, yacht clubs, and elite beach clubs",
  },
  {
    time: "05 MIN",
    name: "THE PALAZZO LUXURY MALL",
    description: "Exclusive curation of global premium luxury fashion brands",
  },
];

export const DEVELOPER_STATS = [
  { value: "20+", label: "YEARS OF TRUSTED HERITAGE" },
  { value: "35+", label: "ICONIC LANDMARKS COMPLETED" },
  { value: "12M+", label: "SQUARE FEET DELIVERED EXCELLENTLY" },
];
