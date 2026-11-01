import { GalleryItem } from '../types/culture';

export const HERO_SLIDES = [
  {
    id: 'taj-mahal',
    title: 'Taj Mahal',
    subtitle: 'The Epitome of Eternal Love and Mughal Marble Poetry',
    location: 'Agra, Uttar Pradesh',
    image: '/src/assets/images/hero_taj_mahal_1793516991379.jpg',
    stateId: 'UP',
    description: 'Built by Emperor Shah Jahan in 1632 CE of pure white Makrana marble, glowing with soft amber hues at dawn over the misty Yamuna.'
  },
  {
    id: 'hampi-ruins',
    title: 'Hampi Vijayanagara',
    subtitle: 'The Whispering Granite Ruins of a Forgotten Empire',
    location: 'Hampi, Karnataka',
    image: '/src/assets/images/hero_hampi_ruins_1793516992820.jpg',
    stateId: 'KA',
    description: 'The monolithic stone chariot at Vittala Temple and the grand granite city that astonished Persian and European medieval travelers.'
  },
  {
    id: 'mysore-palace',
    title: 'Mysore Palace (Amba Vilas)',
    subtitle: 'Indo-Saracenic Royal Majesty Bathed in Golden Light',
    location: 'Mysuru, Karnataka',
    image: '/src/assets/images/hero_mysore_palace_1793516993512.jpg',
    stateId: 'KA',
    description: 'Gleaming with nearly 100,000 incandescent bulbs during Dasara festivities, the seat of the Wodeyars stands as an architectural wonder.'
  },
  {
    id: 'varanasi-ghats',
    title: 'Varanasi Ganga Aarti',
    subtitle: 'The Sacred Confluence of Fire, Chants and Eternity',
    location: 'Varanasi, Uttar Pradesh',
    image: '/src/assets/images/hero_varanasi_ghats_1793516993529.jpg',
    stateId: 'UP',
    description: 'Evening prayers on Dashashwamedh Ghat where holy fire lamps, fragrant incense, and sacred bells reverberate along the holy Ganga.'
  },
  {
    id: 'konark-sun-temple',
    title: 'Konark Sun Temple',
    subtitle: 'The Cosmic Stone Chariot of the Sun God Surya',
    location: 'Puri District, Odisha',
    image: '/src/assets/images/hero_konark_temple_1793516993610.jpg',
    stateId: 'OD',
    description: '13th-century stone chariot wheels of Kalinga architecture that tell precise time as celestial sundials along the Bay of Bengal.'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-taj',
    title: 'Taj Mahal at Sunrise',
    category: 'Monuments',
    stateName: 'Uttar Pradesh',
    stateId: 'UP',
    description: 'Symmetrical reflection of the ivory-white marble wonder across the Mughal Charbagh pools.',
    image: '/src/assets/images/hero_taj_mahal_1793516991379.jpg'
  },
  {
    id: 'gal-hampi',
    title: 'Monolithic Stone Chariot of Hampi',
    category: 'Monuments',
    stateName: 'Karnataka',
    stateId: 'KA',
    description: 'Vijayanagara architectural masterpiece carved from granite blocks inside the Vittala Temple complex.',
    image: '/src/assets/images/hero_hampi_ruins_1793516992820.jpg'
  },
  {
    id: 'gal-mysore',
    title: 'Illuminated Amba Vilas Palace',
    category: 'Monuments',
    stateName: 'Karnataka',
    stateId: 'KA',
    description: 'Mysore Palace illuminated with golden lights against the deep twilight sky during Dasara.',
    image: '/src/assets/images/hero_mysore_palace_1793516993512.jpg'
  },
  {
    id: 'gal-varanasi',
    title: 'Maha Ganga Aarti at Dashashwamedh',
    category: 'Spiritual',
    stateName: 'Uttar Pradesh',
    stateId: 'UP',
    description: 'Priests holding multi-tiered brass oil lamps chanting sacred mantras along the ancient Ganges riverbank.',
    image: '/src/assets/images/hero_varanasi_ghats_1793516993529.jpg'
  },
  {
    id: 'gal-konark',
    title: 'The Great Wheel of Konark',
    category: 'Monuments',
    stateName: 'Odisha',
    stateId: 'OD',
    description: 'Intricately sculpted stone chariot wheel of Surya, functioning as an astronomical sundial.',
    image: '/src/assets/images/hero_konark_temple_1793516993610.jpg'
  },
  {
    id: 'gal-dance-kathakali',
    title: 'Kathakali Sacred Mudra & Makeup',
    category: 'Dance & Music',
    stateName: 'Kerala',
    stateId: 'KL',
    description: 'Elaborate Paccha green facial paint and headdress portraying the epic characters of Indian classical mythology.',
    image: '/src/assets/images/hero_hampi_ruins_1793516992820.jpg' // Resilient fallback with badge
  },
  {
    id: 'gal-fest-navratri',
    title: 'Vibrant Navratri Garba Swirls',
    category: 'Festivals',
    stateName: 'Gujarat',
    stateId: 'GJ',
    description: 'Thousands dancing in concentric circles in mirror-work Chaniya Cholis celebrating divine feminine energy.',
    image: '/src/assets/images/hero_mysore_palace_1793516993512.jpg'
  },
  {
    id: 'gal-food-sadya',
    title: 'Royal Kerala Onasadya on Banana Leaf',
    category: 'Cuisine',
    stateName: 'Kerala',
    stateId: 'KL',
    description: '26 traditional vegetarian preparations served with red rice, payasam, and crisps during Onam.',
    image: '/src/assets/images/hero_taj_mahal_1793516991379.jpg'
  },
  {
    id: 'gal-craft-patola',
    title: 'Patan Patola Double-Ikat Weave',
    category: 'Textiles & Art',
    stateName: 'Gujarat',
    stateId: 'GJ',
    description: 'Master handloom silk weaving with identical patterns on both sides, crafted by the Salvi weavers.',
    image: '/src/assets/images/hero_konark_temple_1793516993610.jpg'
  }
];
