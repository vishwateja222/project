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
    id: 'red-fort',
    title: 'Red Fort (Lal Qila)',
    subtitle: 'Mughal Imperial Splendor and Bastion of Indian Sovereignty',
    location: 'Old Delhi',
    image: '/src/assets/images/red_fort_delhi_1793524053298.jpg',
    stateId: 'DL',
    description: 'Shah Jahan’s monumental red sandstone fortress enclosing Diwan-i-Khas marble pavilions, where the national tricolor is hoisted every Independence Day.'
  },
  {
    id: 'konark-sun-temple',
    title: 'Konark Sun Temple',
    subtitle: 'The Cosmic Stone Chariot of the Sun God Surya',
    location: 'Puri District, Odisha',
    image: '/src/assets/images/hero_konark_temple_1793516993610.jpg',
    stateId: 'OD',
    description: '13th-century stone chariot wheels of Kalinga architecture that tell precise time as celestial sundials along the Bay of Bengal.'
  },
  {
    id: 'jagannath-temple',
    title: 'Jagannath Temple, Puri',
    subtitle: 'The Sacred Spiritual Epicenter of the Char Dham',
    location: 'Puri, Odisha',
    image: '/src/assets/images/jagannath_temple_puri_1793524052727.jpg',
    stateId: 'OD',
    description: '65-meter towering Kalinga spire with the Patitapabana flag fluttering, legendary Singhadwara lion gate, and the annual Ratha Yatra.'
  },
  {
    id: 'golden-temple',
    title: 'Sri Harmandir Sahib',
    subtitle: 'The Gilded Sanctuary of Universal Brotherhood & Peace',
    location: 'Amritsar, Punjab',
    image: '/src/assets/images/golden_temple_amritsar_1793524053424.jpg',
    stateId: 'PB',
    description: 'Clad in pure gold leaf shimmering across the sacred Amrit Sarovar holy pool, welcoming people of all faiths through its four open doors.'
  },
  {
    id: 'brihadeeswarar-temple',
    title: 'Brihadeeswarar Temple',
    subtitle: 'The Great Chola Living Temple of Monumental Granite',
    location: 'Thanjavur, Tamil Nadu',
    image: '/src/assets/images/brihadeeswarar_thanjavur_1793524055252.jpg',
    stateId: 'TN',
    description: '11th-century monolithic 66-meter Dravidian vimana tower and 20-ton Nandi bull sculpted under Chola Emperor Raja Raja I.'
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
    id: 'rani-ki-vav',
    title: 'Rani ki Vav (Queen’s Stepwell)',
    subtitle: 'Seven Subterranean Tiers of Solanki Inverted Temple Art',
    location: 'Patan, Gujarat',
    image: '/src/assets/images/rani_ki_vav_stepwell_gujarat_1793625331241.jpg',
    stateId: 'GJ',
    description: '11th-century UNESCO World Heritage subterranean stepwell sculpted with over 500 principal statues of Vishnu avatars descending into cool water pavilions.'
  },
  {
    id: 'sun-temple-modhera',
    title: 'Sun Temple & Surya Kund',
    subtitle: 'Solanki Master Masonry Aligned with Celestial Equinox Rays',
    location: 'Modhera, Gujarat',
    image: '/src/assets/images/sun_temple_modhera_gujarat_1793625345947.jpg',
    stateId: 'GJ',
    description: 'Ancient 11th-century sun sanctuary with carved assembly halls and a monumental stepped water tank with geometric staircases.'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-rani-ki-vav',
    title: 'Rani ki Vav Subterranean Galleries',
    category: 'Monuments',
    stateName: 'Gujarat',
    stateId: 'GJ',
    description: 'Seven-tiered 11th-century UNESCO inverted stepwell adorned with ornate sandstone carvings of Vishnu in Patan.',
    image: '/src/assets/images/rani_ki_vav_stepwell_gujarat_1793625331241.jpg'
  },
  {
    id: 'gal-modhera',
    title: 'Modhera Sun Temple & Stepped Surya Kund',
    category: 'Monuments',
    stateName: 'Gujarat',
    stateId: 'GJ',
    description: 'Solanki stone marvel featuring carved Torana arches and geometric staircases mirroring the sanctuary.',
    image: '/src/assets/images/sun_temple_modhera_gujarat_1793625345947.jpg'
  },
  {
    id: 'gal-rann-kutch',
    title: 'Great Rann of Kutch White Salt Horizon',
    category: 'Monuments',
    stateName: 'Gujarat',
    stateId: 'GJ',
    description: 'Boundless shimmering white salt desert under twilight with traditional Kutchi camel caravans.',
    image: '/src/assets/images/rann_kutch_white_salt_desert_1793625359385.jpg'
  },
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
    id: 'gal-jagannath',
    title: 'Jagannath Temple Sanctum & Singhadwara',
    category: 'Monuments',
    stateName: 'Odisha',
    stateId: 'OD',
    description: 'Soaring 65-meter Kalinga spire with fluttering Patitapabana flag, guardian stone lions, and sacred pilgrimage courtyard.',
    image: '/src/assets/images/jagannath_temple_puri_1793524052727.jpg'
  },
  {
    id: 'gal-golden-temple',
    title: 'Golden Temple Shimmering at Twilight',
    category: 'Spiritual',
    stateName: 'Punjab',
    stateId: 'PB',
    description: 'Harmandir Sahib illuminated with golden lights reflecting in the holy Amrit Sarovar waters.',
    image: '/src/assets/images/golden_temple_amritsar_1793524053424.jpg'
  },
  {
    id: 'gal-brihadeeswarar',
    title: 'Brihadeeswarar Chola Granite Vimana',
    category: 'Monuments',
    stateName: 'Tamil Nadu',
    stateId: 'TN',
    description: 'Monumental 66-meter high monolithic granite tower towering above the Thanjavur courtyard.',
    image: '/src/assets/images/brihadeeswarar_thanjavur_1793524055252.jpg'
  },
  {
    id: 'gal-red-fort',
    title: 'Red Fort Sandstone Ramparts & Lahore Gate',
    category: 'Monuments',
    stateName: 'Delhi',
    stateId: 'DL',
    description: 'Shah Jahan’s grand octagonal imperial palace fortress in Old Delhi under dramatic sunset sky.',
    image: '/src/assets/images/red_fort_delhi_1793524053298.jpg'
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
    id: 'gal-fest-pongal',
    title: 'Harvest Festival of Pongal',
    category: 'Festivals',
    stateName: 'Tamil Nadu',
    stateId: 'TN',
    description: 'Earthen pot boiling freshly harvested rice, milk, and jaggery overflowing in gratitude to the Sun God.',
    image: '/src/assets/images/festival_pongal_tamil_nadu_1793519817527.jpg'
  },
  {
    id: 'gal-dance-kathakali',
    title: 'Kathakali Sacred Mudra & Makeup',
    category: 'Dance & Music',
    stateName: 'Kerala',
    stateId: 'KL',
    description: 'Elaborate Paccha green facial paint and headdress portraying the epic characters of Indian classical mythology.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'gal-food-sadya',
    title: 'Traditional Indian Feast Table on Banana Leaf',
    category: 'Cuisine',
    stateName: 'Kerala',
    stateId: 'KL',
    description: 'Over 20 traditional regional vegetarian delicacies served on fresh banana leaf with aromatic payasam.',
    image: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'gal-craft-patola',
    title: 'Handloom Double-Ikat Silk Weave',
    category: 'Textiles & Art',
    stateName: 'Gujarat',
    stateId: 'GJ',
    description: 'Master handloom silk weaving with identical intricate geometric patterns on both sides.',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=80'
  }
];
