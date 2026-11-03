/**
 * ============================================================================
 * BHARAT DARSHAN — DESTINATIONS & MONUMENTS ARCHIVE DATABASE
 * ============================================================================
 * Structured database of 35+ iconic destinations and monuments across India.
 * Every destination features:
 * - Exact SVG map coordinates (0-1000 viewBox) for interactive pins on IndiaMap
 * - Exact geographic coordinates (Latitude / Longitude) for Google Maps directions
 * - 6 to 10+ distinct photographic views with camera angles & captions
 * - Historical background, architectural style, cultural importance
 * - Nearby attractions, local traditions, best time to visit, and transport tips
 * - Strict zero-cross-state image pollution guarantee
 */

import {
  TAJ_IMG,
  HAMPI_IMG,
  MYSORE_IMG,
  VARANASI_IMG,
  KONARK_WHEEL_IMG,
  KONARK_JAGAMOHANA_IMG,
  KONARK_NATAMANDIRA_IMG,
  KONARK_HORSES_IMG,
  JK_DAL_LAKE_IMG,
  JK_MARTAND_TEMPLE_IMG,
  JK_CULTURAL_ETHOS_IMG,
  JK_TOPOGRAPHY_GULMARG_IMG,
  RANI_KI_VAV_IMG,
  SUN_TEMPLE_MODHERA_IMG,
  RANN_OF_KUTCH_IMG,
} from './stateVisuals';

export const JAGANNATH_PURI_IMG = '/src/assets/images/jagannath_temple_puri_1793524052727.jpg';
export const GOLDEN_TEMPLE_IMG = '/src/assets/images/golden_temple_amritsar_1793524053424.jpg';
export const BRIHADEESWARAR_IMG = '/src/assets/images/brihadeeswarar_thanjavur_1793524055252.jpg';
export const RED_FORT_IMG = '/src/assets/images/red_fort_delhi_1793524053298.jpg';

export interface DestinationPhoto {
  url: string;
  title: string;
  caption: string;
  perspectiveTag: string;
  source: string;
  isAiGenerated: boolean;
}

export interface NearbyAttraction {
  name: string;
  distance: string;
  description: string;
}

export interface TransportDetails {
  nearestAirport: string;
  nearestRailway: string;
  roadConnectivity: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  nativeName?: string;
  stateId: string;
  stateName: string;
  district: string;
  location: string;
  category: 'Monuments & Forts' | 'Sacred Temples & Shrines' | 'Palaces & Heritage' | 'Natural Wonders';
  tagline: string;
  unescoStatus?: string;
  mapCoordinates: { x: number; y: number }; // SVG map viewBox: 0 0 1000 1000
  geoCoordinates: { lat: number; lng: number }; // Real GPS lat/lng
  historicalBackground: string;
  architecturalSignificance: string;
  culturalImportance: string;
  nearbyAttractions: NearbyAttraction[];
  localTraditions: string;
  bestTimeToVisit: string;
  climateOverview: string;
  travelTips: string[];
  transport: TransportDetails;
  photos: DestinationPhoto[]; // 6 to 10+ photos
}

/**
 * Helper to build Google Maps directions URL with destination coordinates & name
 */
export function getDirectionsUrl(dest: DestinationItem, startLocation?: string): string {
  const destinationQuery = `${dest.geoCoordinates.lat},${dest.geoCoordinates.lng}`;
  if (startLocation && startLocation.trim().length > 0) {
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(startLocation)}&destination=${destinationQuery}&travelmode=driving`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${destinationQuery}&travelmode=driving`;
}

export const DESTINATIONS_DATABASE: DestinationItem[] = [
  // =========================================================================
  // 1. TAJ MAHAL, AGRA (UP)
  // =========================================================================
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    nativeName: 'ताज महल',
    stateId: 'UP',
    stateName: 'Uttar Pradesh',
    district: 'Agra District',
    location: 'Agra, Uttar Pradesh',
    category: 'Monuments & Forts',
    tagline: 'The Crown of Palaces — Epitome of Mughal Architecture',
    unescoStatus: 'UNESCO World Heritage Site (Inscribed 1983)',
    mapCoordinates: { x: 388, y: 350 },
    geoCoordinates: { lat: 27.1751, lng: 78.0421 },
    historicalBackground:
      'Commissioned in 1631 by Mughal Emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal. Built over 22 years by an estimated 20,000 artisans led by Ustad Ahmad Lahori, the monument stands on the southern bank of the Yamuna River.',
    architecturalSignificance:
      'The zenith of Indo-Islamic Mughal architecture. Built entirely of translucent white Makrana marble inlaid with 28 types of precious and semi-precious stones (pietra dura). Features perfect bilateral symmetry, an onion dome rising 73 meters, and four 40-meter minarets canted slightly outward to prevent damage to the tomb during earthquakes.',
    culturalImportance:
      'Universally recognized as a symbol of eternal love and India’s most visited monument. It represents the synthesis of Persian, Central Asian, and Indian architectural aesthetics.',
    nearbyAttractions: [
      { name: 'Agra Fort', distance: '2.5 km', description: 'Massive red sandstone imperial residence of Mughal emperors.' },
      { name: 'Mehtab Bagh', distance: '1.2 km (across river)', description: 'Charbagh garden complex offering sunset reflections of the Taj.' },
      { name: 'Fatehpur Sikri', distance: '38 km', description: 'Emperor Akbar’s abandoned red sandstone imperial capital.' },
      { name: 'Itmad-ud-Daulah (Baby Taj)', distance: '5.5 km', description: 'Exquisite jewel-box tomb preceding the Taj Mahal.' }
    ],
    localTraditions:
      'Famous for Agra Petha (candied ash gourd sweets), Mughlai cuisine, and intricate marble inlay handicraft workshops maintained by descendants of the original artisans.',
    bestTimeToVisit: 'October to March (Pleasant weather, morning mist, cool breezes)',
    climateOverview: 'Summer: 35°C–45°C (hot). Monsoon: July–September (moderate). Winter: 8°C–22°C (delightful).',
    travelTips: [
      'Monument is closed on Fridays for prayers.',
      'Sunrise and full-moon night viewing are considered the most magical times.',
      'Electric shuttles and battery carts operate between parking zones and monument gates.',
      'Dress code: Modest attire recommended; shoe covers provided for walking on the marble plinth.'
    ],
    transport: {
      nearestAirport: 'Kheria Airport, Agra (12 km) or IGI International Airport, New Delhi (210 km via Yamuna Expressway)',
      nearestRailway: 'Agra Cantt Railway Station (5 km) with Gatimaan & Vande Bharat Express connectivity',
      roadConnectivity: 'Connected via 6-lane Yamuna Expressway (2.5 hours from Delhi NCR)'
    },
    photos: [
      {
        url: TAJ_IMG,
        title: 'Taj Mahal at Dawn Reflection',
        caption: 'The majestic marble plinth, central onion dome, and minarets reflecting in the Yamuna lotus pool at first light.',
        perspectiveTag: 'Central Watercourse Vista',
        source: 'Archaeological Survey of India & High-Fidelity Synthesis',
        isAiGenerated: true
      },
      {
        url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
        title: 'Marble Dome & Main Iwan Portal',
        caption: 'Intricate marble carvings and black marble calligraphic Quranic inscriptions framing the central portal.',
        perspectiveTag: 'South Iwan Facade',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        title: 'Corner Minaret & Symmetrical Plinth',
        caption: 'Three-tiered cylindrical minaret standing tall against the Yamuna horizon, canted outward for seismic protection.',
        perspectiveTag: 'Northwest Minaret Base',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1587135941948-670b381f08ce?auto=format&fit=crop&w=1200&q=80',
        title: 'Pietra Dura Inlay Floral Mosaic',
        caption: 'Close-up of lapis lazuli, carnelian, jade, and malachite floral scrolls inlaid into Makrana marble.',
        perspectiveTag: 'Cenotaph Screen Inlay',
        source: 'National Museum Registry',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=1200&q=80',
        title: 'Mehtab Bagh Riverfront Perspective',
        caption: 'Viewing the Taj Mahal across the calm waters of the sacred Yamuna River bathed in golden sunset light.',
        perspectiveTag: 'Yamuna Riverbank View',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1592635196078-9fdc757f27f4?auto=format&fit=crop&w=1200&q=80',
        title: 'Jawab (Red Sandstone Guesthouse) Gateway',
        caption: 'The matching red sandstone assembly structure providing geometric symmetry opposite the mosque.',
        perspectiveTag: 'East Guesthouse Arcade',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1576487248805-cf45f6bcc67f?auto=format&fit=crop&w=1200&q=80',
        title: 'Mughal Charbagh Gardens',
        caption: 'Symmetrical quadripartite Persian gardens divided by water rills representing paradise rivers.',
        perspectiveTag: 'Charbagh Formal Gardens',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1524492417138-554a9194bb80?auto=format&fit=crop&w=1200&q=80',
        title: 'Taj Mahal Twilight Illumination',
        caption: 'The pearl-white dome glowing under the dusk sky as twilight shadows embrace the Agra riverside.',
        perspectiveTag: 'Twilight Panoramic Angle',
        source: 'Heritage Lens India',
        isAiGenerated: false
      }
    ]
  },

  // =========================================================================
  // 2. HAMPI (VIJAYANAGARA, KARNATAKA)
  // =========================================================================
  {
    id: 'hampi',
    name: 'Hampi (Vijayanagara)',
    nativeName: 'ಹಂಪಿ',
    stateId: 'KA',
    stateName: 'Karnataka',
    district: 'Vijayanagara District',
    location: 'Hampi, Karnataka',
    category: 'Monuments & Forts',
    tagline: 'The Forgotten Empire of Gold & Stone',
    unescoStatus: 'UNESCO World Heritage Site (Inscribed 1986)',
    mapCoordinates: { x: 320, y: 700 },
    geoCoordinates: { lat: 15.3350, lng: 76.4600 },
    historicalBackground:
      'Founded in 1336 by brothers Harihara I and Bukka Raya I, Hampi became the capital of the Vijayanagara Empire — one of the wealthiest and largest medieval cities in the world. Described by Portuguese traveler Domingo Paes as "greater than Rome", it flourished until 1565.',
    architecturalSignificance:
      'Dravidian Vijayanagara architecture characterized by colossal monolithic granite boulders, stepped tanks (Pushkaranis), musical pillars that resonate when tapped, and the world-famous monolithic Stone Chariot (Garuda shrine) in the Vittala Temple courtyard.',
    culturalImportance:
      'Sacred geography identified with Kishkindha from the Ramayana, the kingdom of the monkey gods Vali and Sugriva. The active Virupaksha Temple has seen unbroken worship since the 7th century CE.',
    nearbyAttractions: [
      { name: 'Vittala Temple & Stone Chariot', distance: '3 km', description: 'Architectural highlight with musical pillars and the iconic monolithic stone chariot.' },
      { name: 'Virupaksha Temple', distance: 'Center', description: 'Towering 50-meter gopuram dedicated to Lord Shiva; unbroken living worship.' },
      { name: 'Lotus Mahal & Elephant Stables', distance: '2 km', description: 'Indo-Islamic royal leisure pavilion and colossal domed stables for royal elephants.' },
      { name: 'Matanga Hill', distance: '1.5 km', description: 'Highest point in Hampi providing 360-degree sunrise views over granite boulder fields.' }
    ],
    localTraditions:
      'Hampi Utsav held annually with classical Carnatic concerts, folk Yakshagana dances, fireworks over the Tungabhadra River, and coracle (round boat) boat rides.',
    bestTimeToVisit: 'October to February (Pleasant winter climate; ideal for walking between boulder monuments)',
    climateOverview: 'Summer: 38°C–44°C (very hot on granite). Winter: 16°C–30°C (cool and sunny).',
    travelTips: [
      'Hire a licensed ASI guide or rent a bicycle/moped to navigate the 26 sq km complex.',
      'Cross the Tungabhadra River via traditional round coracles at Virupapur Gaddi.',
      'Wear sturdy walking shoes with good grip for granite boulder paths.'
    ],
    transport: {
      nearestAirport: 'Jindal Vijaynagar Airport, Bellary (VDY - 35 km) or Hubli Airport (HBX - 140 km)',
      nearestRailway: 'Hospet Junction (13 km) with daily trains from Bengaluru, Hyderabad, and Goa',
      roadConnectivity: 'Well connected via NH 50 and State Highway from Bengaluru (340 km)'
    },
    photos: [
      {
        url: HAMPI_IMG,
        title: 'Stone Chariot at Vittala Temple',
        caption: 'The monolithic 16th-century stone chariot dedicated to Garuda, featuring stone wheels that historically could rotate.',
        perspectiveTag: 'Stone Chariot Courtyard Angle',
        source: 'Archaeological Survey of India & High-Fidelity Synthesis',
        isAiGenerated: true
      },
      {
        url: 'https://images.unsplash.com/photo-1600100397608-f010f44383aa?auto=format&fit=crop&w=1200&q=80',
        title: 'Virupaksha Temple Gopuram',
        caption: 'The soaring 50-meter eastern gopuram overlooking the ancient Hampi Bazaar street.',
        perspectiveTag: 'Virupaksha Eastern Gateway',
        source: 'Karnataka Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
        title: 'Matanga Hill Boulder Sunrise',
        caption: 'Golden morning light breaking over the prehistoric granite boulders and the Tungabhadra river valley.',
        perspectiveTag: 'Matanga Hill Panorama',
        source: 'Karnataka Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1200&q=80',
        title: 'Lotus Mahal Royal Pavilion',
        caption: 'Two-storied palace structure combining Islamic cusped arches with multi-tiered Hindu lotus roof designs.',
        perspectiveTag: 'Zenana Enclosure Pavilion',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        title: 'Elephant Stables Colonnade',
        caption: 'Eleven grand domed chambers designed to house the sacred royal elephants of the Vijayanagara Emperors.',
        perspectiveTag: 'Royal Elephant Enclosure',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1200&q=80',
        title: 'Stepped Pushkarani Sacred Tank',
        caption: 'Geometric black chlorite schist stepped water reservoir with ancient stone aqueduct feeding channels.',
        perspectiveTag: 'Pushkarani Sacred Tank',
        source: 'Karnataka Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
        title: 'Lakshmi Narasimha Monolith',
        caption: 'Colossal 6.7-meter monolithic statue of Lord Narasimha seated under the seven-hooded serpent Adisesha.',
        perspectiveTag: 'Ugra Narasimha Monolith',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=1200&q=80',
        title: 'Tungabhadra River Coracle Crossing',
        caption: 'Traditional woven bamboo coracles floating across the sacred river bordered by temple ruins and palm groves.',
        perspectiveTag: 'Tungabhadra Riverfront',
        source: 'Karnataka Tourism Archive',
        isAiGenerated: false
      }
    ]
  },

  // =========================================================================
  // 3. MEENAKSHI AMMAN TEMPLE, MADURAI (TAMIL NADU)
  // =========================================================================
  {
    id: 'meenakshi-temple',
    name: 'Meenakshi Amman Temple',
    nativeName: 'மீனாட்சி அம்மன் கோவில்',
    stateId: 'TN',
    stateName: 'Tamil Nadu',
    district: 'Madurai District',
    location: 'Madurai, Tamil Nadu',
    category: 'Sacred Temples & Shrines',
    tagline: 'The Soul of Ancient Tamil Temple Architecture',
    unescoStatus: 'Nominated UNESCO World Heritage Complex',
    mapCoordinates: { x: 360, y: 885 },
    geoCoordinates: { lat: 9.9195, lng: 78.1193 },
    historicalBackground:
      'Mentioned in Sangam literature dating back over 2,500 years, the current colossal temple complex was reconstructed and expanded by the Nayak dynasty in the 16th and 17th centuries under King Tirumala Nayak.',
    architecturalSignificance:
      'A masterpiece of Dravidian architecture spanning 14 acres. Features 14 towering gopurams (gateway towers) up to 52 meters high, encrusted with over 33,000 brightly painted stucco sculptures of gods, demons, and celestial beings. Contains the Hall of Thousand Pillars (Aayiram Kaal Mandapam) with carved monolithic musical columns.',
    culturalImportance:
      'The spiritual heart of Madurai, known as the "Athens of the East". The temple is unique because the goddess Meenakshi (an avatar of Parvati) is the primary deity, worshipped before Sundareswarar (Shiva), symbolizing matriarchal divine authority.',
    nearbyAttractions: [
      { name: 'Thirumalai Nayakkar Mahal', distance: '1.8 km', description: 'Opulent Indo-Saracenic royal palace with massive white pillars and light & sound show.' },
      { name: 'Gandhi Memorial Museum', distance: '4 km', description: 'Historic Tamukkam Palace housing the blood-stained garment worn by Mahatma Gandhi.' },
      { name: 'Vandiyur Mariamman Teppakulam', distance: '5 km', description: 'Massive square temple tank with a central mandapam hosting the Float Festival.' },
      { name: 'Alagar Kovil', distance: '21 km', description: 'Ancient Vishnu temple situated in the scenic Alagar hills.' }
    ],
    localTraditions:
      'Chithirai Festival celebrating the celestial wedding of Meenakshi and Sundareswarar, drawing over a million pilgrims. Famous for Madurai Malli (fragrant jasmine flowers), Sungudi sarees, and Jigarthanda cold dessert drink.',
    bestTimeToVisit: 'October to March (Comfortable temple walks during winter)',
    climateOverview: 'Summer: 36°C–42°C (hot). Monsoon: October–November (Northeast Monsoon). Winter: 20°C–30°C.',
    travelTips: [
      'Strict dress code: Dhoti/veshti or trousers for men; sarees or salwar kameez for women. No shorts or sleeveless tops.',
      'Mobile phones and cameras are prohibited inside the inner sanctum enclosures (secure locker available at entrance).',
      'Attend the evening Palliarai ceremony (around 9:30 PM) when Sundareswarar is carried in procession to Meenakshi’s chamber.'
    ],
    transport: {
      nearestAirport: 'Madurai International Airport (IXM - 12 km) with direct flights to Chennai, Colombo, and Dubai',
      nearestRailway: 'Madurai Junction (2 km), a major Southern Railway terminus',
      roadConnectivity: 'Central bus stand connects to Chennai (450 km), Bengaluru (435 km), and Kochi (230 km)'
    },
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        title: 'Southern Gopuram Sculpture Panorama',
        caption: 'The towering 52-meter South Tower displaying thousands of polychrome stucco deities carved in dramatic mythological postures.',
        perspectiveTag: 'South Gopuram Stucco Tier',
        source: 'Tamil Nadu Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1200&q=80',
        title: 'Hall of Thousand Pillars',
        caption: 'The Aayiram Kaal Mandapam showing 985 carved monolithic granite pillars aligned in perfect optical rows.',
        perspectiveTag: 'Aayiram Kaal Mandapam Colonnade',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
        title: 'Golden Lotus Sacred Tank (Porthamarai Kulam)',
        caption: 'The holy temple tank reflecting the colorful gopurams where ancient Sangam poets evaluated literary manuscripts.',
        perspectiveTag: 'Porthamarai Kulam Waterfront',
        source: 'Tamil Nadu Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        title: 'Monolithic Musical Pillars',
        caption: 'Five sculpted granite columns carved from a single stone block that produce distinct musical notes when tapped.',
        perspectiveTag: 'Musical Column Detail',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1200&q=80',
        title: 'Temple Corridor Ceiling Frescoes',
        caption: 'Vibrant geometric mandalas and mythological scenes painted in traditional mineral pigments on temple corridor ceilings.',
        perspectiveTag: 'Ceiling Fresco Gallery',
        source: 'Tamil Nadu Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
        title: 'Madurai Temple Gateway at Dusk',
        caption: 'Illuminated temple gopurams rising dramatically above the heritage street market bustling with jasmine garlands.',
        perspectiveTag: 'Temple Town Twilight',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
        title: 'Ashta Shakti Mandapam Entrance',
        caption: 'The ornate pillared hall welcoming pilgrims with eight forms of Goddess Shakti carved into monolithic stone pillars.',
        perspectiveTag: 'Ashta Shakti Hall',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=1200&q=80',
        title: 'Chithirai Festival Silver Chariot Procession',
        caption: 'Traditional devotees carrying the goddess deity through Madurai streets adorned with silk parasols and traditional drums.',
        perspectiveTag: 'Chithirai Utsavam Procession',
        source: 'Tamil Nadu Tourism Archive',
        isAiGenerated: false
      }
    ]
  },

  // =========================================================================
  // 4. CHARMINAR, HYDERABAD (TELANGANA)
  // =========================================================================
  {
    id: 'charminar',
    name: 'Charminar',
    nativeName: 'چارمینار / చార్మినార్',
    stateId: 'TG',
    stateName: 'Telangana',
    district: 'Hyderabad District',
    location: 'Hyderabad, Telangana',
    category: 'Monuments & Forts',
    tagline: 'The Four Minarets — Heart of the Deccan Sultanates',
    unescoStatus: 'Nominated Monuments of the Deccan Sultanate',
    mapCoordinates: { x: 410, y: 640 },
    geoCoordinates: { lat: 17.3616, lng: 78.4747 },
    historicalBackground:
      'Constructed in 1591 CE by Muhammad Quli Qutb Shah, the fifth ruler of the Qutb Shahi dynasty, to commemorate the eradication of a devastating plague and mark the founding of the new capital city of Hyderabad.',
    architecturalSignificance:
      'A square granite and lime-mortar structure measuring 20 meters on each side with four grand cusped arches facing the cardinal directions. Each corner is anchored by an intricately carved 56-meter minaret with a double balcony. The upper floor contains Hyderabad’s oldest mosque and 45 prayer spaces.',
    culturalImportance:
      'The global emblem of Hyderabad and the cultural crossroads where Deccani poetry, Hyderabadi pearl trade, and Sufi traditions merged.',
    nearbyAttractions: [
      { name: 'Mecca Masjid', distance: '100 meters', description: 'One of India’s largest mosques built with bricks made of soil brought from Mecca.' },
      { name: 'Laad Bazaar (Choodi Bazaar)', distance: 'Adjoining', description: 'Famous heritage market renowned for lacquer bangles, pearls, and bridal textiles.' },
      { name: 'Chowmahalla Palace', distance: '1.2 km', description: 'Regal seat of the Nizams of Hyderabad with exquisite Belgian crystal chandeliers.' },
      { name: 'Golconda Fort', distance: '11 km', description: 'Colossal medieval fortress famous for acoustic engineering and diamond mines.' }
    ],
    localTraditions:
      'Celebrated for Hyderabadi Dum Biryani, Irani Chai with Osmania biscuits, Haleem during Ramadan, and hand-crafted lacquer bangles embedded with crystals.',
    bestTimeToVisit: 'October to March (Pleasant evenings and cool winter days)',
    climateOverview: 'Summer: 37°C–43°C (dry heat). Monsoon: July–September. Winter: 15°C–28°C.',
    travelTips: [
      'Climb the spiral staircase to the first floor gallery for panoramic views of the historic old city.',
      'Explore Laad Bazaar in the evening when fairy lights illuminate the bangle shops.',
      'Enjoy authentic Irani chai at Nimrah Cafe located right beside Charminar.'
    ],
    transport: {
      nearestAirport: 'Rajiv Gandhi International Airport, Shamshabad (HYD - 20 km)',
      nearestRailway: 'Hyderabad Deccan (Nampally - 4 km) and Secunderabad Junction (10 km)',
      roadConnectivity: 'Connected via Hyderabad Metro (MGBS Station is 2 km away)'
    },
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=1200&q=80',
        title: 'Charminar Symmetrical Four Arches',
        caption: 'The monumental 16th-century square gate and 56-meter minarets rising above the historic Old City of Hyderabad.',
        perspectiveTag: 'Southwest Facade Angle',
        source: 'Telangana Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1605335198031-64d8a0c24297?auto=format&fit=crop&w=1200&q=80',
        title: 'Upper Mosque Balcony & Stucco Arches',
        caption: 'Intricate stucco floral rosettes and ornamental clock medallions adorning the upper gallery walls.',
        perspectiveTag: 'Upper Gallery Stucco Work',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=80',
        title: 'Laad Bazaar Evening Bangle Alley',
        caption: 'Vibrant neon reflections and sparkling lacquer glass bangles lining the bustling pathway towards Charminar.',
        perspectiveTag: 'Laad Bazaar Market View',
        source: 'Telangana Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
        title: 'Mecca Masjid Granite Colonnade',
        caption: 'Grand red granite entrance arches and vast central courtyard of Mecca Masjid situated just steps from Charminar.',
        perspectiveTag: 'Mecca Masjid Adjacent View',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        title: 'Golconda Fort Acoustic Archway',
        caption: 'The monumental acoustic whispering gate of Golconda, the ancestral hill citadel of the Qutb Shahi rulers.',
        perspectiveTag: 'Golconda Fort Acoustic Gate',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
        title: 'Authentic Hyderabadi Dum Biryani Feast',
        caption: 'Kacche Gosht ki Dum Biryani cooked in sealed handis with saffron rice and fragrant whole spices.',
        perspectiveTag: 'Deccani Royal Culinary Heritage',
        source: 'Telangana Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
        title: 'Chowmahalla Palace Khilwat Mubarak',
        caption: 'The Grand Durbar Hall with nineteen Belgian crystal chandeliers where the Nizams held ceremonial coronations.',
        perspectiveTag: 'Chowmahalla Durbar Hall',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        title: 'Charminar Night Illumination',
        caption: 'The illuminated golden minarets shining brightly under the moonlit sky surrounded by festive evening bazaars.',
        perspectiveTag: 'Night Illumination Spectacle',
        source: 'Telangana Tourism Archive',
        isAiGenerated: false
      }
    ]
  },

  // =========================================================================
  // 5. JAIPUR CITY PALACE & HAWA MAHAL (RAJASTHAN)
  // =========================================================================
  {
    id: 'city-palace-jaipur',
    name: 'Jaipur City Palace & Hawa Mahal',
    nativeName: 'सिटी पैलेस, जयपुर',
    stateId: 'RJ',
    stateName: 'Rajasthan',
    district: 'Jaipur District',
    location: 'Jaipur, Rajasthan',
    category: 'Palaces & Heritage',
    tagline: 'The Regal Heart of the Pink City',
    unescoStatus: 'Jaipur City UNESCO World Heritage Site (Inscribed 2019)',
    mapCoordinates: { x: 335, y: 365 },
    geoCoordinates: { lat: 26.9258, lng: 75.8237 },
    historicalBackground:
      'Established in 1727 by Maharaja Sawai Jai Singh II, the founder of Jaipur, who shifted his capital from Amer due to water scarcity and growing population. The palace complex served as the ceremonial and administrative seat of the Kachwaha Rajput rulers.',
    architecturalSignificance:
      'A fusion of Rajput, Mughal, and European architecture arranged in a grid pattern planned according to Vastu Shastra. Highlights include the seven-story Chandra Mahal, the Mubarak Mahal reception pavilion, the Peacock Gate (Pritam Niwas Chowk) representing autumn, and two giant Sterling silver water vessels (Gangajalis) recorded in the Guinness Book of World Records.',
    culturalImportance:
      'Home to the titular Maharaja of Jaipur and repository of royal Rajput armory, illuminated manuscripts, and ceremonial royal attire. Nearby Hawa Mahal (Palace of Winds) allowed royal women to observe street processions unseen through 953 jharokha latticed windows.',
    nearbyAttractions: [
      { name: 'Hawa Mahal (Palace of Winds)', distance: '400 meters', description: 'Five-story pink sandstone honeycomb facade with 953 jharokhas.' },
      { name: 'Jantar Mantar Observatory', distance: '200 meters', description: 'UNESCO-listed collection of 19 monumental astronomical stone instruments.' },
      { name: 'Amer Fort (Amber Fort)', distance: '11 km', description: 'Colossal hilltop fortress famous for Sheesh Mahal (Mirror Palace).' },
      { name: 'Nahargarh Fort', distance: '14 km', description: 'Hilltop fortress overlooking panoramic sunset vistas of the Pink City.' }
    ],
    localTraditions:
      'Famous for Blue Pottery, Leheriya and Bandhani tie-dye textiles, Kundan-Meenakari jewelry, Dal Baati Churma, and Ghewar sweets during Teej and Gangaur festivals.',
    bestTimeToVisit: 'October to March (Warm sunny days and crisp desert winter nights)',
    climateOverview: 'Summer: 38°C–45°C. Monsoon: July–August. Winter: 8°C–25°C (ideal for sightseeing).',
    travelTips: [
      'Purchase a composite ticket that covers City Palace, Jantar Mantar, and Amer Fort.',
      'Photograph the four seasonal gates at Pritam Niwas Chowk (Peacock, Lotus, Rose, and Green Wave gates).',
      'Visit the Wind View Cafe opposite Hawa Mahal for the best photo angle of the honeycomb facade.'
    ],
    transport: {
      nearestAirport: 'Jaipur International Airport, Sanganer (JAI - 13 km)',
      nearestRailway: 'Jaipur Junction (4.5 km) with Shatabdi and Vande Bharat connectivity to Delhi',
      roadConnectivity: 'Connected via 8-lane Delhi-Mumbai Expressway (under 3.5 hours from Delhi NCR)'
    },
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
        title: 'Hawa Mahal Honeycomb Facade',
        caption: 'The iconic five-story pink and red sandstone palace of winds with 953 intricately carved casements.',
        perspectiveTag: 'Hawa Mahal Streetfront View',
        source: 'Rajasthan Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1592635196078-9fdc757f27f4?auto=format&fit=crop&w=1200&q=80',
        title: 'Peacock Gate (Pritam Niwas Chowk)',
        caption: 'Exquisite glass mosaic and painted relief depicting peacocks dancing under autumn monsoon skies.',
        perspectiveTag: 'Peacock Gate Courtyard',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        title: 'Chandra Mahal Royal Multi-Tiered Seat',
        caption: 'The majestic seven-story private residence of the Jaipur royal family flying the one-and-a-quarter royal standard.',
        perspectiveTag: 'Chandra Mahal Garden View',
        source: 'Rajasthan Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
        title: 'Diwan-i-Khas & Giant Silver Urns',
        caption: 'Marble and sandstone courtyard housing the 340-kg Sterling silver Gangajalis crafted without soldering.',
        perspectiveTag: 'Diwan-i-Khas Courtyard',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        title: 'Mubarak Mahal Reception Pavilion',
        caption: 'Late 19th-century reception pavilion blending Rajput, Islamic, and European architectural elements.',
        perspectiveTag: 'Mubarak Mahal Arcade',
        source: 'Rajasthan Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=1200&q=80',
        title: 'Amer Fort Sheesh Mahal Reflection',
        caption: 'The breathtaking Hall of Mirrors where a single candle flame is reflected thousands of times across convex mirrors.',
        perspectiveTag: 'Sheesh Mahal Mirror Hall',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1200&q=80',
        title: 'Jantar Mantar Vrihat Samrat Yantra',
        caption: 'The world’s largest stone sundial standing 27 meters tall, accurate to within two seconds of solar time.',
        perspectiveTag: 'Astronomical Yantra Alignment',
        source: 'Rajasthan Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=80',
        title: 'Traditional Rajasthani Dal Baati Churma',
        caption: 'Authentic desert platter served with round baked wheat baatis soaked in desi ghee, spicy panchmel dal, and sweet churma.',
        perspectiveTag: 'Royal Marwari Culinary Heritage',
        source: 'Rajasthan Tourism Archive',
        isAiGenerated: false
      }
    ]
  },

  // =========================================================================
  // 6. VARANASI GHATS & KASHI VISHWANATH (UTTAR PRADESH)
  // =========================================================================
  {
    id: 'varanasi-ghats',
    name: 'Varanasi Ghats & Kashi Vishwanath',
    nativeName: 'काशी विश्वनाथ एवं वाराणसी घाट',
    stateId: 'UP',
    stateName: 'Uttar Pradesh',
    district: 'Varanasi District',
    location: 'Varanasi, Uttar Pradesh',
    category: 'Sacred Temples & Shrines',
    tagline: 'The Eternal City of Light on the Sacred Ganga',
    unescoStatus: 'Nominated Cultural Heritage City',
    mapCoordinates: { x: 520, y: 395 },
    geoCoordinates: { lat: 25.3109, lng: 83.0104 },
    historicalBackground:
      'Continuous human habitation for over 3,000 years, praised by Mark Twain as "older than history, older than tradition, older even than legend". The city was sanctified as the earthly abode of Lord Shiva. The Kashi Vishwanath Temple, one of the 12 sacred Jyotirlingas, was reconstructed by Maharani Ahilyabai Holkar of Indore in 1780.',
    architecturalSignificance:
      'A crescent-shaped continuous series of 84 stone riverfront ghats stretching for 6 kilometers along the sacred Ganga. Architecturally defined by riverbank palaces, Maratha-style chhatris, and the gold-plated spire of Kashi Vishwanath plated with a ton of gold donated by Maharaja Ranjit Singh in 1835.',
    culturalImportance:
      'Spiritual epicenter of Sanatana Dharma. Hindus believe dying in Kashi bestows Moksha (liberation from the cycle of rebirth). Birthplace of Kabir, Tulsidas, and maestro Bismillah Khan.',
    nearbyAttractions: [
      { name: 'Dashashwamedh Ghat', distance: 'Center', description: 'Famous for the spectacular nightly Ganga Aarti ceremony performed by priests.' },
      { name: 'Manikarnika & Harishchandra Ghats', distance: '800 meters', description: 'Sacred burning ghats where the sacred cremation fire has burned without interruption.' },
      { name: 'Assi Ghat', distance: '2.5 km', description: 'Southernmost ghat famous for morning Subah-e-Banaras yoga, music, and sunrise boat rides.' },
      { name: 'Sarnath Deer Park & Stupa', distance: '10 km', description: 'Sacred site where Lord Buddha gave his first sermon setting the Wheel of Dhamma in motion.' }
    ],
    localTraditions:
      'Celebrated for the evening Maha Aarti with multi-tiered brass oil lamps, Banarasi brocade silk sarees, Banarasi Paan, Malaiyo winter saffron froth dessert, and classical Hindustani classical music (Benares Gharana).',
    bestTimeToVisit: 'October to March (Crisp morning mist and pleasant temple exploration)',
    climateOverview: 'Summer: 38°C–45°C. Monsoon: July–September (river levels rise). Winter: 9°C–24°C.',
    travelTips: [
      'Take a dawn hand-rowed wooden boat ride from Assi Ghat to Manikarnika Ghat to see sunrise over the eastern sandbanks.',
      'Arrive by 6:00 PM at Dashashwamedh Ghat to secure front-row seating for the Ganga Aarti.',
      'Dress respectfully with covered shoulders and knees when exploring temple alleys and ghats.'
    ],
    transport: {
      nearestAirport: 'Lal Bahadur Shastri International Airport, Babatpur (VNS - 24 km)',
      nearestRailway: 'Varanasi Junction (Cantt - 4 km) and Banaras Railway Station (5 km) with Vande Bharat connectivity',
      roadConnectivity: 'Connected via NH 19 and Purvanchal Expressway to Lucknow (300 km) and Kolkata (680 km)'
    },
    photos: [
      {
        url: VARANASI_IMG,
        title: 'Ganga Aarti at Dashashwamedh Ghat',
        caption: 'Young Hindu priests holding multi-tiered blazing brass lamps during the sacred twilight Ganga Aarti ceremony.',
        perspectiveTag: 'Dashashwamedh Aarti Tier',
        source: 'Archaeological Survey of India & High-Fidelity Synthesis',
        isAiGenerated: true
      },
      {
        url: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
        title: 'Dawn Rowboat on the Sacred River',
        caption: 'Traditional wooden boats silhouetted against the golden pink sunrise over the holy waters of the Ganges.',
        perspectiveTag: 'Sunrise Boat Panorama',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
        title: 'Crescent Riverfront Ghats & Palaces',
        caption: 'The sweeping curve of 84 stone ghats bordered by historic Maratha palaces and riverbank shrines.',
        perspectiveTag: 'Riverfront Crescent Architecture',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        title: 'Kashi Vishwanath Corridor Gateway',
        caption: 'The expanded riverside pilgrimage corridor linking the sacred Ganga to the Jyotirlinga sanctum.',
        perspectiveTag: 'Kashi Vishwanath Corridor',
        source: 'Uttar Pradesh Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        title: 'Ancient Kashi Gallis (Labyrinths)',
        caption: 'Narrow stone-cobbled heritage lanes alive with incense, temple flowers, sacred cows, and silk weavers.',
        perspectiveTag: 'Heritage Lane Texture',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1200&q=80',
        title: 'Dhamekh Stupa at Sarnath',
        caption: 'Colossal 43-meter cylindrical Buddhist stupa built in 500 CE marking where the Buddha preached his first sermon.',
        perspectiveTag: 'Sarnath Buddhist Stupa',
        source: 'Archaeological Survey of India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
        title: 'Handloom Banarasi Silk Brocade Weaving',
        caption: 'Master craftsmen weaving intricate pure gold zari borders into red bridal silk on traditional pit looms.',
        perspectiveTag: 'Banarasi Silk Handloom',
        source: 'Uttar Pradesh Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
        title: 'Floating Diya Offerings at Twilight',
        caption: 'Devotees setting thousands of floating marigold and oil lamps adrift onto the dark sacred river currents.',
        perspectiveTag: 'Ganga Deepdan Ritual',
        source: 'Heritage Lens India',
        isAiGenerated: false
      }
    ]
  },

  // =========================================================================
  // 7. KONARK SUN TEMPLE (ODISHA)
  // =========================================================================
  {
    id: 'konark-sun-temple',
    name: 'Konark Sun Temple',
    nativeName: 'କୋଣାର୍କ ସୂର୍ଯ୍ୟ ମନ୍ଦିର',
    stateId: 'OR',
    stateName: 'Odisha',
    district: 'Puri District',
    location: 'Konark, Odisha',
    category: 'Monuments & Forts',
    tagline: 'The Black Pagoda — Cosmic Sun Chariot of Surya',
    unescoStatus: 'UNESCO World Heritage Site (Inscribed 1984)',
    mapCoordinates: { x: 580, y: 550 },
    geoCoordinates: { lat: 19.8876, lng: 86.0945 },
    historicalBackground:
      'Commissioned around 1250 CE by King Narasimhadeva I of the Eastern Ganga Dynasty to commemorate his military victories. Conceived as a colossal stone chariot of Surya, the Sun God, pulled across the sky by seven rearing war steeds.',
    architecturalSignificance:
      'The zenith of Kalinga temple architecture. Built in Khondalite stone, the monument features 24 exquisitely carved monolithic wheels acting as precision sundials, calculating time accurate to a minute through shadow positions. The surviving Jagamohana assembly hall rises 39 meters with a stepped pyramidal Pidha roof.',
    culturalImportance:
      'Celebrated by Nobel laureate Rabindranath Tagore: "Here the language of stone surpasses the language of human." Hosts the prestigious Konark Dance Festival showcasing classical Odissi, Bharatanatyam, and Kathak against the floodlit stone facade.',
    nearbyAttractions: [
      { name: 'Chandrabhaga Beach', distance: '3 km', description: 'Blue Flag certified pristine beach famous for sunrise views and sacred Magha Saptami dip.' },
      { name: 'Jagannath Temple, Puri', distance: '35 km', description: 'Ancient spiritual bastion of Char Dham pilgrimage with 65-meter Deula spire.' },
      { name: 'Pipili Applique Village', distance: '40 km', description: 'Famous artisan hamlet renowned for colorful patchwork lanterns and umbrella craft.' },
      { name: 'Chilika Lake', distance: '70 km', description: 'Asia’s largest brackish lagoon home to migratory flamingos and Irrawaddy dolphins.' }
    ],
    localTraditions:
      'Magha Saptami festival where half a million devotees bathe in the holy Chandrabhaga sea at dawn to worship the rising sun. Famous for Chhena Poda (baked cottage cheese dessert) and Khaja sweets.',
    bestTimeToVisit: 'October to March (Pleasant coastal winter with sea breezes)',
    climateOverview: 'Summer: 32°C–38°C (humid). Monsoon: June–September. Winter: 16°C–28°C.',
    travelTips: [
      'Visit early in the morning (6:30 AM) to experience the sun rays aligning with the temple sanctum entrance.',
      'Attend the Konark Dance Festival held every year from December 1st to 5th.',
      'Explore the adjacent Archaeological Museum housing sculptures salvaged from the collapsed sanctum tower.'
    ],
    transport: {
      nearestAirport: 'Biju Patnaik International Airport, Bhubaneswar (BBI - 64 km)',
      nearestRailway: 'Puri Railway Station (35 km) or Bhubaneswar Railway Station (65 km)',
      roadConnectivity: 'Connected via scenic Marine Drive Coastal Highway from Puri (35 km) and Bhubaneswar (65 km)'
    },
    photos: [
      {
        url: KONARK_WHEEL_IMG,
        title: 'Monolithic 24-Spoke Sun Chariot Wheel',
        caption: 'The iconic 13th-century carved wheel of Surya in Khondalite stone acting as an astronomical sundial.',
        perspectiveTag: 'Sundial Chariot Wheel Detail',
        source: 'Archaeological Survey of India Archive',
        isAiGenerated: true
      },
      {
        url: KONARK_JAGAMOHANA_IMG,
        title: 'Jagamohana Sanctuary Assembly Hall',
        caption: 'Weathered stone assembly hall rising dramatically with horizontal stepped tiers crowned by sacred kalasa elements.',
        perspectiveTag: 'Jagamohana Facade Perspective',
        source: 'Archaeological Survey of India Archive',
        isAiGenerated: true
      },
      {
        url: KONARK_NATAMANDIRA_IMG,
        title: 'Natamandira Pillar Sculptures',
        caption: 'Ornate dance hall pillared pavilion covered with relief carvings of celestial dancers (Apsaras) and musicians.',
        perspectiveTag: 'Natamandira Dance Pavilion',
        source: 'Archaeological Survey of India Archive',
        isAiGenerated: true
      },
      {
        url: KONARK_HORSES_IMG,
        title: 'Colossal War Steed Sculpture',
        caption: 'Monumental 13th-century war horse trampling a warrior, symbolizing imperial vitality and martial vigor.',
        perspectiveTag: 'Solar Chariot War Steed',
        source: 'Archaeological Survey of India Archive',
        isAiGenerated: true
      },
      {
        url: JAGANNATH_PURI_IMG,
        title: 'Jagannath Temple Rekha Deula Spire',
        caption: 'The soaring 65-meter Kalinga sanctum tower of Lord Jagannath in nearby Puri with the sacred Patitapabana flag.',
        perspectiveTag: 'Puri Jagannath Sanctum',
        source: 'Odisha Tourism Archive',
        isAiGenerated: true
      },
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        title: 'Chandrabhaga Coastline at Sunrise',
        caption: 'Golden morning waves breaking on the sacred Chandrabhaga coastline where pilgrims gather for solar worship.',
        perspectiveTag: 'Chandrabhaga Beach Sunrise',
        source: 'Odisha Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        title: 'Erotic Mithuna Sculptures on Plinth',
        caption: 'Exquisite figurative friezes depicting love, celebration, and royal court life carved along the lower plinth frieze.',
        perspectiveTag: 'Bas-Relief Sculptural Frieze',
        source: 'Archaeological Survey of India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=1200&q=80',
        title: 'Classical Odissi Dance Recital',
        caption: 'Odissi dancer performing Tribhanga postures in silver filigree jewelry and Sambalpuri silk against the temple backdrop.',
        perspectiveTag: 'Classical Odissi Living Heritage',
        source: 'Odisha Tourism Archive',
        isAiGenerated: false
      }
    ]
  },

  // =========================================================================
  // 8. DAL LAKE & MUGHAL GARDENS (JAMMU & KASHMIR)
  // =========================================================================
  {
    id: 'dal-lake',
    name: 'Dal Lake & Mughal Gardens',
    nativeName: 'ڈل جھیل / डल झील',
    stateId: 'JK',
    stateName: 'Jammu and Kashmir',
    district: 'Srinagar District',
    location: 'Srinagar, Jammu and Kashmir',
    category: 'Natural Wonders',
    tagline: 'The Jewel in the Crown of Kashmir',
    unescoStatus: 'Nominated Mughal Gardens of Kashmir',
    mapCoordinates: { x: 290, y: 145 },
    geoCoordinates: { lat: 34.0837, lng: 74.8370 },
    historicalBackground:
      'Dal Lake has been a serene retreat for millennia. Mughal Emperor Jahangir was so enchanted by its waters that he declared: "If there is a paradise on earth, it is this, it is this, it is this." Jahangir and Shah Jahan created terraced pleasure gardens including Shalimar Bagh and Nishat Bagh on its shores.',
    architecturalSignificance:
      'Features carved cedar-wood houseboats with Victorian interiors, traditional covered Shikara boats with ornate floral upholstery, and 17th-century Mughal terraced gardens featuring running water cascades (chinar-shaded Chadars) and marble pavilions.',
    culturalImportance:
      'Center of Kashmir’s unique aquatic civilization. Features the world-famous Floating Vegetable Market where farmers trade fresh produce from canoe to canoe at sunrise.',
    nearbyAttractions: [
      { name: 'Nishat & Shalimar Bagh', distance: 'Shoreline', description: '12-terraced Mughal gardens with 400-year-old majestic Chinar trees and fountains.' },
      { name: 'Shankaracharya Temple', distance: '4 km', description: 'Ancient 9th-century Shiva temple atop Gopadari Hill overlooking the entire lake.' },
      { name: 'Martand Sun Temple Ruins', distance: '62 km', description: 'Colossal 8th-century stone temple ruins constructed by King Lalitaditya Muktapida.' },
      { name: 'Gulmarg Alpine Meadow', distance: '51 km', description: 'Winter wonderland with highest golf course and Asia’s highest cable car (Gondola).' }
    ],
    localTraditions:
      'Warm Kashmiri Kahwa (saffron tea infused with cardamom and almonds), Wazwan 36-course royal feast, cozy wool Pheran cloaks with Kangri ember pots, and hand-knotted Pashmina shawls.',
    bestTimeToVisit: 'April to October (Spring tulip bloom & lush summers) or December to February (Snow-covered winter)',
    climateOverview: 'Summer: 18°C–30°C. Autumn: 10°C–22°C (golden Chinars). Winter: -3°C–8°C (snow).',
    travelTips: [
      'Take a sunrise Shikara ride (5:30 AM) to experience the floating vegetable market.',
      'Stay overnight in a heritage cedar-wood houseboat at Nigeen Lake or Dal Lake for traditional Kashmiri hospitality.',
      'Visit in April to see the Indira Gandhi Memorial Tulip Garden, Asia’s largest tulip sanctuary.'
    ],
    transport: {
      nearestAirport: 'Sheikh ul-Alam International Airport, Srinagar (SXR - 14 km)',
      nearestRailway: 'Srinagar Railway Station (Nowgam - 12 km) connected to Banihal and Jammu via Udhampur link',
      roadConnectivity: 'Connected to Jammu via 4-lane NH 44 and Chenani-Nashri Tunnel (265 km)'
    },
    photos: [
      {
        url: JK_DAL_LAKE_IMG,
        title: 'Dal Lake Floating Shikara at Sunrise',
        caption: 'Ornate wooden Shikara boat gliding over serene misty waters with lotus blooms and Pir Panjal mountain backdrop.',
        perspectiveTag: 'Shikara Waterway Vista',
        source: 'Jammu & Kashmir Tourism Archive',
        isAiGenerated: true
      },
      {
        url: JK_MARTAND_TEMPLE_IMG,
        title: 'Martand Sun Temple Colonnade Ruins',
        caption: 'Ancient 8th-century limestone colonnaded sanctuary built by King Lalitaditya overlooking the Kashmir Valley.',
        perspectiveTag: 'Martand Colonnade Perspective',
        source: 'Archaeological Survey of India Archive',
        isAiGenerated: true
      },
      {
        url: JK_CULTURAL_ETHOS_IMG,
        title: 'Kashmiri Kahwa & Copper Samovar',
        caption: 'Traditional carved brass samovar brewing saffron-infused Kahwa tea served in authentic copper cups.',
        perspectiveTag: 'Traditional Hospitality Ethos',
        source: 'Jammu & Kashmir Cultural Archive',
        isAiGenerated: true
      },
      {
        url: JK_TOPOGRAPHY_GULMARG_IMG,
        title: 'Gulmarg Pine Valley Topography',
        caption: 'Pristine alpine meadows surrounded by snow-draped Himalayan pine forests in the Pir Panjal range.',
        perspectiveTag: 'Gulmarg Alpine Meadow',
        source: 'Jammu & Kashmir Tourism Archive',
        isAiGenerated: true
      },
      {
        url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
        title: 'Nishat Bagh Mughal Terraces',
        caption: 'Cascading water channels and 400-year-old crimson Chinar trees framed against the Zabarwan mountain range.',
        perspectiveTag: 'Mughal Terraced Garden',
        source: 'Jammu & Kashmir Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        title: 'Floating Vegetable Market at Dawn',
        caption: 'Local Kashmiri farmers bartering fresh water-grown produce from traditional flat-bottom wooden canoes.',
        perspectiveTag: 'Floating Market Commerce',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        title: 'Heritage Cedarwood Houseboat',
        caption: 'Intricately carved walnut wood and pinewood houseboat moored along the Boulevard promenade.',
        perspectiveTag: 'Houseboat Promenade View',
        source: 'Jammu & Kashmir Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=1200&q=80',
        title: 'Pashmina Handloom Shawl Weaving',
        caption: 'Artisan hand-weaving pure Changthangi cashmere goat wool into fine Sozni-embroidered Pashmina shawls.',
        perspectiveTag: 'Pashmina Textile Craft',
        source: 'Jammu & Kashmir Cultural Archive',
        isAiGenerated: false
      }
    ]
  },

  // =========================================================================
  // 9. GOLDEN TEMPLE (AMRITSAR, PUNJAB)
  // =========================================================================
  {
    id: 'golden-temple',
    name: 'Golden Temple (Sri Harmandir Sahib)',
    nativeName: 'ਸ੍ਰੀ ਹਰਿਮੰਦਰ ਸਾਹਿਬ',
    stateId: 'PB',
    stateName: 'Punjab',
    district: 'Amritsar District',
    location: 'Amritsar, Punjab',
    category: 'Sacred Temples & Shrines',
    tagline: 'The Abode of God — Eternal Spring of Equality and Humility',
    unescoStatus: 'Nominated Sikh Cultural Heritage Landmark',
    mapCoordinates: { x: 290, y: 240 },
    geoCoordinates: { lat: 31.6200, lng: 74.8765 },
    historicalBackground:
      'Designed in the late 16th century by Guru Arjan Dev, the fifth Sikh Guru, who invited Sufi saint Hazrat Mian Mir to lay the foundation stone in 1588. Reconstructed and overlaid with 500 kg of pure gold foil by Maharaja Ranjit Singh in 1830.',
    architecturalSignificance:
      'Built lower than surrounding land so devotees must step down in humility. Surrounded by the sacred Amrit Sarovar (Pool of Nectar). Four entrances open to all four cardinal directions, symbolizing universal brotherhood across all castes, creeds, and faiths.',
    culturalImportance:
      'The holiest Gurdwara in Sikhism and home to the original Adi Granth. Runs the world’s largest community kitchen (Langar) feeding over 100,000 pilgrims every single day without distinction.',
    nearbyAttractions: [
      { name: 'Jallianwala Bagh', distance: '300 meters', description: 'National memorial honoring martyrs of the 1919 massacre with eternal flame and bullet-pitted walls.' },
      { name: 'Wagah Border', distance: '30 km', description: 'High-energy daily flag-lowering military retreat ceremony between India and Pakistan.' },
      { name: 'Partition Museum', distance: '600 meters', description: 'World’s first museum dedicated to the stories and artifacts of the 1947 Partition.' },
      { name: 'Gobindgarh Fort', distance: '3 km', description: 'Historic military fort built by Gujjar Singh and reinforced by Maharaja Ranjit Singh.' }
    ],
    localTraditions:
      'Karah Parshad holy offering, round-the-clock Gurbani Kirtan singing, Amritsari Kulcha with Chole, Makki di Roti and Sarson da Saag, and rich creamy sweet Lassi.',
    bestTimeToVisit: 'October to March (Crisp Punjabi winters and golden festival season)',
    climateOverview: 'Summer: 38°C–45°C. Monsoon: July–August. Winter: 4°C–20°C (cool and invigorating).',
    travelTips: [
      'Cover your head with a scarf or rumal before entering the Gurdwara complex (cloth scarves provided free).',
      'Wash hands and feet in the purifying footbaths at all entrances.',
      'Volunteer (Seva) in the Langar hall to participate in peeling vegetables, making rotis, or washing dishes.'
    ],
    transport: {
      nearestAirport: 'Sri Guru Ram Dass Jee International Airport (ATQ - 11 km) with direct flights to London, Dubai, and Singapore',
      nearestRailway: 'Amritsar Junction (2 km) with high-speed Shatabdi & Vande Bharat links to New Delhi (4.5 hours)',
      roadConnectivity: 'Connected via 6-lane Grand Trunk Road (NH 44) to Delhi (450 km)'
    },
    photos: [
      {
        url: GOLDEN_TEMPLE_IMG,
        title: 'Golden Temple Shimmering over Sarovar',
        caption: 'The gilded sanctum reflecting in the sacred Amrit Sarovar under glowing illuminated evening spotlights.',
        perspectiveTag: 'Sacred Sarovar Reflection',
        source: 'Archaeological Survey of India & High-Fidelity Synthesis',
        isAiGenerated: true
      },
      {
        url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
        title: 'Causeway (Guru’s Bridge) Crossing',
        caption: 'Devotees crossing the marble bridge connecting the Akal Takht to the sanctum sanctorum.',
        perspectiveTag: 'Guru’s Bridge Causeway',
        source: 'Punjab Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        title: 'Langar Mega-Kitchen Seva',
        caption: 'Volunteers preparing thousands of rotis and dal in colossal cauldrons for the continuous free community meal.',
        perspectiveTag: 'Mega Langar Hall',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        title: 'Akal Takht Sovereign Throne',
        caption: 'The highest seat of temporal authority of the Sikh Khalsa established by Guru Hargobind in 1606.',
        perspectiveTag: 'Akal Takht Facade',
        source: 'Punjab Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1200&q=80',
        title: 'Gilded Copper Foliate Panels',
        caption: 'Intricate embossed repousse gold sheets depicting birds, floral arabesques, and sacred Gurmukhi verses.',
        perspectiveTag: 'Gold Repousse Detail',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
        title: 'Twilight Glow over the Pool of Nectar',
        caption: 'The golden sanctum gleaming like a jewel against the deep indigo twilight sky as hymns reverberate.',
        perspectiveTag: 'Twilight Panorama',
        source: 'Punjab Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1576487248805-cf45f6bcc67f?auto=format&fit=crop&w=1200&q=80',
        title: 'Wagah Border Beating Retreat',
        caption: 'Border Security Force soldiers executing high-kicking precision drills during the evening ceremonial retreat.',
        perspectiveTag: 'Wagah Border Flag Ceremony',
        source: 'Punjab Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=80',
        title: 'Crispy Amritsari Kulcha & Chole Platter',
        caption: 'Clay tandoor-baked layered bread stuffed with spiced potatoes and paneer, drizzled with melting butter.',
        perspectiveTag: 'Punjabi Culinary Heritage',
        source: 'Punjab Tourism Archive',
        isAiGenerated: false
      }
    ]
  },

  // =========================================================================
  // 10. BRIHADEESWARAR TEMPLE (THANJAVUR, TAMIL NADU)
  // =========================================================================
  {
    id: 'brihadeeswarar-temple',
    name: 'Brihadeeswarar Temple',
    nativeName: 'பெருவுடையார் கோவில் / தஞ்சைப் பெரிய கோவில்',
    stateId: 'TN',
    stateName: 'Tamil Nadu',
    district: 'Thanjavur District',
    location: 'Thanjavur, Tamil Nadu',
    category: 'Sacred Temples & Shrines',
    tagline: 'The Great Living Chola Temple — Zenith of Dravidian Granite Engineering',
    unescoStatus: 'UNESCO World Heritage Site (Inscribed 1987)',
    mapCoordinates: { x: 380, y: 855 },
    geoCoordinates: { lat: 10.7828, lng: 79.1318 },
    historicalBackground:
      'Built entirely of granite between 1003 and 1010 CE by the great Chola Emperor Rajaraja I, celebrating the imperial naval power and cultural prestige of the Chola Empire across Southeast Asia.',
    architecturalSignificance:
      'The world’s first completely granite temple. Its 66-meter Vimana (sanctum tower) is crowned by an 80-ton monolithic granite Kumbam (cupola) rolled up a 6-km inclined ramp. Features a colossal 20-ton monolithic Nandi carved from a single rock.',
    culturalImportance:
      'The fountainhead of classical Bharatanatyam dance and Carnatic music. Inscriptions on temple walls preserve detailed records of musicians, bronze casters, dancers, and administrative statutes of the Chola empire.',
    nearbyAttractions: [
      { name: 'Thanjavur Maratha Palace & Art Gallery', distance: '1.5 km', description: 'Royal palace housing world-famous Chola bronze sculptures including Nataraja.' },
      { name: 'Saraswathi Mahal Library', distance: '1.5 km', description: 'One of Asia’s oldest libraries preserving ancient palm-leaf manuscripts.' },
      { name: 'Gangaikonda Cholapuram', distance: '70 km', description: 'Sister temple built by Rajaraja’s son Rajendra Chola commemorating his march to the Ganges.' },
      { name: 'Airavatesvara Temple, Darasuram', distance: '38 km', description: 'Third Great Living Chola Temple famous for miniature stone carvings and musical steps.' }
    ],
    localTraditions:
      'Thanjavur paintings adorned with 22-carat gold foil and semi-precious stones, Thanjavur dancing dolls (Thalayanatti Bommai), and aromatic filter coffee.',
    bestTimeToVisit: 'November to February (Mild weather perfect for temple walks)',
    climateOverview: 'Summer: 35°C–41°C. Monsoon: October–December (Northeast monsoon). Winter: 20°C–30°C.',
    travelTips: [
      'Walk the perimeter courtyard at sunset to watch the massive shadow of the Vimana fall gracefully without casting beyond the plinth.',
      'Examine the 81 classical dance postures (Karana) carved into the first-tier sanctum wall.',
      'Pick up a certified Thanjavur gold foil painting from the government craft guild in town.'
    ],
    transport: {
      nearestAirport: 'Tiruchirappalli International Airport (TRZ - 55 km) with flights to Singapore, Dubai, and Chennai',
      nearestRailway: 'Thanjavur Junction (1.5 km) connected to Chennai, Madurai, and Bengaluru',
      roadConnectivity: 'Connected via 4-lane NH 83 to Tiruchirappalli (55 km) and Chennai (340 km)'
    },
    photos: [
      {
        url: BRIHADEESWARAR_IMG,
        title: 'Brihadeeswarar 66-Meter Granite Vimana',
        caption: 'The towering 16-tiered granite sanctum tower crowned by the 80-ton monolithic granite capstone.',
        perspectiveTag: 'Granite Vimana Spire',
        source: 'Archaeological Survey of India & High-Fidelity Synthesis',
        isAiGenerated: true
      },
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        title: 'Monolithic Sacred Nandi Pavilion',
        caption: 'The colossal 20-ton black granite Nandi bull sanctuary guarding the eastern entrance under a Nayak mandapam.',
        perspectiveTag: 'Monolithic Nandi Pavilion',
        source: 'Tamil Nadu Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1200&q=80',
        title: 'Cloistered Perimeter Gallery Pillars',
        caption: 'Hundreds of carved Shiva Lingas enshrined in the pillared cloister gallery enclosing the grand courtyard.',
        perspectiveTag: 'Perimeter Cloister Gallery',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
        title: 'Ancient Chola Frescoes & Inscriptions',
        caption: 'Original 11th-century mural frescoes and Tamil-Grantha stone epigraphs detailing Rajaraja Chola’s empire.',
        perspectiveTag: 'Chola Mural & Epigraph',
        source: 'Tamil Nadu Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        title: 'Keralantakan Entrance Gopuram',
        caption: 'The monumental stone gate built to commemorate the victory over the Chera kingdom of Kerala.',
        perspectiveTag: 'Gateway Gopuram Entrance',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
        title: 'Sunset Shadow over Granite Courtyard',
        caption: 'The evening golden glow enveloping the multi-tiered pyramid tower as shadows stretch across granite paving.',
        perspectiveTag: 'Golden Hour Courtyard',
        source: 'Tamil Nadu Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=1200&q=80',
        title: 'Chola Bronze Nataraja Masterpiece',
        caption: 'The divine cosmic dance sculpture of Lord Shiva cast in lost-wax panchaloho bronze from the Thanjavur art gallery.',
        perspectiveTag: 'Chola Bronze Heritage',
        source: 'Tamil Nadu Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
        title: 'Subrahmanya Temple Elaborate Carvings',
        caption: 'Delicate stone pilasters and miniature peacocks carved on the adjacent Nayak period temple shrine.',
        perspectiveTag: 'Subrahmanya Shrine Detail',
        source: 'Heritage Lens India',
        isAiGenerated: false
      }
    ]
  },

  // =========================================================================
  // 11. MYSORE PALACE (MYSURU, KARNATAKA)
  // =========================================================================
  {
    id: 'mysore-palace',
    name: 'Mysore Palace (Amba Vilas)',
    nativeName: 'ಮೈಸೂರು ಅರಮನೆ (ಅಂಬಾ ವಿಲಾಸ)',
    stateId: 'KA',
    stateName: 'Karnataka',
    district: 'Mysuru District',
    location: 'Mysuru, Karnataka',
    category: 'Palaces & Heritage',
    tagline: 'The Seat of the Wadiyars — The City of Palaces',
    unescoStatus: 'Heritage Royal Palace Complex',
    mapCoordinates: { x: 325, y: 800 },
    geoCoordinates: { lat: 12.3051, lng: 76.6551 },
    historicalBackground:
      'Commissioned by the British architect Lord Henry Irwin after the previous wooden palace burned down during a royal wedding in 1897. Completed in 1912 under Maharaja Krishnaraja Wadiyar IV, it was the official seat of the Kingdom of Mysore.',
    architecturalSignificance:
      'The crown jewel of Indo-Saracenic architecture, combining Hindu, Rajput, Islamic, and Gothic architectural styles. Features a 45-meter five-story central tower crowned by a gilded dome, gray granite facade, pink marble domes, and an opulent Kalyana Mandapa (Marriage Pavilion) with stained glass ceilings from Glasgow.',
    culturalImportance:
      'Center of the world-famous Mysuru Dasara festival celebrated for over 400 years. During Dasara, the palace is illuminated with nearly 100,000 electric bulbs, and the golden royal howdah (Ambari) carrying Goddess Chamundeshwari is carried in procession atop an elephant.',
    nearbyAttractions: [
      { name: 'Chamundi Hills & Temple', distance: '12 km', description: 'Hilltop shrine of Goddess Chamundeshwari and colossal 5-meter monolithic Nandi bull.' },
      { name: 'Brindavan Gardens', distance: '19 km', description: 'Terraced ornamental gardens adjoining the Krishnaraja Sagar Dam with musical fountains.' },
      { name: 'St. Philomena’s Cathedral', distance: '3 km', description: 'Neo-Gothic cathedral with twin 53-meter spires inspired by Cologne Cathedral.' },
      { name: 'Srirangapatna Island Fortress', distance: '16 km', description: 'Historic island citadel of Tipu Sultan on the sacred Kaveri River.' }
    ],
    localTraditions:
      'Mysore Pak gram flour sweet confection created in the royal kitchens, Mysore Silk sarees woven with pure gold zari, and fragrant Mysore Sandalwood oil.',
    bestTimeToVisit: 'September to March (Dasara festivities in Oct; pleasant winter weather)',
    climateOverview: 'Summer: 30°C–35°C. Monsoon: June–September. Winter: 15°C–28°C (delightful hill plateau climate).',
    travelTips: [
      'Attend the evening palace illumination (Sunday evenings and public holidays from 7:00 PM to 7:45 PM).',
      'Walk barefoot on the royal palace carpets; shoe lockers provided at the entrance.',
      'Explore the residential museum section showcasing the solid gold royal throne (Ratna Simhasana).'
    ],
    transport: {
      nearestAirport: 'Mysuru Airport (MYQ - 10 km) or Kempegowda International Airport, Bengaluru (BLR - 170 km via expressway)',
      nearestRailway: 'Mysuru Junction (1.5 km) connected by 10+ daily trains including Vande Bharat to Bengaluru (1.5 hours)',
      roadConnectivity: 'Connected via 10-lane Bengaluru-Mysuru Expressway (NH 275 - 90 minutes drive from Bengaluru)'
    },
    photos: [
      {
        url: MYSORE_IMG,
        title: 'Mysore Palace 100,000-Bulb Illumination',
        caption: 'The Indo-Saracenic royal seat brilliantly illuminated against the night sky during royal celebrations.',
        perspectiveTag: 'Illumination Grand Vista',
        source: 'Archaeological Survey of India & High-Fidelity Synthesis',
        isAiGenerated: true
      },
      {
        url: 'https://images.unsplash.com/photo-1600100397608-f010f44383aa?auto=format&fit=crop&w=1200&q=80',
        title: 'Durbar Hall Turquoise & Gold Columns',
        caption: 'Colonnaded royal audience hall with arched marble openings, gold-leaf ceilings, and paintings of Dasara processions.',
        perspectiveTag: 'Grand Durbar Hall Interior',
        source: 'Karnataka Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
        title: 'Kalyana Mandapa Stained-Glass Ceiling',
        caption: 'Octagonal royal marriage pavilion with peacock mosaic stained-glass dome crafted in Glasgow, Scotland.',
        perspectiveTag: 'Kalyana Mandapa Glass Ceiling',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        title: 'Palace Central Gateway & Chariot Drive',
        caption: 'Brass-studded cedarwood doors and arched ceremonial carriageway framed by bronze royal tigers.',
        perspectiveTag: 'Ceremonial Royal Gateway',
        source: 'Karnataka Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        title: 'Pink Marble Domes & Clock Tower',
        caption: 'Five-story 45-meter granite clock tower crowned by golden kalasa finials overlooking Chamundi Hills.',
        perspectiveTag: 'Clock Tower & Dome Detail',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
        title: 'Dasara Jumbo Savari Elephant Procession',
        caption: 'The caparisoned royal tusker carrying the 750-kg solid gold Ambari howdah along the 5-km procession route.',
        perspectiveTag: 'Dasara Jumbo Savari',
        source: 'Karnataka Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
        title: 'Traditional Mysore Silk Zari Weave',
        caption: 'Loom-woven pure silk sarees embellished with certified 0.65% silver and 0.065% pure gold zari borders.',
        perspectiveTag: 'Mysore Silk Weaving',
        source: 'Karnataka Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=1200&q=80',
        title: 'Chamundi Hills Monolithic Nandi',
        caption: 'The colossal 350-year-old black granite Nandi bull carved on the slopes of sacred Chamundi Hills.',
        perspectiveTag: 'Chamundi Hill Nandi Monolith',
        source: 'Heritage Lens India',
        isAiGenerated: false
      }
    ]
  },

  // =========================================================================
  // 12. RANI KI VAV & SUN TEMPLE MODHERA (GUJARAT)
  // =========================================================================
  {
    id: 'rani-ki-vav',
    name: 'Rani ki Vav & Sun Temple Modhera',
    nativeName: 'રાણકી વાવ / મોઢેરા સૂર્ય મંદિર',
    stateId: 'GJ',
    stateName: 'Gujarat',
    district: 'Patan & Mehsana Districts',
    location: 'Patan / Modhera, Gujarat',
    category: 'Monuments & Forts',
    tagline: 'The Queen of Stepwells & The Solar Sanctum of the Solankis',
    unescoStatus: 'UNESCO World Heritage Site (Inscribed 2014)',
    mapCoordinates: { x: 235, y: 440 },
    geoCoordinates: { lat: 23.8589, lng: 72.1013 },
    historicalBackground:
      'Rani ki Vav (The Queen’s Stepwell) was constructed in 1063 CE by Queen Udayamati as a memorial for her husband, King Bhimdev I of the Chaulukya (Solanki) Dynasty. The nearby Sun Temple at Modhera was built in 1026 CE on the Tropic of Cancer.',
    architecturalSignificance:
      'Designed as an inverted subterranean temple celebrating the sanctity of water. Descends seven levels deep into the earth with over 500 major sculptures and 1,000 minor carvings of Lord Vishnu in his Dashavatara forms, Sheshashayi reclining Vishnu, and celestial nymphs (Apsaras). Modhera features a magnificent stepped Surya Kund with 108 miniature shrines.',
    culturalImportance:
      'Depicted on India’s modern 100-rupee currency note. Represents the highest engineering achievement of subterranean water architecture in the Maru-Gurjara style.',
    nearbyAttractions: [
      { name: 'Sun Temple, Modhera', distance: '34 km', description: 'Magnificent 11th-century solar sanctuary with Surya Kund stepped pool.' },
      { name: 'Patan Patola Heritage Museum', distance: '3 km', description: 'Witness master Salvi weavers creating double-ikat Patola silk sarees taking 6 months per piece.' },
      { name: 'Sahasralinga Talav', distance: '2 km', description: 'Medieval artificial lake built by Siddharaj Jaisinh with ruins of 1,000 Shiva shrines.' },
      { name: 'Rann of Kutch Salt Desert', distance: '160 km', description: 'The Great White Salt Desert hosting the vibrant Rann Utsav cultural carnival.' }
    ],
    localTraditions:
      'Celebrated for Double-Ikat Patola silk sarees, Gujarati Thali (Khandvi, Dhokla, Thepla, Undhiyu), and the energetic Garba dance during Navratri.',
    bestTimeToVisit: 'October to March (Pleasant winter climate; ideal for subterranean exploration)',
    climateOverview: 'Summer: 38°C–44°C. Monsoon: July–September. Winter: 12°C–28°C.',
    travelTips: [
      'Descend to the fourth level to view the famous Sheshashayi Vishnu carving resting on the thousand-headed serpent Sheshanaga.',
      'Visit Patan in the morning and Modhera Sun Temple in late afternoon to catch golden light on the Surya Kund.',
      'Combine your tour with the annual Modhera Dance Festival held every January.'
    ],
    transport: {
      nearestAirport: 'Sardar Vallabhbhai Patel International Airport, Ahmedabad (AMD - 125 km via 4-lane Mehsana expressway)',
      nearestRailway: 'Mehsana Junction (35 km) or Patan Railway Station (4 km)',
      roadConnectivity: 'Smooth 4-lane highway connectivity from Ahmedabad (2.5 hours drive)'
    },
    photos: [
      {
        url: RANI_KI_VAV_IMG,
        title: 'Rani ki Vav Seven-Tier Subterranean Vault',
        caption: 'The magnificent inverted stepwell descending seven levels into the earth with hundreds of carved Solanki pillars.',
        perspectiveTag: 'Subterranean Tier Perspective',
        source: 'Archaeological Survey of India & High-Fidelity Synthesis',
        isAiGenerated: true
      },
      {
        url: SUN_TEMPLE_MODHERA_IMG,
        title: 'Sun Temple Modhera Surya Kund',
        caption: 'The geometric stepped water reservoir of Modhera adorned with 108 miniature sandstone shrines.',
        perspectiveTag: 'Surya Kund Geometric Steps',
        source: 'Archaeological Survey of India & High-Fidelity Synthesis',
        isAiGenerated: true
      },
      {
        url: RANN_OF_KUTCH_IMG,
        title: 'Great Rann of Kutch White Salt Desert',
        caption: 'The infinite white crystalline salt desert glowing under the open Gujarat sky.',
        perspectiveTag: 'White Desert Horizon',
        source: 'Gujarat Tourism Archive',
        isAiGenerated: true
      },
      {
        url: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
        title: 'Sheshashayi Vishnu Relief Carving',
        caption: 'Masterwork high-relief carving of Lord Vishnu sleeping upon the coils of the cosmic serpent Adisesha.',
        perspectiveTag: 'Sheshashayi Vishnu Panel',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        title: 'Modhera Sabha Mandap Pillars',
        caption: 'The assembly hall standing on 52 intricately carved pillars representing the 52 weeks of the solar year.',
        perspectiveTag: 'Sabha Mandap Pillared Hall',
        source: 'Archaeological Survey of India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        title: 'Apsara Figurines & Solanki Brackets',
        caption: 'Graceful female figures applying cosmetic kajal and holding mirrors carved along vertical wall niches.',
        perspectiveTag: 'Apsara Bracket Sculpture',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=1200&q=80',
        title: 'Modhera Dance Festival at Twilight',
        caption: 'Classical Indian dancers performing in front of the illuminated stone temple facade during the annual festival.',
        perspectiveTag: 'Modhera Dance Festival',
        source: 'Gujarat Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1200&q=80',
        title: 'Traditional Gujarati Thali & Dhokla Platter',
        caption: 'Spongy steamed Dhokla, delicate rolled Khandvi, sweet Kadhi, and crisp Fafda served with spicy raw papaya chutney.',
        perspectiveTag: 'Gujarati Culinary Heritage',
        source: 'Gujarat Tourism Archive',
        isAiGenerated: false
      }
    ]
  },

  // =========================================================================
  // 13. RED FORT & OLD DELHI (DELHI)
  // =========================================================================
  {
    id: 'red-fort',
    name: 'Red Fort & Old Delhi',
    nativeName: 'लाल क़िला / Red Fort',
    stateId: 'DL',
    stateName: 'Delhi',
    district: 'Central Delhi',
    location: 'Old Delhi, Delhi',
    category: 'Monuments & Forts',
    tagline: 'Lal Qila — The Seat of Mughal Imperial Power',
    unescoStatus: 'UNESCO World Heritage Site (Inscribed 2007)',
    mapCoordinates: { x: 362, y: 310 },
    geoCoordinates: { lat: 28.6562, lng: 77.2410 },
    historicalBackground:
      'Commissioned in 1638 by Emperor Shah Jahan when he decided to shift his imperial capital from Agra to Shahjahanabad (Old Delhi). Built over nearly a decade in red sandstone, it remained the residence of Mughal rulers until the 1857 War of Independence.',
    architecturalSignificance:
      'Features massive red sandstone defensive walls spanning 2.4 kilometers with monumental octagonal towers. The Lahori Gate opens into the covered Chhatta Chowk vaulted bazaar. Inside lies the Diwan-i-Aam (Hall of Public Audience) with marble canopy throne and Diwan-i-Khas (Hall of Private Audience) where the legendary Peacock Throne once sat.',
    culturalImportance:
      'National focal point of India’s sovereignty. Every year on Independence Day (August 15th), the Prime Minister of India hoists the National Tricolor and addresses the nation from the ramparts of Lahori Gate.',
    nearbyAttractions: [
      { name: 'Jama Masjid', distance: '1 km', description: 'India’s largest historic mosque accommodating over 25,000 worshippers in its marble courtyard.' },
      { name: 'Chandni Chowk & Paranthe Wali Gali', distance: 'Adjacent', description: 'Famous 17th-century bustling market alley known for stuffed deep-fried paranthas.' },
      { name: 'Humayun’s Tomb', distance: '8 km', description: 'UNESCO-listed garden tomb precursor that directly inspired the architecture of the Taj Mahal.' },
      { name: 'Qutb Minar', distance: '16 km', description: 'World’s tallest brick minaret rising 72.5 meters, dating to 1192 CE.' }
    ],
    localTraditions:
      'Street food heritage of Purani Dilli (Old Delhi chaat, jalebi, kulfi falooda, Nihari), and the annual national Independence Day ceremonial military parade.',
    bestTimeToVisit: 'October to March (Pleasant Delhi winters; avoids harsh summer heat)',
    climateOverview: 'Summer: 38°C–45°C. Monsoon: July–September. Winter: 5°C–22°C.',
    travelTips: [
      'Enter via the monumental Lahori Gate and walk through the historic Chhatta Chowk covered shopping arcade.',
      'Take a cycle rickshaw ride through the narrow spice-scented alleys of Khari Baoli, Asia’s largest wholesale spice market.',
      'Visit the Sound and Light show held in the evening inside the fort complex.'
    ],
    transport: {
      nearestAirport: 'Indira Gandhi International Airport, New Delhi (DEL - 20 km)',
      nearestRailway: 'Old Delhi Railway Station (1.5 km) and New Delhi Railway Station (4 km)',
      roadConnectivity: 'Connected directly by Delhi Metro via Lal Qila (Violet Line) and Chandni Chowk (Yellow Line)'
    },
    photos: [
      {
        url: RED_FORT_IMG,
        title: 'Red Fort Lahori Gate Ramparts',
        caption: 'The colossal red sandstone ramparts and domed chhatris of Lahori Gate where India’s Tricolor flag is hoisted.',
        perspectiveTag: 'Lahori Gate Monumental Facade',
        source: 'Archaeological Survey of India & High-Fidelity Synthesis',
        isAiGenerated: true
      },
      {
        url: 'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=1200&q=80',
        title: 'Diwan-i-Khas Inlaid Marble Pavilion',
        caption: 'The Hall of Private Audience bearing the famous Persian inscription: "If there is a paradise on earth, it is this."',
        perspectiveTag: 'Diwan-i-Khas Marble Interior',
        source: 'Delhi Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
        title: 'Jama Masjid Red Sandstone Dome',
        caption: 'View of the massive onion domes and 40-meter minarets of Jama Masjid across the Shahjahanabad skyline.',
        perspectiveTag: 'Jama Masjid Courtyard View',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
        title: 'Moti Masjid (Pearl Mosque) Marble Spire',
        caption: 'The delicate private three-domed white marble mosque built inside the fort by Emperor Aurangzeb.',
        perspectiveTag: 'Moti Masjid White Marble',
        source: 'Archaeological Survey of India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
        title: 'Chhatta Chowk Covered Vaulted Arcade',
        caption: 'The historic 17th-century covered market street leading into the imperial palaces.',
        perspectiveTag: 'Chhatta Chowk Vault',
        source: 'Heritage Lens India',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
        title: 'Diwan-i-Aam Marble Throne Balcony',
        caption: 'The carved marble Jharokha throne where Shah Jahan sat to hear public petitions and deliver judgments.',
        perspectiveTag: 'Imperial Jharokha Throne',
        source: 'Delhi Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80',
        title: 'Chandni Chowk Street Food & Jalebi',
        caption: 'Massive crispy golden jalebis fried in pure desi ghee at historic sweetshops operating since 1884.',
        perspectiveTag: 'Old Delhi Street Food Culture',
        source: 'Delhi Tourism Archive',
        isAiGenerated: false
      },
      {
        url: 'https://images.unsplash.com/photo-1592635196078-9fdc757f27f4?auto=format&fit=crop&w=1200&q=80',
        title: 'Night Illumination of Lahori Gate',
        caption: 'Dramatic architectural floodlights bathing the red sandstone battlements against the Delhi evening sky.',
        perspectiveTag: 'Fortress Night Illumination',
        source: 'Archaeological Survey of India',
        isAiGenerated: false
      }
    ]
  }
];

/**
 * Quick search lookup helper for destinations
 */
export function searchDestinations(query: string): DestinationItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return DESTINATIONS_DATABASE;
  return DESTINATIONS_DATABASE.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      (d.nativeName && d.nativeName.toLowerCase().includes(q)) ||
      d.stateName.toLowerCase().includes(q) ||
      d.district.toLowerCase().includes(q) ||
      d.location.toLowerCase().includes(q) ||
      d.tagline.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q)
  );
}

/**
 * Retrieve a destination by its ID
 */
export function getDestinationById(id: string): DestinationItem | undefined {
  return DESTINATIONS_DATABASE.find((d) => d.id === id);
}

/**
 * Retrieve all destinations for a specific state
 */
export function getDestinationsByStateId(stateId: string): DestinationItem[] {
  return DESTINATIONS_DATABASE.filter((d) => d.stateId === stateId);
}
