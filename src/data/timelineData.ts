import { HistoricalEra } from '../types/culture';

export const HISTORICAL_ERAS: HistoricalEra[] = [
  {
    id: 'indus-valley',
    era: '3300 BCE – 1300 BCE',
    timePeriod: 'Bronze Age Civilization',
    title: 'Indus Valley (Harappan) Civilization',
    summary: 'One of the earliest cradles of human urban civilization along the Indus and Saraswati basins, famed for advanced grid-planned cities, fired brick architecture, standardized weights, public baths, and the iconic bronze "Dancing Girl".',
    keyDynasties: ['Harappan Urban Phase', 'Mature Bronze Age Urban Republics'],
    culturalMilestones: [
      'Pioneered town planning with underground covered drainage systems at Rakhigarhi and Lothal',
      'Engineered the world’s earliest known tidal dockyard at Lothal, Gujarat',
      'Artistic seals depicting the Pashupati figure and mother goddess motifs'
    ],
    monumentExamples: ['Rakhigarhi Metropolis (Haryana)', 'Dholavira Water Reservoirs (Gujarat)', 'Lothal Dockyard (Gujarat)']
  },
  {
    id: 'vedic-mahajanapadas',
    era: '1500 BCE – 321 BCE',
    timePeriod: 'Iron Age & Philosophical Genesis',
    title: 'Vedic Epoch & The 16 Mahajanapadas',
    summary: 'Composition of the four Vedas, Upanishads, and the emergence of profound philosophical traditions. Birth of the early 16 Mahajanapadas (great republics) such as Magadha, Kosala, and the democratic Licchavi republic at Vaishali.',
    keyDynasties: ['Kuru-Panchala', 'Haryanka Dynasty (Bimbisara, Ajatashatru)', 'Shishunaga & Nanda Dynasties'],
    culturalMilestones: [
      'Composition of Rigveda, Sama, Yajur, and Atharva Vedas and Upanishadic wisdom',
      'Emergence of Buddhism under Siddhartha Gautama and Jainism under Tirthankara Mahavira in Bihar',
      'First republican democratic councils (Ganasanghas) in Vaishali'
    ],
    monumentExamples: ['Rajgir Cyclopean Wall (Bihar)', 'Ancient Vaishali Stupa (Bihar)', 'Kurukshetra Sacred Plains (Haryana)']
  },
  {
    id: 'mauryan-empire',
    era: '321 BCE – 185 BCE',
    timePeriod: 'Imperial Unification & Ashokan Dhamma',
    title: 'Mauryan Imperial Zenith & Ashokan Edicts',
    summary: 'Unified the vast Indian subcontinent under Chandragupta Maurya with the strategic genius of Chanakya (author of Arthashastra). Following the Kalinga War, Emperor Ashoka renounced conquest by sword in favor of Dhamma Vijaya (conquest by righteousness).',
    keyDynasties: ['Chandragupta Maurya', 'Bindusara', 'Ashoka the Great'],
    culturalMilestones: [
      'Inscribed moral edicts on monumental stone pillars with the Lion Capital (now India’s National Emblem)',
      'Constructed the original brick core of the Great Stupa at Sanchi and Mahabodhi Temple',
      'Excavated the first monolithic mirror-polished rock-cut sanctuaries at Barabar Caves'
    ],
    monumentExamples: ['Lion Capital of Sarnath (UP)', 'Great Stupa at Sanchi (MP)', 'Barabar Caves (Bihar)']
  },
  {
    id: 'gupta-golden-age',
    era: '320 CE – 550 CE',
    timePeriod: 'The Classical Golden Age',
    title: 'Gupta Empire & The Classical Renaissance',
    summary: 'A golden epoch of flourishing arts, literature, mathematics, astronomy, and classical architecture. Aryabhata formulated zero, trigonometry, and solar system orbits; Kalidasa penned timeless Sanskrit plays; and Nalanda University arose.',
    keyDynasties: ['Chandragupta I', 'Samudragupta (Napoleon of India)', 'Chandragupta II Vikramaditya'],
    culturalMilestones: [
      'Mathematical revelation of the decimal place-value system and zero (Shunya)',
      'Painting of the world-famous Buddhist fresco masterpieces at Ajanta Caves',
      'Founding of Nalanda Mahavihara, the world’s greatest residential university',
      'Metallurgical mastery of the rust-free Iron Pillar of Delhi'
    ],
    monumentExamples: ['Ajanta Fresco Caves (Maharashtra)', 'Iron Pillar at Mehrauli (Delhi)', 'Dashavatara Temple Deogarh (UP)']
  },
  {
    id: 'chola-maritime-pallava',
    era: '300 CE – 1279 CE',
    timePeriod: 'Dravidian Classical & Maritime Era',
    title: 'Great Living Cholas & Pallava Coastal Marvels',
    summary: 'The Dravidian golden age marked by monumental granite temple construction, exquisite bronze sculpture, Sangam literary refinement, and vast oceanic naval fleets conquering the Bay of Bengal into Srivijaya (Southeast Asia).',
    keyDynasties: ['Imperial Cholas (Raja Raja I, Rajendra I)', 'Pallavas of Kanchi', 'Pandyas of Madurai'],
    culturalMilestones: [
      'Constructed the monolithic Brihadeeswarar Temple with an 80-tonne granite dome (1010 CE)',
      'Carved the monolithic Shore Temples and Descent of the Ganges rock reliefs at Mahabalipuram',
      'Created the iconic bronze Nataraja (Lord of Dance) using the lost-wax casting technique',
      'Transferred Indian architecture and script to Angkor Wat and Java'
    ],
    monumentExamples: ['Brihadeeswarar Temple (Tamil Nadu)', 'Shore Temple at Mahabalipuram (Tamil Nadu)', 'Gangaikonda Cholapuram (Tamil Nadu)']
  },
  {
    id: 'vijayanagara-hoysala',
    era: '1336 CE – 1646 CE',
    timePeriod: 'Deccan Renaissance & Imperial Splendor',
    title: 'Vijayanagara Empire & Hoysala Stone Poetry',
    summary: 'Founded on the banks of the Tungabhadra by brothers Harihara and Bukka, Vijayanagara became one of the wealthiest empires on Earth under Krishnadevaraya, defending South Indian cultural arts, Carnatic music, and temple architecture.',
    keyDynasties: ['Vijayanagara Empire (Sangama, Saluva, Tuluva, Aravidu)', 'Hoysala Dynasty of Belur & Halebidu'],
    culturalMilestones: [
      'Built the grand capital city of Hampi with the iconic Monolithic Stone Chariot and musical pillars',
      'Codified Carnatic classical music through the compositions of Saint Purandara Dasa',
      'Hoysalas sculpted micro-detailed star-shaped soapstone sanctums at Belur, Halebidu, and Somnathpur'
    ],
    monumentExamples: ['Hampi Vijayanagara City (Karnataka)', 'Chennakeshava Temple Belur (Karnataka)', 'Lepakshi Veerabhadra Temple (Andhra Pradesh)']
  },
  {
    id: 'mughal-maratha',
    era: '1526 CE – 1818 CE',
    timePeriod: 'Monumental Grandeur & Maratha Sovereignty',
    title: 'Mughal Imperial Splendor & The Maratha Resurgence',
    summary: 'A dramatic era witnessing the architectural poetry of the Taj Mahal, Red Fort, and Fatehpur Sikri under the Mughals, alongside the fierce warrior renaissance led by Chhatrapati Shivaji Maharaj establishing Maratha Swarajya across the Deccan and Northern India.',
    keyDynasties: ['Mughal Empire (Akbar, Shah Jahan)', 'Maratha Empire (Chhatrapati Shivaji Maharaj, Peshwas)'],
    culturalMilestones: [
      'Creation of the Taj Mahal, Fatehpur Sikri, and Humayun’s Tomb (UNESCO Heritage)',
      'Development of Hindustani classical music Gharanas and Kathak dance',
      'Chhatrapati Shivaji Maharaj innovated naval defense, hill fort architecture, and democratic welfare administration'
    ],
    monumentExamples: ['Taj Mahal Agra (UP)', 'Raigad Fort (Maharashtra)', 'Red Fort (Delhi)']
  },
  {
    id: 'freedom-modern-republic',
    era: '1857 CE – Present',
    timePeriod: 'Freedom Struggle to Sovereign Republic',
    title: 'National Independence Struggle & The Living Republic',
    summary: 'From the First War of Independence in 1857 to Mahatma Gandhi’s non-violent Satyagraha, Netaji Subhash Chandra Bose’s INA, and Dr. B.R. Ambedkar’s drafting of the democratic Indian Constitution, culminating in a modern sovereign nation of 1.4 billion people honoring 5,000 years of unbroken living heritage.',
    keyDynasties: ['Indian Freedom Movement', 'Republic of India'],
    culturalMilestones: [
      'Adoption of the democratic Constitution of India on 26 January 1950',
      'Preservation of 42+ UNESCO World Heritage Sites across all states',
      'Global celebration of Yoga, classical dance traditions, and astronomical triumphs like Chandrayaan and Aditya-L1'
    ],
    monumentExamples: ['India Gate (Delhi)', 'Statue of Unity (Gujarat)', 'Cellular Jail National Memorial (Andaman)']
  }
];
