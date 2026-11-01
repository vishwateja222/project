import { StateData } from '../../types/culture';

export const WEST_CENTRAL_STATES: StateData[] = [
  {
    id: 'GJ',
    name: 'Gujarat',
    tagline: 'Land of Legends, Lions and Vibrant Navratri',
    capital: 'Gandhinagar',
    region: 'Western',
    isUnionTerritory: false,
    mapColor: '#eab308',
    coordinates: { x: 150, y: 455 },
    about: {
      introduction: 'Gujarat is a dynamic land of maritime traders, pristine white salt deserts of Kutch, Asiatic lions in Gir, the birthplace of Mahatma Gandhi, and the world’s longest dance festival—Navratri.',
      historicalBackground: 'Home to the ancient Harappan port city of Lothal with the world’s earliest tidal dock; ruled by the Solankis who built the Sun Temple at Modhera and Rani ki Vav.',
      culturalIdentity: 'Spirit of enterprise, peaceful vegetarianism, vibrant mirror-work textiles, rhythmic Garba circles, and sweet-tangy culinary balance.',
      officialLanguage: 'Gujarati',
      importantTraditions: ['Navratri Garba celebrations', 'Rann Utsav in the white desert', 'Uttarayan International Kite Festival']
    },
    culture: {
      customs: ['Greeting with "Jai Shri Krishna" or "Kem Cho"', 'Eating a wholesome thali featuring sweet-savory combinations', 'Welcoming guests with roasted mukhwas (mouth freshener)'],
      practices: ['Spinning khadi on the Charkha (Gandhian heritage)', 'Kite flying from rooftops during Makar Sankranti'],
      folkTraditions: ['Garba and Dandiya Raas in massive synchronized circles', 'Bhavai folk street drama', 'Tippani dance of coastal Saurashtra women'],
      localLifestyle: 'Mercantile enterprise, strong community bonding, vibrant evening street food gatherings (Manek Chowk), and artistic handloom weaving.',
      traditionalCelebrations: 'Navratri is celebrated for nine consecutive nights with millions dancing until dawn in traditional Chaniya Cholis.'
    },
    food: [
      { name: 'Gujarati Thali with Dhokla & Khandvi', description: 'Elaborate platter featuring steamed spongy fermented gram-flour Dhokla, delicate rolled Khandvi tempered with mustard seeds, Dal, Kadhi, Rotli, and Aamras.', culturalImportance: 'Pinnacle of balanced vegetarian gastronomy.' },
      { name: 'Undhiyu', description: 'Slow-cooked earthen pot winter stew of seasonal winter vegetables (surti papdi, purple yam, baby eggplants, fenugreek muthias) simmered upside down in the ground.', culturalImportance: 'Signature festive dish prepared during Uttarayan kite flying.' },
      { name: 'Thepla & Shrikhand', description: 'Spiced fenugreek leaf flatbread that stays fresh for days, paired with chilled strained yogurt dessert flavored with saffron and cardamom.', culturalImportance: 'Beloved travel staple of Gujarati globetrotters.' }
    ],
    dressing: {
      menClothing: { name: 'Chorno & Kediyu', description: 'Flared gathered tunic (Kediyu) embroidered with mirrors and threadwork, worn over tight trousers (Chorno) and a colorful turban (Phento).' },
      womenClothing: { name: 'Chaniya Choli & Bandhani Dupatta', description: 'Heavily pleated flared skirt (Chaniya) adorned with Kutchi mirror work, paired with an embroidered backless choli and tie-dye Bandhani veil.', sareeStyles: 'Patola double-ikat sarees and Panetar bridal sarees.' },
      regionalTextiles: [
        { name: 'Patan Patola', description: 'World-renowned double-ikat silk weave where both sides are identical in pattern and color; woven by Salvi families.' },
        { name: 'Kutch Bandhani & Ajrakh', description: 'Geometrical block-printed natural dye fabric using ancient indigo, madder, and pomegranate rinds.' }
      ],
      traditionalOrnaments: ['Damini forehead jewelry', 'Kandora silver waist girdle', 'Nath with chain', 'Kada chunky silver bangles'],
      culturalSignificance: 'Patan Patola is so durable that a Gujarati proverb says "The fabric may tear, but the color shall never fade".'
    },
    festivals: [
      { name: 'Navratri', timeOfYear: 'September - October', description: 'World’s longest dance festival celebrating Mother Goddess Amba, where circles of thousands dance Garba and clash Dandiya sticks to live devotional singing.', culturalImportance: 'UNESCO-inscribed Intangible Cultural Heritage of Humanity.' },
      { name: 'International Kite Festival (Uttarayan)', timeOfYear: 'January', description: 'The sky over Ahmedabad and Surat fills with millions of colorful kites with cheers of "Kai Po Che!" as winds shift towards spring.', culturalImportance: 'Symbol of joy and cosmic shift towards Uttarayan.' }
    ],
    danceMusic: {
      classicalDances: ['Hindustani Classical (Kirana and Gwalior influences)'],
      folkDances: ['Garba', 'Dandiya Raas', 'Tippani', 'Padhar dance'],
      instruments: ['Dhol', 'Dholak', 'Morchang', 'Jhanjh brass cymbals', 'Sundari double reed'],
      musicalTraditions: 'Rich heritage of Haveli Sangeet devotional singing and Dayro folk poetry gatherings.',
      highlightDance: { name: 'Garba', description: 'Devotional circle dance performed around an earthen lamp (Garbha Deep) representing divine feminine energy and the cyclic wheel of life.', category: 'Folk' }
    },
    places: [
      { name: 'Rani ki Vav (The Queen’s Stepwell)', location: 'Patan', type: 'Heritage Site', isUnesco: true, historicalDescription: '11th-century inverted temple stepwell built by Queen Udayamati with seven levels of stairs and over 500 principal sculptures of Vishnu and avatars.', culturalImportance: 'Masterpiece of subterranean water architecture (UNESCO World Heritage).', architecturalStyle: 'Maru-Gurjara Stepped Subterranean Architecture' },
      { name: 'Sun Temple, Modhera', location: 'Mehsana District', type: 'Temple', isUnesco: false, historicalDescription: '11th-century Solanki shrine aligned so that at solar equinoxes, the first rays of the rising sun illuminated the diamond on the deity’s crown; includes a massive stepped reservoir (Surya Kund).', culturalImportance: 'Architectural marvel of solar orientation and stone carving.', architecturalStyle: 'Solanki / Maru-Gurjara Style' },
      { name: 'Statue of Unity', location: 'Kevadia, Narmada', type: 'Monument', isUnesco: false, historicalDescription: '182-meter bronze-clad statue honoring Sardar Vallabhbhai Patel, the Iron Man who unified 562 princely states into the Republic of India; the tallest statue on Earth.', culturalImportance: 'Global emblem of national unity and monumental engineering.', architecturalStyle: 'Contemporary Monumental Structural Engineering' }
    ],
    artHandicrafts: [
      { name: 'Rogan Art of Nirona', type: 'Painting', description: 'Rare painting technique using boiled castor oil paste mixed with natural mineral pigments, applied to cloth using a metal stylus without touching the fabric.', culturalImportance: 'Preserved by a single Khatri family in Kutch, presented to world leaders.' },
      { name: 'Sankheda Lacquered Wood Furniture', type: 'Woodwork', description: 'Handcrafted teak furniture coated with bright lacquer and gold-leaf floral patterns.', culturalImportance: 'GI-tagged royal Gujarati furniture craft.' }
    ]
  },
  {
    id: 'MH',
    name: 'Maharashtra',
    tagline: 'Land of Shivaji Maharaj, Ajanta Caves and Spirit of Mumbai',
    capital: 'Mumbai',
    region: 'Western',
    isUnionTerritory: false,
    mapColor: '#f59e0b',
    coordinates: { x: 265, y: 560 },
    about: {
      introduction: 'Maharashtra is an imperial land of Sahyadri hill fortresses built by Chhatrapati Shivaji Maharaj, rock-cut Buddhist caves of Ajanta and Ellora, soul-stirring Lavani dance, and the bustling economic engine of India.',
      historicalBackground: 'Ruled by Satavahanas, Vakatakas, Rashtrakutas, Yadavas, and the Maratha Empire which challenged Mughal hegemony across the subcontinent.',
      culturalIdentity: 'Pride in Maratha valor, Warkari saint traditions (Tukaram, Dnyaneshwar), Paithani silk sarees, and thunderous Dhol-Tasha Ganesh celebrations.',
      officialLanguage: 'Marathi',
      importantTraditions: ['Ganeshotsav public celebrations', 'Wari pilgrimage on foot to Pandharpur', 'Shivaji Maharaj Jayanti']
    },
    culture: {
      customs: ['Welcoming guests with Puran Poli and warm milk', 'Tying saffron Pheta turbans during celebrations', 'Chanting "Chhatrapati Shivaji Maharaj ki Jai!" and "Ganpati Bappa Morya!"'],
      practices: ['Pandharpur Wari 21-day walking pilgrimage with Tukaram and Dnyaneshwar Palkhis', 'Dhol-Tasha drumming troupes during Ganeshotsav'],
      folkTraditions: ['Lavani sensual-rhythmic folk dance', 'Koli fishermen dance', 'Powada heroic ballad singing', 'Gondhal ritual performance'],
      localLifestyle: 'Blend of Sahyadri ruggedness, coastal Konkan seafood love, agricultural sugar belt culture, and Mumbai’s relentless hustle.',
      traditionalCelebrations: 'Ganesh Chaturthi founded as a public festival by Lokmanya Tilak in 1893 to unite citizens during the freedom struggle.'
    },
    food: [
      { name: 'Puran Poli & Katachi Amti', description: 'Sweet flatbread stuffed with cooked chana dal, jaggery, cardamom, and nutmeg, served with a spicy tangy thin dal gravy.', culturalImportance: 'Sacred festive dish cooked on Holi, Gudi Padwa, and Diwali.' },
      { name: 'Misal Pav & Vada Pav', description: 'Spicy sprouted moth bean curry garnished with farsan, onions, and lemon served with buttered pav, alongside Mumbai’s iconic spiced potato fritter burger.', culturalImportance: 'Everyday soul food of millions across Maharashtra.' },
      { name: 'Modak (Ukdiche Modak)', description: 'Steamed rice flour dumplings shaped like water droplets stuffed with freshly grated coconut, jaggery, cardamom, and pure ghee.', culturalImportance: 'Beloved sweet offering to Lord Ganesha on Ganesh Chaturthi.' }
    ],
    dressing: {
      menClothing: { name: 'Dhoti, Kurta & Pheta', description: 'Traditional white cotton dhoti-kurta paired with a pleated crimson or saffron Kolhapuri Pheta turban and Nehru jacket.' },
      womenClothing: { name: 'Nauvari Saree (Kashta)', description: 'Nine-yard silk saree draped between the legs like a dhoti allowing complete freedom of movement, worn with matching blouse.', sareeStyles: 'Paithani silk saree with peacock (Mor) pallu and Narayan Peth saree.' },
      regionalTextiles: [
        { name: 'Paithani Silk', description: 'Ancient handloom silk weave from Paithan dating to the Satavahanas, featuring pure silver and gold zari with kaleidoscopic peacock and parrot motifs.' },
        { name: 'Himroo Weave', description: 'Persian-origin cotton and silk brocade from Aurangabad imitating Kinkhab fabrics.' }
      ],
      traditionalOrnaments: ['Kolhapuri Saaj necklace', 'Brahmani Nath pearl nose ring with green and red stones', 'Thushi choker', 'Bugadi ear ring'],
      culturalSignificance: 'The Nauvari drape was adopted by Maratha women warriors to ride horses and fight in battle alongside men.'
    },
    festivals: [
      { name: 'Ganesh Chaturthi', timeOfYear: 'August - September', description: 'Ten-day state festival where colossal idols of Lord Ganesha are worshipped in public pandals (Lalbaugcha Raja) and immersed in the Arabian Sea with thunderous Dhol-Tasha beats.', culturalImportance: 'Grandest social and religious celebration in the state.' },
      { name: 'Gudi Padwa', timeOfYear: 'March - April', description: 'Marathi New Year marked by hoisting auspicious Gudhi flags (bamboo staff with silk cloth, neem leaves, and an inverted copper pot) outside homes.', culturalImportance: 'Celebrates the victory of King Shalivahana and spring harvest.' }
    ],
    danceMusic: {
      classicalDances: ['Kathak', 'Bharatanatyam (vibrant Mumbai/Pune schools)'],
      folkDances: ['Lavani', 'Koli dance', 'Lezim energetic drill dance', 'Gondhal', 'Dhangari Gaja'],
      instruments: ['Dhol and Tasha', 'Dholki', 'Tutari curved trumpet', 'Halgi', 'Bulbul tarang'],
      musicalTraditions: 'Abhang devotional singing by saint-poets and Natya Sangeet musical theatrical tradition.',
      highlightDance: { name: 'Lavani', description: 'Sensual and energetic folk dance performed by women in 9-yard Nauvari sarees with ghungroos to the brisk tempo of the dholki drum.', category: 'Folk' }
    },
    places: [
      { name: 'Ajanta and Ellora Caves', location: 'Chhatrapati Sambhaji Nagar', type: 'Heritage Site', isUnesco: true, historicalDescription: '30 rock-cut Buddhist monument caves at Ajanta (2nd century BCE to 480 CE) with world-famous fresco paintings; Ellora features the Kailash Temple carved from a single cliff.', culturalImportance: 'Pinnacle of Indian rock-cut architecture and mural art.', architecturalStyle: 'Monolithic Rock-Cut Basalt Architecture' },
      { name: 'Raigad Fort', location: 'Raigad District', type: 'Fort', isUnesco: false, historicalDescription: 'Impregnable Sahyadri hill capital of the Maratha Empire where Chhatrapati Shivaji Maharaj was crowned in 1674 CE; surrounded by sheer cliff drops.', culturalImportance: 'Sacred symbol of Maratha sovereignty and freedom.', architecturalStyle: 'Maratha Hill Fortress Engineering' },
      { name: 'Gateway of India & Elephanta Caves', location: 'Mumbai', type: 'Monument', isUnesco: true, historicalDescription: '26-meter basalt triumphal arch overlooking Mumbai Harbor; nearby Elephanta island houses 6th-century rock-cut Shiva caves including the Trimurti masterpiece.', culturalImportance: 'Iconic gateway monument of modern India.', architecturalStyle: 'Indo-Saracenic Basalt Arch' }
    ],
    artHandicrafts: [
      { name: 'Warli Folk Painting', type: 'Painting', description: 'Ancient tribal pictorial art painted by Warli women using white rice paste, gum, and water on mud walls, using basic geometric shapes (circle, triangle, square) to depict communal harvest and Tarpa dance.', culturalImportance: 'GI-tagged indigenous tribal heritage tracing to 2500 BCE.' },
      { name: 'Kolhapuri Chappals', type: 'Craft', description: 'Handcrafted vegetable-tanned leather footwear with intricate braided straps and natural dyes.', culturalImportance: 'GI-tagged heritage footwear crafted since the 13th century.' }
    ]
  },
  {
    id: 'GA',
    name: 'Goa',
    tagline: 'Pearl of the Orient, Sun-Kissed Beaches and Baroque Churches',
    capital: 'Panaji',
    region: 'Western',
    isUnionTerritory: false,
    mapColor: '#14b8a6',
    coordinates: { x: 202, y: 663 },
    about: {
      introduction: 'Goa is a unique coastal paradise where 450 years of Portuguese heritage seamlessly fuses with ancient Konkani traditions, palm-fringed Arabian Sea beaches, and spice-scented villages.',
      historicalBackground: 'Ruled by Kadambas, Vijayanagara, and Bijapur Sultanate before Afonso de Albuquerque conquered it in 1510; remained a Portuguese territory until liberated in 1961.',
      culturalIdentity: 'Susegad relaxed way of life, harmonious blend of Catholic and Hindu traditions, Konkani language pride, fado music, and cashew fenny.',
      officialLanguage: 'Konkani',
      secondaryLanguages: 'Marathi, Portuguese, English',
      importantTraditions: ['Goa Carnival with King Momo', 'Shigmo spring folk festival', 'Feast of St. Francis Xavier']
    },
    culture: {
      customs: ['Susegad philosophy of enjoying quiet afternoon siestas and balanced living', 'Sharing Bebinca multi-layered cake during Christmas and festive feasts', 'Worshipping Shantadurga and Mangesh deities in unique deepstambha temples'],
      practices: ['Singing Mando romance ballads accompanied by the Ghumot drum', 'Community fishing in traditional canoes'],
      folkTraditions: ['Dekhnni classical-folk crossover dance', 'Fugdi clapping dance by Konkani women', 'Dhalo harvest song-dance', 'Ghumot sacred mud-drum performances'],
      localLifestyle: 'Coastal rhythm governed by coconut groves, fishing tides, brass band parades, and vibrant beach markets.',
      traditionalCelebrations: 'Shigmo is the grand Konkani spring festival featuring illuminated floats depicting Hindu epics and vibrant Ghode Modni warrior dances.'
    },
    food: [
      { name: 'Goan Fish Curry Thali (Xitt Codi)', description: 'Fresh kingfish or pomfret simmered in a creamy gravy of grated coconut, Kashmiri red chilies, coriander seeds, and sour Kokum fruit, served with Goan red unpolished rice.', culturalImportance: 'Everyday soul food of every Goan home.' },
      { name: 'Pork Vindaloo & Chicken Xacuti', description: 'Fiery dish influenced by Portuguese "carne de vinha d’alhos" cooked with palm vinegar, garlic, and peri-peri chilies; Xacuti is made with roasted poppy seeds and coconut.', culturalImportance: 'Quintessential Indo-Portuguese culinary fusion.' },
      { name: 'Bebinca', description: 'Rich 7 to 16-layer traditional dessert baked layer-by-layer using coconut milk, egg yolks, sugar, flour, and nutmeg.', culturalImportance: 'The "Queen of Goan desserts", indispensable at festive feasts.' }
    ],
    dressing: {
      menClothing: { name: 'Cotton Shirt & Shorts / Kurta', description: 'Breathable bright cotton shirts and trousers suited for tropical coastal weather, traditionally wearing cotton lungi during fishing.' },
      womenClothing: { name: 'Kunbi Saree (Aadamba)', description: 'Traditional checkered cotton saree woven in earthy red and terracotta hues, draped short above the ankles with a knot on the right shoulder.', sareeStyles: 'Draped short for working in paddy fields without restricting movement.' },
      regionalTextiles: [
        { name: 'Kunbi Handloom Weave', description: 'Ancient tribal weave revived by fashion designers, dyed with natural plant extracts.' },
        { name: 'Goan Crochet and Lace', description: 'Delicate Portuguese-introduced needle lace embroidery.' }
      ],
      traditionalOrnaments: ['Kanti necklace', 'Pattlo gold bangles', 'Goth thick bangle', 'Nath with seed pearls'],
      culturalSignificance: 'The Kunbi saree was the ancestral garb of the indigenous Kunbi and Gawda agricultural tribes.'
    },
    festivals: [
      { name: 'Goa Carnival', timeOfYear: 'February', description: 'Four days of nonstop music, dancing, and colorful parades led by King Momo before the Christian period of Lent begins.', culturalImportance: 'Brought by Portuguese in the 18th century, unique to Goa in India.' },
      { name: 'Shigmo Festival (Shigmotsav)', timeOfYear: 'March', description: 'Konkani spring festival featuring night-long folk dances (Ghode Modni, Fugdi) and grand illuminated mythological floats.', culturalImportance: 'Goan version of Holi celebrating the homecoming of warriors.' }
    ],
    danceMusic: {
      classicalDances: ['Konkani Folk and Classical Synthesis'],
      folkDances: ['Dekhnni', 'Fugdi', 'Mando', 'Dhalo', 'Ghode Modni horse dance'],
      instruments: ['Ghumot earthen pot drum with monitor lizard skin (now goat leather)', 'Kansalle cymbals', 'Violin', 'Guitar', 'Dholak'],
      musicalTraditions: 'Unique fusion of Western Portuguese harmonies with Konkani rhythms and Fado singing.',
      highlightDance: { name: 'Mando', description: 'Graceful ballroom-style dance where couples dance in lines with women holding fans and men wearing coats, singing slow melancholic romantic poetry that transitions into a fast Dulpod.', category: 'Folk' }
    },
    places: [
      { name: 'Basilica of Bom Jesus', location: 'Old Goa', type: 'Heritage Site', isUnesco: true, historicalDescription: '16th-century Baroque church holding the mortal remains of St. Francis Xavier in a silver casket; India’s first minor basilica.', culturalImportance: 'UNESCO World Heritage Site and premier Catholic pilgrimage center.', architecturalStyle: 'Baroque and Mannerist Jesuit Architecture' },
      { name: 'Mangueshi Temple', location: 'Priol, Ponda', type: 'Temple', isUnesco: false, historicalDescription: 'Dedicated to Lord Manguesh (Shiva), featuring an iconic seven-story octagonal Deepstambha (lamp tower) illuminated by oil lamps.', culturalImportance: 'Spiritual refuge of Saraswat Brahmins during the Portuguese inquisition.', architecturalStyle: 'Goan Hindu Temple Architecture with Christian and Islamic Influences' },
      { name: 'Aguada Fort & Lighthouse', location: 'Sinquerim', type: 'Fort', isUnesco: false, historicalDescription: '17th-century Portuguese coastal fortress with a natural freshwater spring (aguada) that supplied fresh water to passing merchant galleons.', culturalImportance: 'Largest and best preserved Portuguese military fort in Goa.', architecturalStyle: 'Portuguese Coastal Stone Fortification' }
    ],
    artHandicrafts: [
      { name: 'Azulejos Ceramic Tile Art', type: 'Craft', description: 'Tin-glazed, hand-painted ceramic tiles in brilliant cobalt blue depicting mythological and Goan historical scenes.', culturalImportance: 'Heritage Indo-Portuguese decorative architectural art.' },
      { name: 'Coconut Shell Carving & Brassware', type: 'Folk Craft', description: 'Intricate decorative lamps, bowls, and musical instruments crafted from discarded coconut shells and cast brass.', culturalImportance: 'Eco-friendly coastal artisan craft.' }
    ]
  },
  {
    id: 'MP',
    name: 'Madhya Pradesh',
    tagline: 'The Heart of Incredible India and Land of Khajuraho',
    capital: 'Bhopal',
    region: 'Central',
    isUnionTerritory: false,
    mapColor: '#f97316',
    coordinates: { x: 310, y: 435 },
    about: {
      introduction: 'Madhya Pradesh is the geographical and cultural heart of India, blessed with UNESCO erotic temple carvings at Khajuraho, the Great Stupa of Sanchi, dense tiger forests of Kanha and Bandhavgarh, and Gwalior’s musical palaces.',
      historicalBackground: 'Seat of Emperor Ashoka who built Sanchi Stupa; ruled by Chandela Rajputs who built Khajuraho, Paramaras of Malwa, and Scindias of Gwalior.',
      culturalIdentity: 'Vast tribal heritage (Gonds, Bhils), classical Hindustani music lineages (Tansen), sacred Narmada river parikrama, and Chanderi handloom weaving.',
      officialLanguage: 'Hindi',
      secondaryLanguages: 'Bundeli, Bagheli, Malvi, Gondi',
      importantTraditions: ['Narmada Parikrama circumambulation', 'Khajuraho Dance Festival', 'Tansen Music Samaroh in Gwalior']
    },
    culture: {
      customs: ['Greeting with "Jai Ram Ji Ki" or "Narmade Har"', 'Painting Gond motifs of the sacred Mahua tree on home walls', 'Sharing roasted corn and Dal Bafla at community gatherings'],
      practices: ['Singing Dhrupad classical ragas at sunrise', 'Narmada Aarti at Bhedaghat marble rocks'],
      folkTraditions: ['Matki dance of Malwa women balancing clay pots', 'Bhagoria haat festival of Bhil youth', 'Karma tribal dance of Gonds'],
      localLifestyle: 'Harmonious tribal and agrarian lifestyle connected to teak forests, riverbanks, and historic temple towns.',
      traditionalCelebrations: 'Khajuraho Dance Festival brings India’s greatest classical dancers to perform against the floodlit backdrop of thousand-year-old temples.'
    },
    food: [
      { name: 'Dal Bafla & Churma', description: 'Dough balls boiled in water then baked over cow dung embers, dipped generously in hot ghee, served with spicy toor dal and sweet churma.', culturalImportance: 'Hearty royal comfort dish of Malwa kings.' },
      { name: 'Poha Jalebi with Sev', description: 'Flattened rice tossed with mustard seeds, turmeric, green chilies, and soft boiled potatoes, topped with crispy Ratlami Sev and paired with hot jalebis.', culturalImportance: 'Indore’s legendary breakfast that has won national acclaim.' },
      { name: 'Bhopali Gosht Korma', description: 'Tender mutton slow-simmered in rich almond, yogurt, and aromatic spice paste, infused with screwpine (kewra) essence.', culturalImportance: 'Heritage Nawabi cuisine of Bhopal.' }
    ],
    dressing: {
      menClothing: { name: 'Dhoti-Kurta with Safa', description: 'Handloom cotton dhoti paired with kurta and a vibrant Bundelkhandi or Malwi turban.' },
      womenClothing: { name: 'Chanderi / Maheshwari Saree', description: 'Gossamer-light silk-cotton saree with shimmering gold borders and reversible pallus, introduced by Queen Ahilyabai Holkar.', sareeStyles: 'Maheshwari sarees featuring bugdi and narmada wave borders.' },
      regionalTextiles: [
        { name: 'Chanderi Weave', description: 'Translucent fabric woven with silk warp and cotton weft with golden zari motifs like ashrafi (coins).' },
        { name: 'Maheshwari Handloom', description: 'Lightweight silk-cotton sarees with geometric borders inspired by the stone carvings of Maheshwar fort.' }
      ],
      traditionalOrnaments: ['Haasli silver torque', 'Kada chunky wrist cuffs', 'Bichhiya toe rings', 'Tagdi waist band'],
      culturalSignificance: 'Chanderi and Maheshwari sarees were patronized by royal queens for their breathable luxury.'
    },
    festivals: [
      { name: 'Khajuraho Dance Festival', timeOfYear: 'February', description: 'Week-long celebration where foremost exponents of Bharatanatyam, Odissi, Kathak, and Kuchipudi perform before the Chitragupta and Vishwanatha temples.', culturalImportance: 'Celebrates the divine harmony of sculpture and dance.' },
      { name: 'Bhagoria Festival', timeOfYear: 'March (before Holi)', description: 'Vibrant spring tribal fair of Bhils and Bhilalas featuring flute playing, giant wooden Ferris wheels, and traditional matchmaking.', culturalImportance: 'Joyful celebration of youth, love, and harvest.' }
    ],
    danceMusic: {
      classicalDances: ['Gwalior Gharana of Hindustani Classical', 'Dhrupad'],
      folkDances: ['Matki', 'Karma', 'Badhai', 'Saila', 'Bhagoria dance'],
      instruments: ['Mridang', 'Pakhawaj', 'Dhrupad Tanpura', 'Gond Mandar drum'],
      musicalTraditions: 'Birthplace of Tansen (court musician of Akbar) and Baiju Bawra; home of the Gwalior and Maihar Gharanas.',
      highlightDance: { name: 'Matki Dance', description: 'Lively folk dance from Malwa where women balance multiple clay pots (matkis) on their heads while performing intricate rotational footwork to the beat of the dhol.', category: 'Folk' }
    },
    places: [
      { name: 'Khajuraho Group of Monuments', location: 'Chhatrapati Sambhaji Nagar', type: 'Temple', isUnesco: true, historicalDescription: 'Built between 950 and 1050 CE by Chandela kings; 25 surviving temples carved with exquisite sandstone sculptures celebrating human emotion, divine worship, and sensuality.', culturalImportance: 'UNESCO World Heritage Site and zenith of Nagara temple sculpture.', architecturalStyle: 'High Nagara Sandstone Architecture' },
      { name: 'Sanchi Great Stupa', location: 'Raisen District', type: 'Heritage Site', isUnesco: true, historicalDescription: 'Commissioned by Emperor Ashoka in the 3rd century BCE; hemisphere stone stupa with four intricately carved ceremonial Torana gateways depicting Jataka tales.', culturalImportance: 'Oldest stone structure in India and prime Buddhist pilgrimage site.', architecturalStyle: 'Early Buddhist Monolithic Stone Architecture' },
      { name: 'Gwalior Fort & Man Mandir Palace', location: 'Gwalior', type: 'Fort', isUnesco: false, historicalDescription: '8th-century hilltop fortress termed "the pearl among fortresses of Hind" by Babur; features turquoise-tiled palace walls and giant Jain tirthankara rock carvings.', culturalImportance: 'Impregnable seat of Tomar and Scindia rulers.', architecturalStyle: 'Medieval Rajput Palace and Fortress' }
    ],
    artHandicrafts: [
      { name: 'Gond Tribal Painting', type: 'Painting', description: 'Intricate tribal art painted with repetitive dots and fine dashes, depicting animals, trees, and spirits of nature using charcoal, cow dung, and colored plant saps.', culturalImportance: 'GI-tagged globally acclaimed tribal art form.' },
      { name: 'Bagh Block Print', type: 'Handloom', description: 'Centuries-old wooden block printing using natural vegetable dyes (red from alizarin, black from fermented iron rust) on cotton fabric washed in the Bagh River.', culturalImportance: 'GI-tagged heritage textile art.' }
    ]
  },
  {
    id: 'CG',
    name: 'Chhattisgarh',
    tagline: 'The Rice Bowl of India and Tribal Heartland',
    capital: 'Raipur',
    region: 'Central',
    isUnionTerritory: false,
    mapColor: '#65a30d',
    coordinates: { x: 385, y: 495 },
    about: {
      introduction: 'Chhattisgarh is an enchanted land of dense Sal forests, roaring Chitrakote waterfalls (the Niagara of India), ancient temple ruins at Sirpur, and ancient tribal metalcraft.',
      historicalBackground: 'Mentioned as Dakshina Kosala in the Ramayana (maternal home of Lord Rama); ruled by the Kalachuris, Somavamsis, and Bastar royal kingdom.',
      culturalIdentity: 'Reverence for forest spirits (Danteshwari Devi), bell-metal Dhokra casting, bamboo crafts, Raut Nacha folk dances, and Kosa silk weaving.',
      officialLanguage: 'Hindi',
      secondaryLanguages: 'Chhattisgarhi, Gondi, Halbi',
      importantTraditions: ['Bastar Dussehra 75-day festival', 'Madai tribal fairs', 'Hareli agrarian festival']
    },
    culture: {
      customs: ['Offering Mahua flowers and liquor to village deities', 'Tying green bamboo twigs to bullock carts during Hareli', 'Greeting with "Jai Johar"'],
      practices: ['Singing Pandavani folk ballads of Mahabharata', 'Village meetings at Ghotul community youth dormitories'],
      folkTraditions: ['Panthi dance of Satnami community', 'Raut Nacha dance of Yadavas', 'Karma and Gendi stilt dances'],
      localLifestyle: 'Sustained by forest produce (tendu leaves, sal seeds, mahua), paddy cultivation, and intimate tribal village kinship.',
      traditionalCelebrations: 'Bastar Dussehra is the world’s longest festival, lasting 75 days, dedicated to Goddess Danteshwari without burning effigies of Ravana.'
    },
    food: [
      { name: 'Chila with Tomato Chutney & Faraa', description: 'Savory rice and urad dal crepes served with spicy roasted tomato chutney, alongside steamed rice flour dumplings tossed in mustard seeds and curry leaves.', culturalImportance: 'Traditional breakfast staple across Chhattisgarhi homes.' },
      { name: 'Muthia & Dubki Kadi', description: 'Steamed chickpea and rice dumplings seasoned with garlic, chilies, and sesame seeds, paired with sour curd curry.', culturalImportance: 'Wholesome everyday village comfort meal.' },
      { name: 'Bafauri & Angakar Roti', description: 'Healthy oil-free steamed chana dal fritters seasoned with fresh ginger and coriander; Angakar roti is baked between flame-toasted teak leaves.', culturalImportance: 'Authentic tribal slow-food delicacy.' }
    ],
    dressing: {
      menClothing: { name: 'Dhoti & Saluka', description: 'Short cotton dhoti paired with sleeveless cotton waistcoat (Saluka) and Pagri turban.' },
      womenClothing: { name: 'Lugda & Polkha', description: 'Knee-length brightly dyed cotton Lugda draped without a petticoat, paired with snug-fitted blouse (Polkha).', sareeStyles: 'Kosa silk sarees with temple border motifs.' },
      regionalTextiles: [
        { name: 'Kosa Silk (Tussar)', description: 'Wild golden silk produced from Antheraea mylitta silkworms feeding on Saja and Sal trees in Champa and Bilaspur.' },
        { name: 'Bastar Cotton', description: 'Coarse handloom fabric woven with tribal pictorial borders.' }
      ],
      traditionalOrnaments: ['Suta heavy silver torque necklace', 'Patta thick armlets', 'Painjana silver anklets', 'Gojha head pins'],
      culturalSignificance: 'Silver ornaments are regarded as security, beauty, and tribal identification.'
    },
    festivals: [
      { name: 'Bastar Dussehra', timeOfYear: 'July - October (75 days)', description: 'Grandest tribal celebration honoring Goddess Danteshwari with the construction of a massive two-tier chariot pulled by 400 tribal men using thick jungle creepers.', culturalImportance: 'Longest festival in the world preserving 600-year-old royal Bastar traditions.' },
      { name: 'Hareli', timeOfYear: 'July - August', description: 'The first festival of the agricultural year where farmers worship their plows, cows, and farming tools, with youth walking on tall wooden stilts (Gendi).', culturalImportance: 'Celebration of nature’s greenery and agricultural blessing.' }
    ],
    danceMusic: {
      classicalDances: ['Tribal and Folk Classical Traditions'],
      folkDances: ['Pandavani musical theatre', 'Panthi', 'Raut Nacha', 'Karma dance', 'Gendi stilt dance'],
      instruments: ['Mandar big clay drum', 'Tambura', 'Kartal', 'Chitkul', 'Bansuri'],
      musicalTraditions: 'Pandavani storytelling popularized globally by legendary Padma Vibhushan Teejan Bai.',
      highlightDance: { name: 'Pandavani', description: 'Spellbinding solo narrative folk performance where the artist enacts episodes of the Mahabharata using an ektara or tambura as a mace, bow, and chariot.', category: 'Folk' }
    },
    places: [
      { name: 'Chitrakote Falls', location: 'Bastar District', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Horse-shoe shaped 300-meter wide waterfall on the Indravati River, famed as the "Niagara of India", dropping 30 meters into mist.', culturalImportance: 'Scenic crown jewel of Bastar’s natural heritage.', architecturalStyle: 'Natural River Gorge Waterfall' },
      { name: 'Sirpur Monuments & Laxman Temple', location: 'Mahasamund District', type: 'Temple', isUnesco: false, historicalDescription: '7th-century exquisite red-brick temple dedicated to Lord Vishnu, featuring intricate door jamb carvings; surrounded by ancient Buddhist viharas.', culturalImportance: 'One of India’s finest surviving brick temples.', architecturalStyle: 'Post-Gupta Brick Temple Architecture' },
      { name: 'Bhoramdeo Temple', location: 'Kawardha', type: 'Temple', isUnesco: false, historicalDescription: '11th-century stone temple built by the Nagwanshi kings in the Maikal mountain range, known as the "Khajuraho of Chhattisgarh" for erotic sculptures.', culturalImportance: 'Architectural marvel hidden in tribal forest valley.', architecturalStyle: 'Nagara Stone Carving Architecture' }
    ],
    artHandicrafts: [
      { name: 'Bastar Dhokra Bell Metal', type: 'Metalcraft', description: 'Ancient lost-wax casting technique (cire perdue) using beeswax, clay, and molten brass to create tribal figurines, deer, and deities.', culturalImportance: 'GI-tagged 4,000-year-old craft tracing directly to Mohenjo-Daro’s Dancing Girl.' },
      { name: 'Bastar Wrought Iron Craft (Loha Shilp)', type: 'Metalcraft', description: 'Recycled iron heated in charcoal forges and hand-hammered into stylized lamps, candle stands, and musicians.', culturalImportance: 'GI-tagged tribal metallurgy.' }
    ]
  }
];
