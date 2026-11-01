import { StateData } from '../../types/culture';

export const EAST_NORTHEAST_STATES: StateData[] = [
  {
    id: 'BR',
    name: 'Bihar',
    tagline: 'Land of Buddha, Mahavira and Ancient Nalanda',
    capital: 'Patna',
    region: 'Eastern',
    isUnionTerritory: false,
    mapColor: '#b45309',
    coordinates: { x: 465, y: 335 },
    about: {
      introduction: 'Bihar is the intellectual and spiritual cradle of ancient India, where Siddhartha Gautama attained enlightenment under the Bodhi tree, Lord Mahavira preached Ahimsa, and Nalanda University drew scholars from across the ancient world.',
      historicalBackground: 'Seat of the Magadha, Maurya, and Gupta empires; birthplace of Emperor Ashoka and Chanakya, and epicenter of ancient republican governance at Vaishali.',
      culturalIdentity: 'Reverence for knowledge, Madhubani folk art, sacred Chhath Puja to the Sun God, and resilient agrarian warmth.',
      officialLanguage: 'Hindi',
      secondaryLanguages: 'Bhojpuri, Maithili, Magahi, Angika',
      importantTraditions: ['Chhath Puja riverbank devotion', 'Sama Chakeva sister-brother festival', 'Madhubani painting rituals']
    },
    culture: {
      customs: ['Offering Arghya to the setting and rising sun during Chhath without a priest', 'Painting auspicious Kohbar marriage chamber murals', 'Greeting with folded hands and "Pranam"'],
      practices: ['Singing Maithili songs composed by poet Vidyapati', 'Community katha recitations during festivals'],
      folkTraditions: ['Jat-Jatin monsoon couple dance', 'Bidesia folk theatre of Bhikhari Thakur', 'Jhijhiya balance dance with burning earthen lamps'],
      localLifestyle: 'Deeply tied to the fertile Gangetic plain, litchi and mango orchards, scholastic ambition, and vibrant village festivities.',
      traditionalCelebrations: 'Chhath Puja is celebrated with extreme purity and fasting for 36 hours standing in river waters.'
    },
    food: [
      { name: 'Litti Chokha', description: 'Whole wheat dough balls stuffed with spiced roasted gram flour (sattu), baked over cow dung embers, drowned in pure desi ghee, served with smoked roasted eggplant and tomato mash (chokha).', culturalImportance: 'Culinary icon and survival food of ancient Magadhan warriors.' },
      { name: 'Sattu Paratha & Sharbat', description: 'Roasted black gram flour spiced with ajwain, kalonji, mustard oil, and green chilies, rolled into crisp parathas or mixed into a refreshing summer beverage.', culturalImportance: 'High-protein indigenous superfood of Bihar.' },
      { name: 'Khaja & Thekua', description: 'Crisp multi-layered flour pastry soaked in sugar syrup from Silao (GI tagged), alongside Thekua (whole wheat, jaggery, and fennel fried cookies offered to the Sun God during Chhath).', culturalImportance: 'Sacred prasadam of Chhath Puja.' }
    ],
    dressing: {
      menClothing: { name: 'Dhoti-Kurta with Gamchha', description: 'Comfortable handloom cotton dhoti and kurta paired with the iconic checked red and white Gamchha over the shoulder.' },
      womenClothing: { name: 'Bhagalpuri Silk Saree', description: 'Tussar silk saree woven in Bhagalpur (the Silk City) featuring hand-painted Madhubani motifs and temple borders.', sareeStyles: 'Straight seedha pallu traditional Bihari drape.' },
      regionalTextiles: [
        { name: 'Bhagalpuri Tussar Silk', description: 'Ancient wild silk woven for over a century with rich textured feel.' },
        { name: 'Sujani Embroidery', description: 'Quilted textile embroidery telling life stories with colorful running chain stitches.' }
      ],
      traditionalOrnaments: ['Hansuli silver torque', 'Bichhiya toe rings', 'Chandrahar necklace', 'Dholna pendant'],
      culturalSignificance: 'The red Gamchha is an everyday symbol of pride, utility, and labor dignity across Bihar.'
    },
    festivals: [
      { name: 'Chhath Puja', timeOfYear: 'October - November', description: 'Ancient four-day Vedic festival dedicated to Surya the Sun God and Chhathi Maiya, with devotees offering prayers in river waters at dawn and dusk.', culturalImportance: 'Grandest and most pure festival of Bihar celebrated without priests or caste divides.' },
      { name: 'Sonepur Cattle Fair', timeOfYear: 'November (Kartik Purnima)', description: 'One of Asia’s largest historic livestock and cattle fairs held on the confluence of Ganga and Gandak rivers.', culturalImportance: 'Traced back to Chandragupta Maurya purchasing war elephants and horses.' }
    ],
    danceMusic: {
      classicalDances: ['Kathak (Bihari lineages)'],
      folkDances: ['Jat-Jatin', 'Bidesia', 'Jhijhiya', 'Kajari', 'Sohar singing'],
      instruments: ['Dholak', 'Harmonium', 'Jhal cymbals', 'Bansuri'],
      musicalTraditions: 'Classical Dhrupad tradition of Bettiah Gharana and emotional Bhojpuri folk songs of Bhikhari Thakur (the Shakespeare of Bhojpuri).',
      highlightDance: { name: 'Jat-Jatin', description: 'Expressive folk dance performed on moonlit monsoon nights by women enacting the love, quarrels, and reunion of the legendary folk couple Jat and Jatin.', category: 'Folk' }
    },
    places: [
      { name: 'Mahabodhi Temple Complex', location: 'Bodh Gaya', type: 'Temple', isUnesco: true, historicalDescription: 'Grand 50-meter pyramid brick temple erected by Emperor Ashoka marking the sacred spot where Buddha attained supreme enlightenment under the Bodhi Tree in 531 BCE.', culturalImportance: 'Holiest pilgrimage site in the Buddhist world (UNESCO World Heritage).', architecturalStyle: 'Classical Mauryan and Gupta Brick Temple Architecture' },
      { name: 'Ancient Nalanda University Ruins', location: 'Nalanda', type: 'Heritage Site', isUnesco: true, historicalDescription: 'Ancient residential university founded in the 5th century CE, housing 10,000 students and 2,000 scholars from China, Korea, and Tibet with a nine-story library (Dharmaganja).', culturalImportance: 'World’s greatest ancient center of learning (UNESCO World Heritage).', architecturalStyle: 'Monastic Red Brick Vihara Architecture' },
      { name: 'Barabar Rock-Cut Caves', location: 'Jehanabad District', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Oldest surviving rock-cut caves in India, carved in granite during the Mauryan Empire (3rd century BCE) with high-gloss mirror-like polished interiors.', culturalImportance: 'Pioneering rock-cut architecture for the Ajivika ascetics.', architecturalStyle: 'Mauryan Polished Granite Rock-Cut Architecture' }
    ],
    artHandicrafts: [
      { name: 'Madhubani (Mithila) Painting', type: 'Painting', description: 'Ancient folk painting made using twigs, matchsticks, natural plant dyes, and lampblack on hand-made paper or canvas, depicting Rama-Sita wedding, sun, fish, and lotus motifs without empty space.', culturalImportance: 'GI-tagged globally celebrated feminine art form.' },
      { name: 'Sikki Grass Craft', type: 'Folk Craft', description: 'Golden wild grass (Sikki) woven into intricate ornamental boxes, baskets, and idols by rural women.', culturalImportance: 'GI-tagged eco-craft passed through generations.' }
    ]
  },
  {
    id: 'OD',
    name: 'Odisha',
    tagline: 'India’s Best Kept Secret and Land of Jagannath',
    capital: 'Bhubaneswar',
    region: 'Eastern',
    isUnionTerritory: false,
    mapColor: '#0891b2',
    coordinates: { x: 460, y: 510 },
    about: {
      introduction: 'Odisha is an ancient maritime kingdom of stone marvels—from the chariot wheels of Konark Sun Temple to the world-famous Ratha Yatra of Puri Jagannath, classical Odissi dance, and serene Chilika lagoon.',
      historicalBackground: 'Ancient Kalinga kingdom whose resilience prompted Emperor Ashoka’s remorse and conversion to Buddhism after the Kalinga War in 261 BCE; ruled by the Eastern Gangas and Gajapatis.',
      culturalIdentity: 'Jagannath culture embracing universal brotherhood, Pattachitra cloth paintings, silver filigree, and exquisite handloom ikat.',
      officialLanguage: 'Odia',
      importantTraditions: ['Puri Ratha Yatra chariot festival', 'Boita Bandana maritime ceremony', 'Raja Parba celebrating womanhood']
    },
    culture: {
      customs: ['Consuming Mahaprasad from the Jagannath temple kitchen seated together without caste distinctions', 'Floating small paper/banana boats with lamps on Kartik Purnima (Boita Bandana)', 'Drawing Jhoti Chita rice-paste art on thresholds during Manabasa Gurubara'],
      practices: ['Singing Gita Govinda verses composed by poet Jayadeva', 'Devadasi (Mahari) temple dance tradition'],
      folkTraditions: ['Gotipua acrobat dance by young boys in female attire', 'Chhau martial mask dance of Mayurbhanj', 'Danda Nata penance dance'],
      localLifestyle: 'Peaceful coastal and forested rhythm revolving around temple rituals, sea breeze, and artistic handlooms.',
      traditionalCelebrations: 'Puri Ratha Yatra where Lord Jagannath, Balabhadra, and Subhadra emerge from the sanctum onto colossal hand-pulled wooden chariots.'
    },
    food: [
      { name: 'Pakhala Bhata with Badi Chura', description: 'Fermented cooked rice soaked in water and yogurt with curd, tempered with mustard seeds and green chilies, served with crushed spiced sun-dried lentil dumplings (badi chura).', culturalImportance: 'Lifeline summer dish celebrated annually on Pakhala Dibasa.' },
      { name: 'Chhena Poda', description: 'The "Indian Cheesecake" made by baking fresh cottage cheese, sugar, and cardamoms wrapped in sal leaves for hours until the crust caramelizes into golden brown.', culturalImportance: 'Originated in Nayagarh and offered to Lord Jagannath.' },
      { name: 'Dalma & Khaja', description: 'Toor dal slow-cooked with raw papaya, pumpkin, eggplant, and plantain, tempered with roasted cumin-chili powder and ghee; Puri Khaja is crisp fried layered pastry.', culturalImportance: 'Core component of the 56-bhog (Chhapan Bhog) Mahaprasad.' }
    ],
    dressing: {
      menClothing: { name: 'Dhoti & Kurta with Gamucha', description: 'Fine handloom cotton dhoti paired with kurta and the Sambalpuri cotton scarf.' },
      womenClothing: { name: 'Sambalpuri Ikat / Bomkai Saree', description: 'Bandha (tie-and-dye) silk or cotton saree featuring traditional conch (shankha), wheel (chakra), and fish motifs woven by Meher weavers.', sareeStyles: 'Khandua Patta saree woven with verses of Gita Govinda offered to deities.' },
      regionalTextiles: [
        { name: 'Sambalpuri Bandha', description: 'Complex warp and weft tie-dye technique resulting in curved organic borders.' },
        { name: 'Kotpad Handloom', description: 'Organic vegetable-dyed tribal cotton fabric using Aal (madder) tree root dyes.' }
      ],
      traditionalOrnaments: ['Tarakasi silver filigree waist belt and jhumkis', 'Kanta hair pin', 'Nath nose ring'],
      culturalSignificance: 'Khandua silk sarees have been offered to the Puri deities since the 12th century.'
    },
    festivals: [
      { name: 'Puri Ratha Yatra', timeOfYear: 'June - July', description: 'World-famous chariot festival where the Lord of the Universe (Jagannath) journeys 3 km to Gundicha temple on a 45-foot Nandighosha chariot pulled by millions.', culturalImportance: 'The largest public chariot procession on Earth.' },
      { name: 'Konark Dance Festival', timeOfYear: 'December', description: 'Prestigious classical dance festival held in the open-air Natamandira against the backdrop of the illuminated Konark Sun Temple.', culturalImportance: 'Premier national stage for classical Indian dances.' }
    ],
    danceMusic: {
      classicalDances: ['Odissi'],
      folkDances: ['Mayurbhanj Chhau (UNESCO)', 'Gotipua', 'Sambalpuri folk dance (Dalkhai)', 'Ranapa stilt dance'],
      instruments: ['Mardala classical drum', 'Pakhawaj', 'Gini cymbals', 'Bansuri flute', 'Mahuri'],
      musicalTraditions: 'Odissi classical music codified as a distinct ancient system with its own ragas and talas dating back to Kharavela’s rock inscriptions.',
      highlightDance: { name: 'Odissi', description: 'Sculpturesque classical dance characterized by the Tribhanga (three-bend body posture) and Chauka square stance, depicting the divine love of Radha and Krishna with lyric grace.', category: 'Classical' }
    },
    places: [
      { name: 'Konark Sun Temple', location: 'Puri District', type: 'Temple', isUnesco: true, historicalDescription: '13th-century monument conceived as a colossal 24-wheeled chariot of Surya pulled by seven horses, carved from Khondalite stone by King Narasimhadeva I.', culturalImportance: 'UNESCO World Heritage Site acclaimed by Rabindranath Tagore as "where the language of stone surpasses the language of human".', architecturalStyle: 'Kalinga Kalingan Temple Architecture (Pidha Deula)' },
      { name: 'Jagannath Temple, Puri', location: 'Puri', type: 'Temple', isUnesco: false, historicalDescription: '12th-century holy Char Dham shrine built by Anantavarman Chodaganga Deva, rising 65 meters with the Sudarshana Chakra atop its spire; houses the world’s largest traditional kitchen.', culturalImportance: 'Spiritual epicenter of Jagannath culture.', architecturalStyle: 'High Kalinga Rekha Deula Architecture' },
      { name: 'Lingaraj Temple & Khandagiri Caves', location: 'Bhubaneswar', type: 'Temple', isUnesco: false, historicalDescription: '11th-century 55-meter tall sandstone temple dedicated to Harihara (combined Shiva and Vishnu); nearby Udayagiri-Khandagiri caves house 2nd-century BCE Hathigumpha inscriptions of King Kharavela.', culturalImportance: 'Finest example of pure Kalinga architecture.', architecturalStyle: 'Mature Kalinga Style with Jagamohana' }
    ],
    artHandicrafts: [
      { name: 'Pattachitra Painting of Raghurajpur', type: 'Painting', description: 'Traditional cloth scroll paintings prepared with tamarind-chalk coating, using 100% natural stone and conch shell pigments to paint mythological epics.', culturalImportance: 'GI-tagged heritage craft from the heritage crafts village of Raghurajpur.' },
      { name: 'Cuttack Tarakasi (Silver Filigree)', type: 'Metalcraft', description: 'Gossamer-fine pure silver wires drawn and soldered into delicate jewelry, Durga Puja crowns, and decorative boats.', culturalImportance: 'GI-tagged 500-year-old metallurgy craft.' }
    ]
  },
  {
    id: 'WB',
    name: 'West Bengal',
    tagline: 'Sweetest Part of India and Cultural Capital',
    capital: 'Kolkata',
    region: 'Eastern',
    isUnionTerritory: false,
    mapColor: '#16a34a',
    coordinates: { x: 515, y: 410 },
    about: {
      introduction: 'West Bengal is the intellectual and artistic hub of modern Indian renaissance, birthplace of Rabindranath Tagore, Swami Vivekananda, and Satyajit Ray, famed for Durga Puja, terracota temples, and mist-clad Darjeeling hills.',
      historicalBackground: 'Ruled by Gauda, Pala, and Sena kings who patronized Buddhist and Sanskrit learning; later capital of the British Indian Empire until 1911.',
      culturalIdentity: 'Passion for literature, Adda (philosophical conversation), cinema, football, Rabindra Sangeet, handloom Baluchari silks, and sweet confections.',
      officialLanguage: 'Bengali',
      importantTraditions: ['Durga Puja carnivals (UNESCO)', 'Sindoor Khela on Vijayadashami', 'Kolkata Boi Mela (International Book Fair)']
    },
    culture: {
      customs: ['Uludhwani tongue trills and blowing conch shells (Shankha) during auspicious ceremonies', 'Welcoming guests with Mishti (sweets) and Cha in clay Bhar cups', 'Touching elders feet and saying "Nomoshkar"'],
      practices: ['Afternoon Adda debates on literature, art, and politics', 'Singing Rabindra Sangeet and Baul mystic songs'],
      folkTraditions: ['Baul wandering minstrel songs', 'Purulia Chhau acrobatic mask dance', 'Bhatiyali boatmen river ballads', 'Gambhira satirical mask dance'],
      localLifestyle: 'Refined intellectual and artistic lifestyle centered around bookshops, tram rides, fish markets, and festive joy.',
      traditionalCelebrations: 'Durga Puja transforms Kolkata into the world’s largest open-air art gallery with thousands of theme pandals.'
    },
    food: [
      { name: 'Shorshe Ilish & Kosha Mangsho', description: 'Tender Hilsa fish steamed in a pungent yellow and black mustard-poppy seed paste with green chilies, alongside velvety dark slow-roasted mutton curry with Luchis.', culturalImportance: 'Crown jewel of Bengali culinary passion.' },
      { name: 'Rosogolla & Sandesh', description: 'Porous spongy cottage cheese balls simmered in light sugar syrup created by Nobin Chandra Das in 1868, accompanied by Nolen Gur (date palm jaggery) sandesh.', culturalImportance: 'GI-tagged globally beloved sweet ambassador.' },
      { name: 'Macher Jhol with Gobindobhog Rice', description: 'Light fragrant fish curry prepared with nigella seeds (kalo jeere) and seasonal vegetables, served with short-grain aromatic rice.', culturalImportance: 'Daily comforting soul meal of Bengal.' }
    ],
    dressing: {
      menClothing: { name: 'Dhoti-Panjabi', description: 'Pleated white or tussar silk dhoti worn with embroidered cotton or silk Kurta (Panjabi) and a folded Uttariyo stole.' },
      womenClothing: { name: 'Lal Paar Saree / Baluchari', description: 'Classic white or cream Tussar silk saree with a bold red border, worn during Durga Puja and Sindoor Khela.', sareeStyles: 'Aathpoure traditional Bengali drape with keys tied to the pallu corner.' },
      regionalTextiles: [
        { name: 'Baluchari Saree', description: 'Silk sarees from Bishnupur depicting scenes from Ramayana and Mahabharata woven into the pallu with jacquard precision.' },
        { name: 'Jamdani & Kantha', description: 'Translucent muslin Jamdani and recycled silk Kantha running stitch needlework.' }
      ],
      traditionalOrnaments: ['Shankha-Pola white conch and red coral bangles (mark of marriage)', 'Tikli forehead ornament', 'Kaan-pasha large ear studs', 'Chik choker'],
      culturalSignificance: 'The white and red Lal Paar saree worn during Sindoor Khela is the iconic visual symbol of Bengali womanhood.'
    },
    festivals: [
      { name: 'Durga Puja', timeOfYear: 'September - October', description: 'UNESCO Inscribed Intangible Cultural Heritage of Humanity; five days of grand celebration welcoming Goddess Durga slaying Mahishasura, featuring artistic pandals, Dhunuchi dance, and Sindoor Khela.', culturalImportance: 'The largest public art and community carnival in Asia.' },
      { name: 'Poush Mela of Santiniketan', timeOfYear: 'December', description: 'Rural cultural fair founded by Maharshi Debendranath Tagore celebrating Bengali harvest, Baul singers, Santhal tribal dances, and handicrafts.', culturalImportance: 'Celebrates Rabindranath Tagore’s vision of open-air holistic living.' }
    ],
    danceMusic: {
      classicalDances: ['Gaudiya Nritya'],
      folkDances: ['Purulia Chhau', 'Baul dance', 'Dhunuchi dance with incense urns', 'Santhali tribal dance'],
      instruments: ['Ektara single-string lute', 'Dotara', 'Khol drum', 'Dhak massive drum', 'Flute'],
      musicalTraditions: 'Baul mystic songs (inscribed by UNESCO) searching for the "Man of the Heart" and Rabindra Sangeet.',
      highlightDance: { name: 'Purulia Chhau', description: 'UNESCO-inscribed martial dance drama performed by acrobatic male dancers wearing giant colorful clay and paper-mache masks depicting gods, demons, and beasts.', category: 'Folk' }
    },
    places: [
      { name: 'Sundarbans National Park', location: 'South 24 Parganas', type: 'Natural Wonder', isUnesco: true, historicalDescription: 'World’s largest mangrove forest delta formed by the Ganges, Brahmaputra, and Meghna rivers, home to the endangered swimming Royal Bengal Tiger.', culturalImportance: 'UNESCO World Heritage Natural Site and Biosphere Reserve.', architecturalStyle: 'Tidal Mangrove Delta Ecosystem' },
      { name: 'Bishnupur Terracotta Temples', location: 'Bankura District', type: 'Temple', isUnesco: false, historicalDescription: '17th-century temples built by Malla kings using burnt red terracotta tiles depicting mythological battles, due to the absence of stone in the alluvial plains.', culturalImportance: 'Masterpiece of indigenous Bengal Chala roof architecture.', architecturalStyle: 'Bengal Terracotta Chala and Ratna Style' },
      { name: 'Victoria Memorial & Howrah Bridge', location: 'Kolkata', type: 'Monument', isUnesco: false, historicalDescription: 'Magnificent white Makrana marble palace commemorating Queen Victoria, set amidst 64 acres of gardens; nearby cantilever Howrah Bridge spans the Hooghly.', culturalImportance: 'Architectural emblem of Kolkata’s colonial past and living present.', architecturalStyle: 'Indo-Saracenic and British Classical Marble Architecture' }
    ],
    artHandicrafts: [
      { name: 'Bankura Terracotta Horses', type: 'Pottery', description: 'Earthy red clay horses with long erect ears and arched necks, originally created as votive offerings to village deity Dharmathakur.', culturalImportance: 'Universal symbol of All-India handicrafts.' },
      { name: 'Kantha Hand Embroidery', type: 'Handloom', description: 'Running stitch needlecraft created on layered tussar or mulberry silk portraying birds, lotus blossoms, and rural life.', culturalImportance: 'GI-tagged ancestral needlecraft.' }
    ]
  },
  {
    id: 'JH',
    name: 'Jharkhand',
    tagline: 'Land of Forests, Waterfalls and Tribal Heritage',
    capital: 'Ranchi',
    region: 'Eastern',
    isUnionTerritory: false,
    mapColor: '#84cc16',
    coordinates: { x: 450, y: 415 },
    about: {
      introduction: 'Jharkhand (The Land of Forests) is a verdant plateau of cascading waterfalls (Hundru, Dassam), ancient rock shelters, sacred Sal groves, and vibrant Santhal, Munda, and Oraon tribal communities.',
      historicalBackground: 'Homeland of legendary tribal freedom hero Birsa Munda ("Dharti Aaba") who led the Ulgulan rebellion against British colonial exploitation; part of the ancient Chota Nagpur plateau.',
      culturalIdentity: 'Deep ecological communion with mother nature (Jal, Jungle, Jameen), Sohrai and Khovar mural arts, Sarhul spring flower worship, and rhythmic tribal circle dances.',
      officialLanguage: 'Hindi',
      secondaryLanguages: 'Santhali (Ol Chiki script), Mundari, Kurukh, Ho, Nagpuri',
      importantTraditions: ['Sarhul blooming Sal tree festival', 'Karam tree festival', 'Sohrai cattle thanksgiving']
    },
    culture: {
      customs: ['Offering prayers at the sacred village Sarna grove (abode of village spirits)', 'Painting the mud exterior of homes with Sohrai animal motifs after the monsoon', 'Greeting with "Johar" with folded hands'],
      practices: ['Community hunting and fishing festivals (Sendra)', 'Community circle dancing around the Mandar drum'],
      folkTraditions: ['Seraikela Chhau classical mask dance', 'Jhumar dance during harvest', 'Paika martial sword dance'],
      localLifestyle: 'Sustained by forest gathering (mahua, sal seeds, lac), terrace agriculture, and village brotherhood.',
      traditionalCelebrations: 'Sarhul is celebrated when Sal trees burst into blossom in spring, worshipping the village deity Singbonga.'
    },
    food: [
      { name: 'Dhuska with Ghugni', description: 'Crisp deep-fried savory pancakes made from soaked rice and chana dal batter, served with spicy black chickpea curry (ghugni) and fried green chilies.', culturalImportance: 'Signature breakfast delicacy across Jharkhand.' },
      { name: 'Rugra & Bamboo Shoot Curry', description: 'Wild indigenous mushroom (Rugra) with a crunchy outer shell and soft peppery interior harvested from Sal forests during monsoons, alongside tender bamboo shoots (Karil).', culturalImportance: 'Rare wild forest delicacy with high medicinal value.' },
      { name: 'Arsa Roti & Tilkut', description: 'Traditional sweet pancake prepared from powdered rice, jaggery, and sesame seeds fried in pure ghee, accompanied by beaten sesame-sugar wafers.', culturalImportance: 'Festive sweet prepared during weddings and Makar Sankranti.' }
    ],
    dressing: {
      menClothing: { name: 'Bhagwan & Gamchha', description: 'Traditional handwoven unstitched coarse cotton cloth worn around the waist with a colorful border, paired with a tribal turban.' },
      womenClothing: { name: 'Parhan & Panchi', description: 'Two-piece handloom tribal attire featuring an upper wrap (Panchi) and a lower skirt (Parhan) with red and white geometric borders.', sareeStyles: 'Santhali handwoven sarees with distinctive woven motifs.' },
      regionalTextiles: [
        { name: 'Santhal Handlooms', description: 'Cotton sarees handwoven in vibrant red, black, and white striped patterns on pit looms.' },
        { name: 'Tussar Silk of Kuchai', description: 'Pure organic wild tussar silk cultivated on Asan and Arjuna forest trees.' }
      ],
      traditionalOrnaments: ['Hasuli heavy silver neck collar', 'Tarki ear studs', 'Chudha heavy silver arm cuffs', 'Matha patti'],
      culturalSignificance: 'Traditional tribal attire uses primary colors that mirror the forest, earth, and sunset.'
    },
    festivals: [
      { name: 'Sarhul', timeOfYear: 'March - April', description: 'Spring tribal festival celebrating the blossoming of Sal (Shorea robusta) flowers; village priest (Pahan) offers prayers at the sacred Sarna grove for good rain and crops.', culturalImportance: 'Prime festival of Santhal, Oraon, and Munda communities.' },
      { name: 'Karam Festival', timeOfYear: 'August - September', description: 'Harvest and youth festival where branches of the sacred Karam tree are planted in the village center, with youth dancing all night around it.', culturalImportance: 'Celebrates sibling bond, fertility, and forest prosperity.' }
    ],
    danceMusic: {
      classicalDances: ['Seraikela Chhau'],
      folkDances: ['Paika martial dance', 'Jhumar', 'Domkach', 'Fagua', 'Santhali dance'],
      instruments: ['Mandar big barrel drum', 'Dhol', 'Nagada', 'Bansi (bamboo flute)', 'Shahnai'],
      musicalTraditions: 'Lyrical Santhali and Nagpuri songs praising nature, rainfall, and historical heroes.',
      highlightDance: { name: 'Seraikela Chhau', description: 'A lyrical, sophisticated mask dance originating in the royal courts of Seraikela, blending martial techniques with delicate bird-like movements depicting classical themes.', category: 'Classical' }
    },
    places: [
      { name: 'Baidyanath Dham (Deoghar)', location: 'Deoghar', type: 'Temple', isUnesco: false, historicalDescription: 'One of the 12 revered Shiva Jyotirlingas; destination of the month-long Shravani Mela where millions of saffron-clad Kanwariyas walk barefoot carrying holy Ganga water.', culturalImportance: 'Sacred center of Santhal Pargana pilgrimage.', architecturalStyle: 'East Indian Nagara Stone Temple with Gold Kalash' },
      { name: 'Hundru & Dassam Falls', location: 'Ranchi District', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Spectacular falls on the Subarnarekha and Kanchi rivers cascading 98 meters over jagged Chota Nagpur metamorphic rocks.', culturalImportance: 'Revered natural landmarks celebrated in tribal folklore.', architecturalStyle: 'Subarnarekha River Escarpment Falls' },
      { name: 'Betla National Park & Palamau Forts', location: 'Latehar District', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Forest reserve harboring tigers and elephants; inside the deep jungle stand the ruined twin 16th-century stone forts of the Chero kings.', culturalImportance: 'Historic fortress of indigenous tribal kings.', architecturalStyle: 'Medieval Tribal Chero Stone Fortress' }
    ],
    artHandicrafts: [
      { name: 'Sohrai and Khovar Painting', type: 'Painting', description: 'Ritual wall murals created by tribal women using natural colored soils (red iron oxide, kaolin white, black manganese), applying patterns with fingers and broken combs.', culturalImportance: 'GI-tagged UNESCO-praised prehistoric rock-art descendant.' },
      { name: 'Paitkar Scroll Painting', type: 'Painting', description: 'Ancient storytelling scroll paintings created by the Chitrakar community of Amadubi village using tree bark and leaf extracts.', culturalImportance: 'One of India’s earliest surviving scroll painting traditions.' }
    ]
  },
  {
    id: 'AS',
    name: 'Assam',
    tagline: 'The Land of the Red River, Blue Hills and One-Horned Rhino',
    capital: 'Dispur',
    region: 'North-Eastern',
    isUnionTerritory: false,
    mapColor: '#15803d',
    coordinates: { x: 620, y: 330 },
    about: {
      introduction: 'Assam is the gateway to the North-East, dominated by the mighty Brahmaputra River, lush green tea gardens, the golden sheen of Muga silk, the horned rhinos of Kaziranga, and classical Sattriya dance.',
      historicalBackground: 'Ruled for 600 unbroken years by the Ahom dynasty (1228–1826) who successfully defeated 17 Mughal invasions at the Battle of Saraighat led by Lachit Borphukan.',
      culturalIdentity: 'Spirit of Bor Asom (greater inclusive Assam), reverence for Vaishnavite reformer Srimanta Sankardev, Bihu dance, and woven Gamusa towels.',
      officialLanguage: 'Assamese',
      secondaryLanguages: 'Bodo, Bengali',
      importantTraditions: ['Rongali, Kongali, and Bhogali Bihu', 'Weaving on indigenous handlooms', 'Offering Tamul-Paan with Gamosa']
    },
    culture: {
      customs: ['Welcoming guests by draping the red and white Gamosa around their neck and serving Tamul-Paan (areca nut and betel leaf) on a brass Xorai', 'Respecting river Brahmaputra as "Luit"', 'Gathering in village Namghars (prayer halls)'],
      practices: ['Chanting Borgeet devotional hymns composed by Sankardev', 'Making pithas and larus before Bihu in community kitchens'],
      folkTraditions: ['Bihu energetic spring dance', 'Bagurumba butterfly dance of Bodos', 'Ojapali ancient story-telling dance', 'Bhur Tal percussion dance'],
      localLifestyle: 'Sustained by tea planting, bamboo craftsmanship, silk rearing in every home, and serene island life in Majuli.',
      traditionalCelebrations: 'Rongali Bihu in April marks the Assamese New Year with week-long energetic dancing, drumming, and joy.'
    },
    food: [
      { name: 'Assam Laksa / Masor Tenga', description: 'Tangy and light fish curry prepared with fresh river carp, outenga (elephant apple) or tomatoes, flavored with fenugreek and mustard oil.', culturalImportance: 'Quintessential Assamese comfort dish enjoyed with steaming Joha rice.' },
      { name: 'Khaar', description: 'Unique digestive alkaline preparation made by filtering water through the sun-dried ash of burnt banana peels (kolakhar), cooked with raw papaya, pulses, or fish head.', culturalImportance: 'Every traditional Assamese meal begins with Khaar.' },
      { name: 'Pitha and Laru', description: 'Sweet rice-flour rolls stuffed with grated coconut and jaggery (Til Pitha, Ghila Pitha) alongside roasted sesame and coconut laddoos.', culturalImportance: 'Essential festive delicacies prepared during Magh Bihu.' }
    ],
    dressing: {
      menClothing: { name: 'Dhoti, Gamosa & Kurta', description: 'Handspun cotton or silk dhoti paired with kurta and the red-embroidered Gamosa draped with pride around the neck.' },
      womenClothing: { name: 'Mekhela Chador', description: 'Traditional two-piece attire featuring a pleated cylindrical bottom skirt (Mekhela) tucked into the waist, and an upper drape (Chador) woven with Muga golden silk.', sareeStyles: 'The two-piece Mekhela Chador is favored exclusively over the single-piece saree.' },
      regionalTextiles: [
        { name: 'Muga Golden Silk', description: 'Naturally glossy golden silk produced only in Assam from Antheraea assamensis silkworms; grows shinier with every wash.' },
        { name: 'Eri & Pat Silk', description: 'Eri (peace silk extracted without killing the silkworm) and lustrous white Pat mulberry silk.' }
      ],
      traditionalOrnaments: ['Jonbiri crescent moon pendant', 'Gamkharu heavy silver bangle', 'Lokaparo twin-pigeon pendant', 'Dholbiri drum-shaped locket'],
      culturalSignificance: 'The Assamese Gamosa holds GI certification and symbolizes utmost honor, hospitality, and cultural pride.'
    },
    festivals: [
      { name: 'Bohag (Rongali) Bihu', timeOfYear: 'Mid-April', description: 'Seven-day spring festival celebrating the onset of the agricultural cycle with young men and women dancing the lively Bihu to the rhythm of Dhol drums and Pepa buffalo horns.', culturalImportance: 'National festival of Assam transcending all religious lines.' },
      { name: 'Ambubachi Mela', timeOfYear: 'June', description: 'Annual fertility festival at Kamakhya Temple during the monsoon when the sanctum remains closed for three days to celebrate Mother Earth’s menstrual cycle.', culturalImportance: 'One of the most sacred Tantric Shakti pilgrimages in the world.' }
    ],
    danceMusic: {
      classicalDances: ['Sattriya (Classical Dance of India)'],
      folkDances: ['Bihu', 'Bagurumba', 'Jhumur dance of tea tribes', 'Deodhani'],
      instruments: ['Dhol drum', 'Pepa (hornpipe made of buffalo horn)', 'Gogona (jaw harp made of bamboo)', 'Bahi flute', 'Khol drum'],
      musicalTraditions: 'Borgeet devotional songs codified in the 15th century, and the immortal folk voice of Dr. Bhupen Hazarika.',
      highlightDance: { name: 'Sattriya', description: '500-year-old classical dance drama born in the Vaishnavite monasteries (Satras) of Assam, codified by Srimanta Sankardev, featuring lyrical devotional abhinaya and footwork.', category: 'Classical' }
    },
    places: [
      { name: 'Kaziranga National Park', location: 'Golaghat and Nagaon', type: 'Natural Wonder', isUnesco: true, historicalDescription: 'Vast tall elephant grass meadows and floodplains of the Brahmaputra harboring two-thirds of the world’s Great One-Horned Rhinoceroses, wild water buffaloes, and tigers.', culturalImportance: 'UNESCO World Heritage Site and legendary global conservation success.', architecturalStyle: 'Brahmaputra Alluvial Grassland Habitat' },
      { name: 'Kamakhya Temple', location: 'Guwahati (Nilachal Hill)', type: 'Temple', isUnesco: false, historicalDescription: 'Ancient Tantric Shakti Peetha dedicated to Goddess Kamakhya, featuring a beehive-shaped shikhara dome rebuilt by King Naranarayan in 1565.', culturalImportance: 'Primary center of Shakta Tantric worship in India.', architecturalStyle: 'Nilachal Temple Architecture with Hybrid Shikhara' },
      { name: 'Majuli River Island & Satras', location: 'Brahmaputra River', type: 'Heritage Site', isUnesco: false, historicalDescription: 'World’s largest inhabited river island, spiritual heart of Neo-Vaishnavism with 22 living Satras (monasteries) practicing pottery, mask-making, and monk life.', culturalImportance: 'Living cultural sanctuary of Sankari culture.', architecturalStyle: 'Indigenous Bamboo and Thatch Monastic Compounds' }
    ],
    artHandicrafts: [
      { name: 'Majuli Traditional Mask Making', type: 'Folk Craft', description: 'Masks (Mukha) handcrafted by monks from bamboo splits, clay, cow dung, and cloth, depicting mythological characters from Bhaona theatrical plays.', culturalImportance: 'GI-tagged centuries-old monastic craft.' },
      { name: 'Sarthebari Bell Metal Craft', type: 'Metalcraft', description: 'Hand-hammered bell-metal plates (Kahi), bowls (Bati), and ceremonial Xorai vessels crafted by hereditary artisans.', culturalImportance: 'GI-tagged heritage metal industry.' }
    ]
  },
  {
    id: 'SK',
    name: 'Sikkim',
    tagline: 'Land of Kanchenjunga, Monasteries and Organic Purity',
    capital: 'Gangtok',
    region: 'North-Eastern',
    isUnionTerritory: false,
    mapColor: '#059669',
    coordinates: { x: 537, y: 285 },
    about: {
      introduction: 'Sikkim is a jewel nestled under Mount Kanchenjunga (the third highest peak in the world), renowned as India’s first 100% organic state, rich in Tibetan Buddhist monasteries, alpine rhododendron sanctuaries, and serene peace.',
      historicalBackground: 'Ruled for over 300 years by the Chogyals (monarchs) of the Namgyal dynasty since 1642, until it integrated into the Indian Union in 1975.',
      culturalIdentity: 'Harmonious co-existence of Lepchas, Bhutias, and Nepalis, prayer wheels spinning in the Himalayan breeze, and sacred glacial lakes.',
      officialLanguage: 'Nepali, Sikkimese (Bhutia), Lepcha',
      secondaryLanguages: 'English, Hindi',
      importantTraditions: ['Pang Lhabsol honoring Mount Kanchenjunga', 'Losar Tibetan New Year', 'Saga Dawa Buddhist festival']
    },
    culture: {
      customs: ['Offering Khada (ceremonial white silk scarves) to greet guests and seek blessings', 'Spinning prayer wheels clockwise and circumambulating chortens (stupas)', 'Offering butter lamps at monasteries'],
      practices: ['Monastic chanting with long Dungchen horns and cymbals', 'Drinking Tongba (warm fermented millet beer) in wooden flagons through bamboo straws'],
      folkTraditions: ['Singhi Chham snow lion dance', 'Chabrung drum dance of Limbus', 'Maruni folk wedding dance', 'Yak dance of high-altitude herders'],
      localLifestyle: 'Pristine organic farming, eco-tourism, devotion to mountain deities, and deep community tranquility.',
      traditionalCelebrations: 'Pang Lhabsol is unique to Sikkim, commemorating the treaty between Lepchas and Bhutias with the guardian deity of Kanchenjunga as witness.'
    },
    food: [
      { name: 'Sikkimese Momos & Thukpa', description: 'Steamed thin-wrapper dumplings stuffed with minced meat or seasoned local organic vegetables, served with fiery Dalle Khursani chili sauce and hot noodle soup (Thukpa).', culturalImportance: 'Universal comfort food of the Eastern Himalayas.' },
      { name: 'Gundruk & Sinki Soup', description: 'Fermented leafy greens (Gundruk) and fermented radish taproots (Sinki) simmered with tomatoes, ginger, and garlic into a tangy, probiotic-rich broth.', culturalImportance: 'Ancient winter preservation staple of Nepali communities.' },
      { name: 'Sel Roti & Shimi ko Achar', description: 'Crisp ring-shaped traditional Nepali sweet rice bread fried in pure ghee, accompanied by spicy wild bean and radish pickle.', culturalImportance: 'Indispensable delicacy during Dashain and Tihar festivals.' }
    ],
    dressing: {
      menClothing: { name: 'Bakhu (Kho)', description: 'Loose ankle-length wrap-around woolen coat tied at the waist with a silk sash (Kera), worn with a full-sleeved silk shirt (Honju) and felt boots.' },
      womenClothing: { name: 'Bhutia Bakhu & Pangden', description: 'Sleeveless or sleeved silk Bakhu worn over an embroidered blouse, adorned with a colorful striped woven apron (Pangden) that indicates marriage.', sareeStyles: 'Traditional Himalayan ethnic attire is worn instead of saris.' },
      regionalTextiles: [
        { name: 'Lepcha Handloom (Thara)', description: 'Woven on indigenous back-strap looms using vegetable-dyed cotton yarn with geometric bands.' },
        { name: 'Tibetan Woolen Carpets', description: 'Hand-knotted 100-knot pure wool rugs woven with dragon and lotus emblems.' }
      ],
      traditionalOrnaments: ['Khao gold reliquary charm box set with turquoise', 'Zuk gold bangles', 'Dzi bead necklaces', 'Yencho earrings'],
      culturalSignificance: 'The colorful striped Pangden apron is an auspicious emblem of marital joy among Bhutia women.'
    },
    festivals: [
      { name: 'Pang Lhabsol', timeOfYear: 'August - September', description: 'Patriotic spiritual festival honoring Mount Kanchenjunga as the guardian protector of Sikkim, featuring the dramatic warrior dance (Kagyed) with armed dancers.', culturalImportance: 'Solemn affirmation of brotherhood and reverence for the mountains.' },
      { name: 'Saga Dawa', timeOfYear: 'May - June', description: 'The most sacred Tibetan Buddhist festival commemorating Buddha’s birth, enlightenment, and parinirvana, with grand monk processions carrying scriptures around Gangtok.', culturalImportance: 'Day of boundless merit, compassion, and charity.' }
    ],
    danceMusic: {
      classicalDances: ['Himalayan Monastic Sacred Dances'],
      folkDances: ['Singhi Chham (Snow Lion Dance)', 'Yak dance', 'Maruni', 'Tamang Selo', 'Lu Khangthamo'],
      instruments: ['Dungchen (10-foot monastic trumpet)', 'Gyaling shawm', 'Damphu tambourine', 'Chabrung drum'],
      musicalTraditions: 'Solemn Tibetan Buddhist monastic chanting and lively Nepali folk melodies echoing across tea gardens.',
      highlightDance: { name: 'Singhi Chham', description: 'The Snow Lion Dance where dancers dressed in white shaggy lion costumes with blue manes leap and tumble playfully, representing the mythical animal of Mount Kanchenjunga.', category: 'Folk' }
    },
    places: [
      { name: 'Khangchendzonga National Park', location: 'North and West Sikkim', type: 'Natural Wonder', isUnesco: true, historicalDescription: 'India’s first "Mixed Heritage" UNESCO World Heritage Site, covering 25% of Sikkim with 18 glaciers (including Zemu Glacier) and the sacred summit of Mount Kanchenjunga.', culturalImportance: 'Sacred mountain sanctuary rooted in sacred Beyul Buddhist mythology.', architecturalStyle: 'High-Altitude Glacial Alpine Biosphere' },
      { name: 'Rumtek Monastery (Dharmachakra Centre)', location: 'Gangtok', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Seat of the 16th Gyalwa Karmapa of the Black Hat Karma Kagyu lineage, reconstructed in 1966 with golden stupas, rare thangkas, and ancient manuscripts.', culturalImportance: 'Largest and most influential monastery in Sikkim.', architecturalStyle: 'Traditional Tibetan Monastic Architecture' },
      { name: 'Gurudongmar Lake', location: 'North Sikkim (5,430m)', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'One of the highest alpine lakes in the world, sacred to Buddhists, Sikhs, and Hindus; blessed by Guru Padmasambhava (Guru Rinpoche) so that one portion never freezes even in winter.', culturalImportance: 'Sacred glacial lake surrounded by snow giants.', architecturalStyle: 'High Alpine Glacial Cirque Lake' }
    ],
    artHandicrafts: [
      { name: 'Thangka Scroll Paintings', type: 'Painting', description: 'Intricate Buddhist religious scrolls painted on cotton canvas with ground mineral pigments and 24k gold, depicting mandalas and deities.', culturalImportance: 'Sacred meditational art practiced at monastic schools.' },
      { name: 'Choktse Wooden Folding Tables', type: 'Woodwork', description: 'Intricately carved wooden low folding tables carved with Buddhist auspicious symbols and painted in vibrant lacquer colors.', culturalImportance: 'GI-tagged master woodcarving craft of Sikkim.' }
    ]
  },
  {
    id: 'AR',
    name: 'Arunachal Pradesh',
    tagline: 'The Land of Dawn-Lit Mountains',
    capital: 'Itanagar',
    region: 'North-Eastern',
    isUnionTerritory: false,
    mapColor: '#047857',
    coordinates: { x: 675, y: 275 },
    about: {
      introduction: 'Arunachal Pradesh is the first Indian territory to greet the morning sun rays, an untouched frontier of dramatic snow passes (Sela Pass), 26 major indigenous tribes, and India’s largest Buddhist monastery at Tawang.',
      historicalBackground: 'Historical kingdom of Bhismaknagar mentioned in the Mahabharata; Tawang Monastery founded in 1680–81 by Merak Lama Lodre Gyatso following the wishes of the 5th Dalai Lama.',
      culturalIdentity: 'Vibrant tribal democracy (Kebang village councils), Donyi-Polo sun-moon nature reverence, intricate beadwork, and hornbill feather headgear.',
      officialLanguage: 'English',
      secondaryLanguages: 'Monpa, Nyishi, Adi, Apatani, Mishmi, Hindi',
      importantTraditions: ['Losar Festival of Monpas', 'Nyokum Yullo of Nyishis', 'Dree agricultural festival of Apatanis']
    },
    culture: {
      customs: ['Living in traditional bamboo and cane stilt houses', 'Drying meat and smoking grains over central hearth fire (chulha)', 'Wearing woven cane helmets adorned with hornbill beaks'],
      practices: ['Donyi-Polo rituals honoring the Sun (Donyi) and Moon (Polo)', 'Apatani sustainable wet rice and fish cultivation in Ziro Valley'],
      folkTraditions: ['Aji Lhamu mask dance-drama of Monpas', 'Rikham Pada dance of Nyishi women', 'Ponung circle dance of Adis'],
      localLifestyle: 'Harmonious tribal coexistence with pristine evergreen rainforests, hunting, bamboo weaving, and oral mythology.',
      traditionalCelebrations: 'Losar is celebrated for 15 days in Tawang with monastic prayers, mask dances, and butter tea feasts.'
    },
    food: [
      { name: 'Thukpa & Zan with Pika Pila', description: 'Steamed buckwheat or millet porridge (Zan) served with seasonal forest greens, alongside Pika Pila (pickled bamboo shoot with pork fat and king chili).', culturalImportance: 'Wholesome winter staple across the high mountains.' },
      { name: 'Lukter (Dried Beef/Mutton with King Chili)', description: 'Sun-dried smoked meat flakes cooked with fiery Bhut Jolokia (king chili) flakes.', culturalImportance: 'Traditional tribal protein powerhouse on mountain expeditions.' },
      { name: 'Apong (Rice Beer)', description: 'Traditional homemade organic rice and millet wine fermented with medicinal wild herbs, served in hollow bamboo mugs.', culturalImportance: 'Auspicious drink offered at all festivals and tribal ceremonies.' }
    ],
    dressing: {
      menClothing: { name: 'Woven Woolen Shingka / Gadu', description: 'Sleeveless long coats made of hand-spun yak wool, paired with cane helmets (Bopia) decorated with hornbill beaks and wild boar tusks.' },
      womenClothing: { name: 'Apatani / Monpa Traditional Weave', description: 'Hand-woven wrap-around skirt (Gale) with intricate zigzag geometric motifs, paired with multiple strands of antique turquoise and amber beads.', sareeStyles: 'Tribal ethnic wraps worn exclusively.' },
      regionalTextiles: [
        { name: 'Adi & Apatani Gale', description: 'Back-strap woven cotton skirts with geometric diamond and stripe codes indicating clan lineage.' },
        { name: 'Monpa Yak Wool Carpets', description: 'Thick warm rugs hand-woven with high-altitude sheep and yak wool.' }
      ],
      traditionalOrnaments: ['Dugbik silver chest pendant', 'Tadok heavy turquoise bead necklaces', 'Cane wrist armlets', 'Brass bell earrings'],
      culturalSignificance: 'Bead necklaces (Tadok) are ancestral wealth passed from mother to daughter as family heirlooms.'
    },
    festivals: [
      { name: 'Tawang Losar', timeOfYear: 'February - March', description: 'Monpa New Year celebrated at Tawang Monastery with Cham monastic mask dances by monks wearing fearsome papier-mâché masks depicting divine protectors.', culturalImportance: 'Celebrates the victory of good over evil.' },
      { name: 'Dree Festival of Ziro', timeOfYear: 'July', description: 'Apatani agricultural festival offering sacrifices to gods (Tamü, Metii, Meder) for bumper paddy harvest and protection against pests.', culturalImportance: 'Celebration of ancient eco-friendly agricultural harmony in Ziro Valley.' }
    ],
    danceMusic: {
      classicalDances: ['Himalayan Mahayana Monastic Ritual Dance'],
      folkDances: ['Aji Lhamu', 'Rikham Pada', 'Ponung', 'Chalo dance of Nocte', 'Buiya dance of Digaru Mishmi'],
      instruments: ['Dungchen horn', 'Babi flute', 'Emul bamboo zither', 'Yak horn trumpets'],
      musicalTraditions: 'Chanted oral epics (Abang) by the Miri shamans recounting the creation of the cosmos.',
      highlightDance: { name: 'Aji Lhamu', description: 'Traditional Tibetan-influenced dance-drama performed by Monpa dancers portraying the mythological story of King Norzang and Queen Lhamu with colorful wooden masks.', category: 'Folk' }
    },
    places: [
      { name: 'Tawang Monastery (Galden Namgey Lhatse)', location: 'Tawang', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Founded in 1681; the second-largest Buddhist monastery in the world (after the Potala Palace in Lhasa), perched at 3,000 meters; houses an 8-meter gilded Buddha statue.', culturalImportance: 'The spiritual crown of Himalayan Buddhism in India.', architecturalStyle: 'Classical Tibetan Fortress Monastic Architecture' },
      { name: 'Ziro Valley Cultural Landscape', location: 'Lower Subansiri', type: 'Heritage Site', isUnesco: false, historicalDescription: 'UNESCO tentative world heritage landscape of the Apatani tribe, famed for an ingenious centuries-old agro-forestry system of co-cultivating rice and fish.', culturalImportance: 'Living model of indigenous ecological sustainability.', architecturalStyle: 'Apatani Sustainable Bamboo Homestead Landscape' },
      { name: 'Sela Pass & Sela Lake', location: 'Tawang and West Kameng', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'High-altitude mountain pass at 4,170 meters surrounded by snow-covered summits and Paradise Lake; named after tribal maiden Sela who aided rifleman Jaswant Singh during the 1962 war.', culturalImportance: 'Gateway of historic bravery and natural majesty.', architecturalStyle: 'High Himalayan Mountain Pass and Alpine Glacial Tarn' }
    ],
    artHandicrafts: [
      { name: 'Monpa Handmade Paper (Mon Shugu)', type: 'Folk Craft', description: 'Chemical-free paper made from the inner bark of the local Daphne (Shugu Sheng) plant, used for writing Buddhist sacred scriptures.', culturalImportance: 'Revived 1,000-year-old heritage eco-craft.' },
      { name: 'Apatani Cane & Bamboo Crafts', type: 'Folk Craft', description: 'Baskets, storage bins (Yagii), and rain shields intricately woven with smoked cane splits.', culturalImportance: 'Everyday tribal utilitarian craft.' }
    ]
  },
  {
    id: 'ML',
    name: 'Meghalaya',
    tagline: 'The Abode of Clouds and Living Root Bridges',
    capital: 'Shillong',
    region: 'North-Eastern',
    isUnionTerritory: false,
    mapColor: '#0284c7',
    coordinates: { x: 585, y: 360 },
    about: {
      introduction: 'Meghalaya is a mystical cloud-shrouded plateau of roaring waterfalls (Nohkalikai), limestone caves, ancient sacred groves, and living root bridges woven from living rubber fig trees.',
      historicalBackground: 'Homeland of the Khasi, Jaintia, and Garo peoples; one of the world’s few surviving matrilineal societies where lineage and property pass from mother to youngest daughter (Khadduh).',
      culturalIdentity: 'Matrilineal kinship, deep reverence for sacred forests (Law Kyntang), vibrant rock music culture in Shillong (Rock Capital of India), and eco-engineering.',
      officialLanguage: 'English',
      secondaryLanguages: 'Khasi, Garo, Pnar',
      importantTraditions: ['Shad Suk Mynsiem dance of peaceful hearts', 'Wangala hundred drums festival', 'Living Root Bridge bio-engineering']
    },
    culture: {
      customs: ['Matrilineal surname inheritance from mother to children', 'Respecting Sacred Groves where not even a single fallen leaf may be taken out', 'Chewing Kwai (betel nut and leaf with lime) to greet any guest'],
      practices: ['Erecting stone monoliths (Mawbynna) to honor maternal ancestors', 'Community fishing and archery contests (Teer)'],
      folkTraditions: ['Shad Suk Mynsiem spring dance', 'Wangala post-harvest Garo dance', 'Nongkrem royal dance'],
      localLifestyle: 'Cool pine hill climate, love for acoustic guitars, rock bands, football, organic broom grass, and clean village living (Mawlynnong).',
      traditionalCelebrations: 'Wangala is celebrated by the Garos with 100 synchronized long oval drums honoring Misi Saljong, the god of fertility.'
    },
    food: [
      { name: 'Jadoh with Dohneiiong', description: 'Fragrant red hill rice cooked in pork stock, seasoned with ginger, bay leaves, and black sesame seed paste (Dohneiiong).', culturalImportance: 'Iconic celebratory feast of the Khasis.' },
      { name: 'Tungrymbai & Pumaloi', description: 'Fermented soybean paste cooked with pork, ginger, garlic, and black sesame; Pumaloi is steamed powdered rice cooked in a special earthen pot (Khiew Ranei).', culturalImportance: 'Probiotic traditional winter comfort meal.' },
      { name: 'Dohkhlieh', description: 'Pork salad prepared with boiled minced pork, chopped onions, ginger, and green chilies, topped with lime juice.', culturalImportance: 'Traditional side dish served at festive tables.' }
    ],
    dressing: {
      menClothing: { name: 'Jymphong', description: 'Sleeveless long open-front coat fastened with thongs in front, worn over cotton dhoti and crowned with a turban.' },
      womenClothing: { name: 'Jainsem & Dhara', description: 'Two pieces of mulberry or muga silk cloth fastened at each shoulder, draped elegantly over the body, topped with a woolen shawl (Tapmohkhmat).', sareeStyles: 'The Jainsem is the proud national dress of Khasi women.' },
      regionalTextiles: [
        { name: 'Ryndia Silk (Eri)', description: 'Eco-friendly wild eri silk hand-spun and vegetable-dyed with lac, turmeric, and local tree leaves.' },
        { name: 'Garo Dakmanda', description: 'Handwoven wrap-around skirt with a 6-inch border decorated with diamond and floral patterns.' }
      ],
      traditionalOrnaments: ['Kshan red coral and 24k gold bead necklace', 'Paila gold bead chain', 'Rupa silver filigree crown'],
      culturalSignificance: 'The golden crown (Pansngiat) worn by maidens during Shad Suk Mynsiem symbolizes purity and maternal virtue.'
    },
    festivals: [
      { name: 'Shad Suk Mynsiem', timeOfYear: 'April', description: 'The "Dance of Peaceful Hearts" celebrated by Khasis at Weiking Grounds, where maidens in silk Jainsems with silver crowns dance in an inner circle while men in warrior attire dance with whisks around them.', culturalImportance: 'Annual thanksgiving to God for harvest and life.' },
      { name: 'Wangala (100 Drums Festival)', timeOfYear: 'November', description: 'Grand post-harvest festival of the Garo tribe at Asanang, where 100 male drummers beat long oval drums while women dance in matching colorful Dakmandas with feather headbands.', culturalImportance: 'Honors Saljong, the Sun God of agriculture.' }
    ],
    danceMusic: {
      classicalDances: ['Indigenous Tribal Rhythmic Dances'],
      folkDances: ['Shad Suk Mynsiem', 'Wangala 100-drum dance', 'Nongkrem dance', 'Lahoo dance of Jaintias'],
      instruments: ['Ksing drum', 'Tangmuri woodwind pipe', 'Dama oval drum', 'Kram gong', 'Acoustic Guitar'],
      musicalTraditions: 'Fusion of ancient oral Khasi ballads (Phawar) with acoustic folk-rock and choral hymns.',
      highlightDance: { name: 'Wangala', description: 'Energetic harvest dance where lines of dancers move to the hypnotic rhythm of a hundred oval drums (Dama), mimicking the movements of animals and crops in the breeze.', category: 'Folk' }
    },
    places: [
      { name: 'Double Decker Living Root Bridge', location: 'Nongriat, Cherrapunji (Sohra)', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Centuries-old bio-engineering marvel where roots of the Ficus elastica (Indian rubber tree) are guided across fast-flowing rivers over 50 years to form strong living two-tier pedestrian bridges.', culturalImportance: 'UNESCO tentative world heritage site of indigenous botanical engineering.', architecturalStyle: 'Living Root Ficus Elastica Bio-Architecture' },
      { name: 'Nohkalikai Falls', location: 'Cherrapunji (Sohra)', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Tallest plunge waterfall in India dropping 340 meters from the cloud-shrouded plateau into an emerald-green plunge pool.', culturalImportance: 'Named after tragic Khasi folklore of Ka Likai.', architecturalStyle: 'Plunge Waterfall over Sandstone Escarpment' },
      { name: 'Mawphlang Sacred Grove', location: 'East Khasi Hills', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Ancient 800-year-old virgin forest preserved by the Khasi clan; contains ancient sacrificial stone altars, rare orchids, and medicinal trees untouched by human axes.', culturalImportance: 'Supreme living temple of Khasi nature spiritualism.', architecturalStyle: 'Pristine Indigenous Sacred Forest Ecosystem' }
    ],
    artHandicrafts: [
      { name: 'Cane and Bamboo Weaving', type: 'Folk Craft', description: 'Knup rain shields made of woven bamboo splits and dried leaves, sleeping mats, and cane stools (Mudhas).', culturalImportance: 'Indispensable rainforest living gear.' },
      { name: 'Ryndia Organic Silk Weaving', type: 'Handloom', description: 'Handloom weaving of thermal-regulating peace silk colored with 100% natural plant and madder extracts.', culturalImportance: 'Heritage sustainable silk craft of Ri-Bhoi.' }
    ]
  },
  {
    id: 'NL',
    name: 'Nagaland',
    tagline: 'Land of Festivals, Warriors and the Great Hornbill',
    capital: 'Kohima',
    region: 'North-Eastern',
    isUnionTerritory: false,
    mapColor: '#c2410c',
    coordinates: { x: 695, y: 345 },
    about: {
      introduction: 'Nagaland is a rugged mountainous homeland of 16 major indigenous warrior tribes, celebrated for the world-famous Hornbill Festival, distinctive clan shawls, brave Morung communal institutions, and spicy ghost peppers.',
      historicalBackground: 'Proud hill tribes who fiercely defended their autonomy for centuries; site of the historic Battle of Kohima (1944) termed the "Stalingrad of the East" where Allied forces halted Japanese invasion.',
      culturalIdentity: 'Courage, hospitality, vibrant woven clan shawls with distinct geometric codes, intricate woodcarvings, and soulful choir harmonies.',
      officialLanguage: 'English',
      secondaryLanguages: 'Nagamese, Ao, Angami, Sumi, Lotha, Konyak',
      importantTraditions: ['Hornbill Festival of all tribes', 'Moatsu festival of Aos', 'Sekrenyi purification of Angamis']
    },
    culture: {
      customs: ['Greeting guests with warmth and sharing smoked meats and rice beer (Zutho)', 'Wearing clan shawls that strictly denote status, deeds, and tribal identity', 'Respecting the village Morung youth learning dormitory'],
      practices: ['Singing multi-part folk ballads and church choral harmonies', 'Community feast of merit (offering feasts to the entire village)'],
      folkTraditions: ['Warrior victory dance with spears and Daos', 'Bamboo dance', 'Hornbill folk song performances'],
      localLifestyle: 'Close-knit village lifestyle governed by traditional village councils, terrace jhum farming, and wood carving.',
      traditionalCelebrations: 'The Hornbill Festival (December 1-10) unites all 16 Naga tribes at Kisama Heritage Village in an explosion of dance, song, and crafts.'
    },
    food: [
      { name: 'Smoked Pork with Axone (Akhuni)', description: 'Tender smoked pork slow-cooked with fermented soybean cakes (Axone), fiery Raja Mircha (Bhut Jolokia), and wild mountain herbs.', culturalImportance: 'The soul dish of Naga cuisine.' },
      { name: 'Anishi with Bamboo Shoot', description: 'Pork or chicken cooked with dried patties of fermented yam leaves (Anishi) and sour bamboo shoots, served with steaming hill rice.', culturalImportance: 'Traditional winter delicacy of the Ao tribe.' },
      { name: 'Zutho (Traditional Rice Beer)', description: 'Sweet and sour milky fermented rice beer brewed with special local yeast cakes, served in horn or bamboo vessels.', culturalImportance: 'Symbol of celebration, friendship, and hospitality.' }
    ],
    dressing: {
      menClothing: { name: 'Warrior Shawl & Cane Headgear', description: 'Bold black and red embroidered shawl (Tsungkotepsu / Rongsu) adorned with cowrie shells and painted motifs, paired with wild boar tusk armlets and hornbill feather headgear.' },
      womenClothing: { name: 'Mekhela & Clan Wrap', description: 'Hand-woven wrap-around skirt woven in distinctive clan patterns, paired with heavy multi-strand carnelian and glass bead necklaces.', sareeStyles: 'Traditional Naga wrap-around skirts.' },
      regionalTextiles: [
        { name: 'Naga Shawls', description: 'GI-tagged heavy handloom shawls with distinct geometric codes (e.g. Tsungkotepsu of Aos, Lohe of Angamis).' },
        { name: 'Chakesang Shawls', description: 'Handcrafted shawls made from nettle fiber and soft cotton.' }
      ],
      traditionalOrnaments: ['Carnelian and turquoise stone necklaces', 'Brass warrior neck collars', 'Conch shell ear pendants', 'Wild boar tusk collars'],
      culturalSignificance: 'Naga shawls are visual coats of arms; only warriors or those who had completed feasts of merit were permitted to wear certain prestigious patterns.'
    },
    festivals: [
      { name: 'Hornbill Festival', timeOfYear: 'December 1 - 10', description: 'The "Festival of Festivals" organized at Kisama Heritage Village, where all 16 Naga tribes showcase traditional dances, war cries, archery, indigenous games, and rock music.', culturalImportance: 'India’s premier cultural showcase uniting all Naga traditions.' },
      { name: 'Sekrenyi Festival', timeOfYear: 'February', description: 'Ten-day purification and sanctification festival of the Angami tribe, where men cleanse themselves at sacred village wells before the agricultural season begins.', culturalImportance: 'Spiritual renewal and blessing of the soul.' }
    ],
    danceMusic: {
      classicalDances: ['Tribal Martial and Festive Dances'],
      folkDances: ['Naga warrior dance', 'Bamboo dance', 'Monyu dance of Phoms', 'Aoling dance of Konyaks'],
      instruments: ['Log Drum (monumental hollowed tree trunk)', 'Tati (single-string folk lute)', 'Bamboo flute', 'Gongs'],
      musicalTraditions: 'Polyphonic choral singing and thunderous beating of the village Log Drum to signal war, peace, or festivities.',
      highlightDance: { name: 'Warrior Dance', description: 'Awe-inspiring display of martial prowess where male warriors in full regalia leap, brandish spears and daos, and shout battle cries in perfect rhythm.', category: 'Folk' }
    },
    places: [
      { name: 'Kisama Heritage Village', location: 'Kohima District', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Specially created amphitheater and tribal village compound featuring authentic traditional Morung houses of all 16 Naga tribes; home of the Hornbill Festival.', culturalImportance: 'Living museum of Naga architectural styles.', architecturalStyle: 'Traditional Naga Timber and Thatched Morung Architecture' },
      { name: 'Dzukou Valley', location: 'Kohima / Senapati border', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Rolling emerald-green undulating valley carpeted with endemic Dzukou lilies and bamboo grass at 2,452 meters.', culturalImportance: 'Sacred paradise of mountain serenity and trekker haven.', architecturalStyle: 'High-Altitude Rolling Glacial Valley' },
      { name: 'Kohima War Cemetery', location: 'Kohima', type: 'Monument', isUnesco: false, historicalDescription: 'Commonwealth memorial on Garrison Hill commemorating Allied and Indian soldiers who fell during the 1944 Battle of Kohima; famous epitaph: "When You Go Home, Tell Them Of Us And Say, For Your Tomorrow, We Gave Our Today".', culturalImportance: 'World-renowned memorial of supreme courage.', architecturalStyle: 'Terraced Memorial Garden and Stone Cross' }
    ],
    artHandicrafts: [
      { name: 'Naga Wood Carving', type: 'Woodwork', description: 'Carved village gate pillars, Morung facades, and wooden mugs depicting human heads, hornbill birds, and mithun horns.', culturalImportance: 'Centuries-old tribal warrior artistic legacy.' },
      { name: 'Black Terracotta Pottery of Longkhim', type: 'Pottery', description: 'Handcrafted pottery made without a potter’s wheel using hand-kneading and paddle-beating techniques.', culturalImportance: 'Indigenous pottery technology.' }
    ]
  },
  {
    id: 'MN',
    name: 'Manipur',
    tagline: 'Jeweled Land of Classical Raas Leela and Floating Loktak',
    capital: 'Imphal',
    region: 'North-Eastern',
    isUnionTerritory: false,
    mapColor: '#a21caf',
    coordinates: { x: 685, y: 390 },
    about: {
      introduction: 'Manipur (The Jewel of India) is an enchanted valley surrounded by nine hills, celebrated for the sublime classical Manipuri Raas Leela dance, the world’s only floating national park on Loktak Lake, martial Thang-Ta, and the origin of modern Polo.',
      historicalBackground: 'Ancient Meitei kingdom of Kangleipak recorded in the royal chronicle Cheitharol Kumbaba dating back to 33 CE; modernized polo (Sagol Kangjei) was discovered here by the British.',
      culturalIdentity: 'Deep synthesis of Sanamahism and Vaishnavism, matriarchal trade power at the world’s largest all-women market (Ima Keithel), and martial discipline.',
      officialLanguage: 'Meiteilon (Manipuri)',
      importantTraditions: ['Manipuri Raas Leela temple dance', 'Yaoshang festival of colours', 'Kang Rath Yatra of Jagannath']
    },
    culture: {
      customs: ['Sanamahi worship at the southwestern corner hearth of every Meitei home', 'Respecting the maternal business authority of mothers at Ima Keithel', 'Welcoming guests with folded hands and "Khurumjari"'],
      practices: ['Singing Nat Sankirtana devotional hymns with Pung drums and Kartal cymbals', 'Traditional archery and Sagol Kangjei (polo) matches'],
      folkTraditions: ['Thang-Ta martial art with swords and spears', 'Lai Haraoba festival of gods', 'Pung Cholom drum dance'],
      localLifestyle: 'Centered on rice farming, handloom weaving on wooden frame looms, wetland fishing on Loktak Lake, and sports excellence.',
      traditionalCelebrations: 'Lai Haraoba celebrated to please the ancestral sylvan deities (Umang Lai) with re-enactment of the creation of the universe.'
    },
    food: [
      { name: 'Kangshoi & Eromba', description: 'Vegetable broth cooked with fermented dry fish (Ngari), potatoes, seasonal greens, and chili; Eromba is a mashed delight of boiled vegetables with fiery red chilies and ngari.', culturalImportance: 'Everyday soul food of Meitei households.' },
      { name: 'Singju', description: 'Spicy raw salad of finely shredded lotus stems, cabbage, seasonal herbs, roasted gram flour, and fermented fish/sesame dressing.', culturalImportance: 'Beloved evening street food across Imphal.' },
      { name: 'Chak-Hao Kheer', description: 'Rich dessert prepared from aromatic, nutrient-rich GI-tagged Manipuri black rice simmered in milk, sugar, cardamoms, and cashews.', culturalImportance: 'Royal ceremonial sweet dish with vibrant deep purple color.' }
    ],
    dressing: {
      menClothing: { name: 'Dhoti-Kurta & Koyet', description: 'White silk dhoti and kurta paired with an elegantly folded white turban (Koyet) adorned with gold borders.' },
      womenClothing: { name: 'Innaphi & Phanek', description: 'Handwoven wrap-around skirt (Phanek) with horizontal stripes and lotus-embroidered borders, paired with a gossamer-fine pastel stole (Innaphi).', sareeStyles: 'Potloi cylindrical stiffened bridal costume used in Raas Leela.' },
      regionalTextiles: [
        { name: 'Moirang Phee', description: 'Delicate cotton weave featuring temple teeth (Yarong) patterns along the borders, holding GI status.' },
        { name: 'Shaphee Lanphee', description: 'Black ceremonial shawl hand-embroidered with symbols of horse, moon, sun, and elephant presented to brave warriors.' }
      ],
      traditionalOrnaments: ['Kiyang-Lik necklace', 'Liksoi heavy bead collar', 'Mareipara gold coin chain'],
      culturalSignificance: 'The Potloi bridal dress is a magnificent artistic costume adorned with mirrors and sequins, designed originally by Maharaja Bhagyachandra.'
    },
    festivals: [
      { name: 'Yaoshang', timeOfYear: 'February - March (5 days)', description: 'Spring festival of Manipur coinciding with Holi, featuring Thabal Chongba (dancing by moonlight) where young boys and girls hold hands in large circles, combined with statewide sports competitions.', culturalImportance: 'Premier youth and sports festival of Manipur.' },
      { name: 'Lai Haraoba', timeOfYear: 'April - May', description: 'Ancient festival worshipping ancestral deities through ritual dances performed by Maibis (priestesses) describing the creation of the earth and human body.', culturalImportance: 'Preserves the pre-Hindu Sanamahi mythology of Manipur.' }
    ],
    danceMusic: {
      classicalDances: ['Manipuri (One of the 8 Classical Dances of India)'],
      folkDances: ['Thang-Ta martial dance', 'Pung Cholom drum acrobatics', 'Kartal Cholom', 'Luivat Pheizak of Tangkhuls'],
      instruments: ['Pung barrel drum', 'Pena (ancient bowed lute with bell)', 'Kartal cymbals', 'Bansuri'],
      musicalTraditions: 'Nat Sankirtana (inscribed by UNESCO as Intangible Cultural Heritage of Humanity).',
      highlightDance: { name: 'Manipuri Raas Leela', description: 'Sublime, lyrical classical temple dance depicting the divine love of Radha and Krishna, characterized by gentle, swaying circular movements without abrupt stops, accompanied by the soulful Pena.', category: 'Classical' }
    },
    places: [
      { name: 'Loktak Lake & Keibul Lamjao', location: 'Bishnupur District', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Largest freshwater lake in Northeast India, famed for round floating islands of vegetation (Phumdis); home to Keibul Lamjao, the world’s only floating national park and sanctuary of the endangered Sangai brow-antlered dancing deer.', culturalImportance: 'Ecological wonder of the world.', architecturalStyle: 'Floating Phumdi Wetland Ecosystem' },
      { name: 'Kangla Fort', location: 'Imphal', type: 'Fort', isUnesco: false, historicalDescription: 'Ancient royal citadel on the banks of the Imphal River, historic seat of Manipur’s kings since King Pakhangba in 33 CE; contains sacred Sanamahi shrines and stone dragons (Kangla Sha).', culturalImportance: 'Spiritual and political heart of Meitei history.', architecturalStyle: 'Ancient Meitei Royal Brick and Stone Citadel' },
      { name: 'Ima Keithel (Mother’s Market)', location: 'Imphal', type: 'Heritage Site', isUnesco: false, historicalDescription: '500-year-old market run exclusively by 5,000+ married women traders selling handlooms, local produce, and handicrafts; the largest all-women market in the world.', culturalImportance: 'Iconic symbol of women empowerment in Indian history.', architecturalStyle: 'Traditional Open Market Pavilions' }
    ],
    artHandicrafts: [
      { name: 'Kauna Water Reed Craft', type: 'Folk Craft', description: 'Eco-friendly mats, cushions, bags, and laundry baskets woven from spongy Kauna wetland reeds.', culturalImportance: 'GI-tagged sustainable craft export.' },
      { name: 'Longpi Black Pottery', type: 'Pottery', description: 'Unglazed black cooking pots and teapots handcrafted by Tangkhul Naga artisans from a mixture of serpentinite stone and weathered clay, without a potter’s wheel.', culturalImportance: 'Ancient metal-free cookware prized across the globe.' }
    ]
  },
  {
    id: 'MZ',
    name: 'Mizoram',
    tagline: 'Land of Blue Mountains, Cheraw Dance and Bamboo Forests',
    capital: 'Aizawl',
    region: 'North-Eastern',
    isUnionTerritory: false,
    mapColor: '#be185d',
    coordinates: { x: 655, y: 435 },
    about: {
      introduction: 'Mizoram is a tranquil hilly sanctuary of rolling pine and bamboo-covered peaks, famed for its extraordinary Cheraw bamboo dance, 100% voluntary blood donation culture, high literacy, and deep community bonding known as Tlawmngaihna.',
      historicalBackground: 'Homeland of the Mizo tribes (Lushai, Hmar, Ralte, Pawi) who migrated into the Lushai Hills; integrated into independent India and attained full statehood in 1987.',
      culturalIdentity: 'The code of Tlawmngaihna (selfless service and hospitality to others), four-part choral singing in churches, vibrant woven Puan skirts, and bamboo ecology.',
      officialLanguage: 'Mizo',
      secondaryLanguages: 'English',
      importantTraditions: ['Chapchar Kut spring festival', 'Cheraw bamboo dance', 'Tlawmngaihna community selflessness']
    },
    culture: {
      customs: ['Practicing Tlawmngaihna—compelling everyone to be kind, unselfish, and helpful without expectation of reward', 'Nghah Lou Dawr (shops without shopkeepers where buyers drop money in a tin box on honor code)', 'Gathering for community choir practice'],
      practices: ['Bamboo harvesting and processing during flowering seasons', 'Community voluntary labor (Hnatlang) for village development'],
      folkTraditions: ['Cheraw bamboo dance', 'Khuallam dance for guests', 'Chheihlam group dance accompanied by bamboo beating'],
      localLifestyle: 'Peaceful hilltop living in scenic Aizawl, guitar strumming on balconies, terrace farming, and disciplined civic cleanliness.',
      traditionalCelebrations: 'Chapchar Kut celebrated in March when bamboo trees are cut and left to dry in jhum fields, with everyone singing and dancing in traditional attire.'
    },
    food: [
      { name: 'Bai', description: 'Wholesome stew prepared by boiling fresh seasonal vegetables, pork or chicken, mustard greens, and bamboo shoots with baking soda or fermented pork fat (Sa-um).', culturalImportance: 'The staple comfort broth of every Mizo family.' },
      { name: 'Vawksa Rep & Sawhchiar', description: 'Smoked pork stir-fried with mustard leaves and king chili, alongside Sawhchiar (a hearty rice porridge cooked with tender meat, ginger, and aromatic herbs).', culturalImportance: 'Essential festive dish served at community feasts.' },
      { name: 'Koat Pitha & Sanpiau', description: 'Fried fritters made from ripe bananas, rice flour, and jaggery, paired with Sanpiau (rice porridge garnished with coriander, black pepper, and crispy fried fish).', culturalImportance: 'Beloved tea-time street snacks in Aizawl.' }
    ],
    dressing: {
      menClothing: { name: 'White Cotton Wrap & Shirt', description: 'Comfortable cotton shirt paired with an unstitched handwoven white wrap with black or red border stripes.' },
      womenClothing: { name: 'Puan & Kawrchei', description: 'Magnificent hand-woven cylindrical wrap-around skirt (Puan) paired with a fitted blouse (Kawrchei) embroidered with vibrant diamond patterns.', sareeStyles: 'The Puan is the universal national dress of Mizo women.' },
      regionalTextiles: [
        { name: 'Puanchei', description: 'The most prestigious colorful Mizo wedding and festival skirt, woven in red, black, and white bands.' },
        { name: 'Ngotekherh & Hmaram', description: 'Traditional black and white checkered wraps holding GI status.' }
      ],
      traditionalOrnaments: ['Vakiria headgear made of bamboo circlet adorned with parrot feathers and beetle wings', 'Thival amber bead necklaces'],
      culturalSignificance: 'Every Mizo girl is taught to weave her own Puan, which signifies her family honor.'
    },
    festivals: [
      { name: 'Chapchar Kut', timeOfYear: 'March', description: 'The greatest spring festival celebrated at Assam Rifles Ground in Aizawl, where thousands in full traditional regalia dance Cheraw, Khuallam, and Chheihlam to booming gongs.', culturalImportance: 'Statewide festival celebrating joy, peace, and brotherhood.' },
      { name: 'Mim Kut & Pawl Kut', timeOfYear: 'August and December', description: 'Harvest thanksgiving festivals offering gratitude for maize and paddy yields with shared community feasts.', culturalImportance: 'Ancient agricultural thanksgiving.' }
    ],
    danceMusic: {
      classicalDances: ['Traditional Mizo Folk Dances'],
      folkDances: ['Cheraw (Bamboo Dance)', 'Khuallam (Welcome Dance)', 'Chheihlam', 'Sarlamkai warrior dance'],
      instruments: ['Khuang (indigenous wooden drum)', 'Darbuk (brass gongs)', 'Rawchhem (bamboo bagpipe)', 'Acoustic Guitars'],
      musicalTraditions: 'Famous for Western classical choral four-part singing and melancholic folk songs (Hla).',
      highlightDance: { name: 'Cheraw Dance', description: 'The world-famous bamboo dance where four to eight men hold and clap long horizontal bamboo poles rhythmically against the ground, while graceful maidens in Puanchei step in and out of the closing frames with swift footwork.', category: 'Folk' }
    },
    places: [
      { name: 'Phawngpui (Blue Mountain)', location: 'Lawngtlai District', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Highest mountain peak in Mizoram (2,157m), revered as the abode of the mountain goddess; sanctuary of rare Blyth’s tragopan birds, cloud leopards, and blooming rhododendrons.', culturalImportance: 'Sacred natural peak in Mizo folklore.', architecturalStyle: 'Sub-Alpine Mountain Peak with Cliffs' },
      { name: 'Reiek Tlang & Heritage Village', location: 'Mamit District', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Dramatic 1,500m cliff ridge with panoramic views; at the base lies a preserved Mizo model village featuring authentic tribal chief (Lal) houses and bachelor dormitories (Zawlbuk).', culturalImportance: 'Living preservation of pre-colonial Mizo village life.', architecturalStyle: 'Traditional Thatched Mizo Bamboo Homesteads' },
      { name: 'Tam Dil Lake', location: 'Saitual District', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Serene natural lake of crystal-clear water enveloped by virgin evergreen forests, celebrated in Mizo romantic folklore.', culturalImportance: 'Prime tranquil nature retreat and fish breeding sanctuary.', architecturalStyle: 'Natural Tectonic Lake in Forest Valley' }
    ],
    artHandicrafts: [
      { name: 'Mizo Bamboo and Cane Work', type: 'Folk Craft', description: 'Lightweight hats, rain caps, bamboo furniture, and traditional carrying baskets (Thlangra and Paiem).', culturalImportance: 'Mastery over the abundant bamboo of Mizoram.' },
      { name: 'Puan Handloom Weaving', type: 'Handloom', description: 'Intricate back-strap and loin-loom weaving producing geometric tribal skirts with brilliant color fastness.', culturalImportance: 'GI-tagged traditional female domestic artistry.' }
    ]
  },
  {
    id: 'TR',
    name: 'Tripura',
    tagline: 'Land of Palaces, Ancient Rock Carvings and Bamboo Art',
    capital: 'Agartala',
    region: 'North-Eastern',
    isUnionTerritory: false,
    mapColor: '#d97706',
    coordinates: { x: 625, y: 422 },
    about: {
      introduction: 'Tripura is an ancient royal kingdom of fairy-tale floating white water palaces (Neermahal), mysterious colossal rock-cut Shaivite bas-reliefs at Unakoti, classical Ujjayanta Palace, and the lively Hojagiri balance dance.',
      historicalBackground: 'Ruled by the Manikya dynasty for over five centuries, documented in the royal Sanskrit-Bengali chronicle Rajmala; officially acceded to India in 1949.',
      culturalIdentity: 'Synthesis of indigenous Tripuri tribal culture (Reang, Jamatia, Debbarma) and Bengali literature; patron of Rabindranath Tagore.',
      officialLanguage: 'Bengali, Kokborok',
      secondaryLanguages: 'English',
      importantTraditions: ['Kharchi Puja of 14 Gods', 'Garia Puja spring festival', 'Hojagiri pot-balancing dance']
    },
    culture: {
      customs: ['Worshipping the Fourteen Gods (Chaturdasha Devata) at Old Agartala without caste barriers', 'Balancing earthen lamps and brass bottles on heads during Hojagiri dances', 'Greeting with "Hambai" in Kokborok'],
      practices: ['Community bamboo and cane furniture construction', 'Worshipping Lord Shiva at Unakoti hills on Ashokastami'],
      folkTraditions: ['Hojagiri acrobatic dance of Reangs', 'Garia dance with bamboo sticks', 'Bizhu dance of Chakmas', 'Lebang Boomani harvest dance'],
      localLifestyle: 'Tranquil balance between tea plantations, bamboo groves, pineapple cultivation, and royal palace gardens.',
      traditionalCelebrations: 'Kharchi Puja celebrated in July where thousands gather for 7 days to cleanse Mother Earth from all sins.'
    },
    food: [
      { name: 'Mui Borok & Berma', description: 'Traditional oil-free Tripuri meal cooked with fermented dry fish (Berma), green chilies, wild herbs, tomatoes, and vegetables.', culturalImportance: 'The quintessential soul flavor of indigenous Tripura cuisine.' },
      { name: 'Chakhwi with Bamboo Shoot', description: 'Aromatic dish prepared with young bamboo shoots, pork, jackfruit seeds, and local alkaline baking soda (Khar).', culturalImportance: 'Healthy oil-free traditional festival delicacy.' },
      { name: 'Panch Phoron Tarkari & Bangui Rice', description: 'Boiled sticky binni rice mixed with ginger, onions, and pork fat, wrapped in banana leaves and slow-steamed.', culturalImportance: 'Beloved indigenous picnic and travel food.' }
    ],
    dressing: {
      menClothing: { name: 'Rikutu & Duti', description: 'Handwoven cotton lower wrap (Duti) paired with a traditional upper wrap (Rikutu) and a cotton pagri.' },
      womenClothing: { name: 'Rignai & Risa', description: 'Magnificent two-piece handloom attire: a wrap-around skirt (Rignai) and a short chest wrap (Risa) woven with intricate geometric motifs on loin looms.', sareeStyles: 'Traditional Rignai is favored during festivals.' },
      regionalTextiles: [
        { name: 'Tripura Risa', description: 'Prestigious handwoven chest wrap holding GI status, presented as a badge of honor to esteemed dignitaries.' },
        { name: 'Pachra Handloom', description: 'Full-length traditional drape woven with colorful stripes.' }
      ],
      traditionalOrnaments: ['Rangbwtang silver coin necklace', 'Khadu heavy silver armlets', 'Wakhum bamboo hair ornaments'],
      culturalSignificance: 'The Rignai pattern worn by a Tripuri maiden originally identified her specific clan and social standing.'
    },
    festivals: [
      { name: 'Kharchi Puja', timeOfYear: 'July', description: 'Grand seven-day state festival in Old Agartala worshipping the Fourteen Gods (Chaturdasha Devata) with chanting, rituals, and massive tribal-non-tribal congregations.', culturalImportance: 'Centuries-old royal festival purifying the earth.' },
      { name: 'Garia Puja', timeOfYear: 'April', description: 'Spring tribal festival honoring Baba Garia, the deity of livestock, wealth, and fertility, celebrated with energetic dancing with a sacred bamboo pole.', culturalImportance: 'Communal prayer for domestic peace and abundant harvest.' }
    ],
    danceMusic: {
      classicalDances: ['Synthesis of Classical and Indigenous Dances'],
      folkDances: ['Hojagiri (Reang balance dance)', 'Garia dance', 'Bizhu dance', 'Hai-Hak dance', 'Lebang Boomani'],
      instruments: ['Kham (big wooden drum)', 'Sumui (bamboo flute)', 'Sarinda string fiddle', 'Chongpreng'],
      musicalTraditions: 'Rich repertoire of Kokborok folk ballads recounting royal legends and romantic harvest songs.',
      highlightDance: { name: 'Hojagiri', description: 'Awe-inspiring acrobatic dance performed by Reang tribal women balancing on earthen pitchers (Kalsi) while twirling lighted brass lamps on plates held in hands and on heads, without breaking balance.', category: 'Folk' }
    },
    places: [
      { name: 'Unakoti Heritage Rock Reliefs', location: 'Kailashahar', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Ancient Shaivite pilgrimage dating to the 7th–9th centuries, featuring thousands of colossal bas-relief rock carvings on a hillside, including the 30-foot central Unakotiswara Kal Bhairava head.', culturalImportance: 'UNESCO tentative world heritage site shrouded in legends of one less than one crore (unakoti) deities.', architecturalStyle: 'Rock-Cut Colossal Bas-Relief Stone Carvings' },
      { name: 'Ujjayanta Palace', location: 'Agartala', type: 'Palace', isUnesco: false, historicalDescription: 'Neoclassical royal palace built in 1901 by Maharaja Radha Kishore Manikya, featuring tiled floors, curved wooden ceilings, grand domes, and Mughal water fountains; now Tripura State Museum.', culturalImportance: 'Architectural jewel named by Nobel Laureate Rabindranath Tagore.', architecturalStyle: 'Indo-Saracenic and Neoclassical Royal Architecture' },
      { name: 'Neermahal (Water Palace)', location: 'Melaghar, Rudrasagar Lake', type: 'Palace', isUnesco: false, historicalDescription: 'One of only two water palaces in India, built in 1930 in the middle of Rudrasagar Lake by Maharaja Bir Bikram Kishore Manikya as a royal summer residence.', culturalImportance: 'Marvel of lakeside architectural engineering.', architecturalStyle: 'Indo-Islamic and British Rajput Water Pavilion' }
    ],
    artHandicrafts: [
      { name: 'Tripura Bamboo & Cane Screen Craft', type: 'Folk Craft', description: 'World-famous wafer-thin bamboo screens, lampshades, fruit baskets, and decorative partitions crafted with microscopic slicing of Muli bamboo.', culturalImportance: 'India’s most refined bamboo handicraft export.' },
      { name: 'Risa Handloom Weaving', type: 'Handloom', description: 'Intricate loin-loom woven fabric decorated with traditional geometric tribal symbols.', culturalImportance: 'GI-tagged national identity textile.' }
    ]
  }
];
