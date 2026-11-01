import { StateData } from '../../types/culture';

export const UNION_TERRITORIES: StateData[] = [
  {
    id: 'DL',
    name: 'Delhi',
    tagline: 'Heart of the Nation and Crossroads of Seven Cities',
    capital: 'New Delhi',
    region: 'Union Territory',
    isUnionTerritory: true,
    mapColor: '#ef4444',
    coordinates: { x: 270, y: 273 },
    about: {
      introduction: 'Delhi is the historic and political capital of India, a grand metropolis where eight hundred years of imperial history—from the Tomar Rajputs, the Delhi Sultanate, and Mughals to Lutyens’ neoclassical avenues—merge with vibrant modern democracy.',
      historicalBackground: 'Mythological Indraprastha of the Pandavas; site of seven historic cities including Lal Kot, Siri, Tughlaqabad, Jahanpanah, Ferozabad, Dinpanah, and Shahjahanabad.',
      culturalIdentity: 'Dilliwalah spirit, cosmopolitan crossroads of India’s 28 states, legendary street food in Chandni Chowk, Sufi dargahs of Nizamuddin, and monuments of world renown.',
      officialLanguage: 'Hindi',
      secondaryLanguages: 'Urdu, Punjabi, English',
      importantTraditions: ['Republic Day Parade on Kartavya Path', 'Phool Walon Ki Sair communal unity festival', 'Qawwali at Nizamuddin Dargah']
    },
    culture: {
      customs: ['Visiting Nizamuddin Dargah on Thursday evenings for live Qawwali', 'Morning walks at Lodhi Gardens amidst 15th-century tombs', 'Bargaining at vibrant Dilli Haat and Janpath bazaars'],
      practices: ['Hosting the grand ceremonial Beating Retreat ceremony', 'Celebrating multi-faith festivals in unison'],
      folkTraditions: ['Dastan-goi Urdu oral storytelling', 'Mushaira poetic symposia', 'Chhatrapati Shivaji Marg and Chandni Chowk heritage walks'],
      localLifestyle: 'Fast-paced political and commercial energy balanced with historic green parks, street cafes, and artistic exhibitions at Mandi House.',
      traditionalCelebrations: 'Phool Walon Ki Sair is a historic 3-day festival of flower sellers uniting Hindus and Muslims offering floral fans at the shrine of Qutbuddin Bakhtiyar Kaki and Yogmaya Temple.'
    },
    food: [
      { name: 'Dilli ki Chaat & Chole Bhature', description: 'Crisp fried flour bread (bhature) paired with spicy dark chickpea curry, alongside Chandni Chowk Dahi Bhalle and Aloo Tikki with sweet saunth chutney.', culturalImportance: 'Legendary street food crown of Old Delhi.' },
      { name: 'Old Delhi Nihari & Butter Chicken', description: 'Slow-simmered overnight bone-marrow mutton stew seasoned with 30 spices, accompanied by Moti Mahal’s original tandoori butter chicken.', culturalImportance: 'Birthplace of globally celebrated modern Indian curries.' },
      { name: 'Daulat ki Chaat & Kulfi Falooda', description: 'Ethereal foamy milk dessert whisked under cold winter dew with saffron, pistachios, and silver vark, alongside dense saffron rabdi kulfi.', culturalImportance: 'Delicate winter dessert made only between November and February.' }
    ],
    dressing: {
      menClothing: { name: 'Kurta Pyjama with Nehru Jacket', description: 'Tailored khadi or linen kurta worn with churidar trousers and a smart sleeveless bandhgala jacket.' },
      womenClothing: { name: 'Anarkali Suit / Designer Saree', description: 'Flowing floor-length Anarkali frock suit embroidered with zari and sequins, or handloom chanderi/silk sarees.', sareeStyles: 'Contemporary and traditional drape variations.' },
      regionalTextiles: [
        { name: 'Zari and Zardozi of Shahjahanabad', description: 'Ancient Mughal metallic embroidery using genuine silver and gilded copper wires on silk and velvet.' },
        { name: 'Khadi & Handloom Craft', description: 'National khadi handlooms patronized at the heart of the national government.' }
      ],
      traditionalOrnaments: ['Polki diamond chokers', 'Chandbali earrings', 'Kundan rings'],
      culturalSignificance: 'Delhi’s dressing reflects a refined blend of royal Mughal court heritage and contemporary pan-Indian cosmopolitan elegance.'
    },
    festivals: [
      { name: 'Republic Day Celebrations', timeOfYear: 'January 26', description: 'Magnificent national parade down Kartavya Path showcasing India’s military might, cultural tableaux from each state, and school children folk dances before the President.', culturalImportance: 'The supreme civic festival of sovereign India.' },
      { name: 'Phool Walon Ki Sair', timeOfYear: 'October', description: 'Historic 19th-century Mughal communal harmony festival where floral pankhas (fans) are offered at both Hindu and Muslim sacred shrines in Mehrauli.', culturalImportance: 'Symbol of India’s syncretic Ganga-Jamuni unity.' }
    ],
    danceMusic: {
      classicalDances: ['Kathak (Delhi Gharana)'],
      folkDances: ['Cosmopolitan presentation of all 28 state folk dances'],
      instruments: ['Tabla', 'Sitar', 'Harmonium', 'Tanpura'],
      musicalTraditions: 'Epicenter of Hindustani classical concerts, Sahitya Kala Parishad events, and Sufi devotional Qawwali.',
      highlightDance: { name: 'Kathak', description: 'Classical Kathak flourished in the Mughal imperial court of Shahjahanabad with refined pirouettes, delicate bhava, and dazzling footwork.', category: 'Classical' }
    },
    places: [
      { name: 'Qutb Minar & Iron Pillar', location: 'Mehrauli', type: 'Monument', isUnesco: true, historicalDescription: '72.5-meter fluted red sandstone minaret begun by Qutb-ud-din Aibak in 1199; courtyard houses the 4th-century Gupta rust-resistant iron pillar.', culturalImportance: 'UNESCO World Heritage Site and triumph of Indo-Islamic stone masonry.', architecturalStyle: 'Indo-Islamic Sandstone Minaret Architecture' },
      { name: 'Red Fort (Lal Qila)', location: 'Old Delhi', type: 'Fort', isUnesco: true, historicalDescription: '17th-century octagonal fortress of red sandstone built by Emperor Shah Jahan; contains Diwan-i-Aam, Diwan-i-Khas, and Lahori Gate where the Prime Minister unfurls the National Flag on Independence Day.', culturalImportance: 'Supreme symbol of Indian sovereignty.', architecturalStyle: 'Mughal Imperial Palace-Fortress Architecture' },
      { name: 'Humayun’s Tomb', location: 'Nizamuddin East', type: 'Monument', isUnesco: true, historicalDescription: '1570 CE grand garden tomb of Emperor Humayun designed by Persian architect Mirak Mirza Ghiyas; the direct architectural prototype that inspired the Taj Mahal.', culturalImportance: 'UNESCO World Heritage Site and the first garden tomb in the Indian subcontinent.', architecturalStyle: 'Mughal Charbagh Garden Tomb Architecture' }
    ],
    artHandicrafts: [
      { name: 'Delhi Zardozi Embroidery', type: 'Craft', description: 'Heavy three-dimensional gold and silver wire needlecraft executed on rich velvet and brocade fabrics.', culturalImportance: 'Mughal court craft preserved by Chandni Chowk artisans.' },
      { name: 'Meenakari Enamel & Jewelry', type: 'Metalcraft', description: 'Fine mineral enameling on precious metals practiced in the historic lanes of Dariba Kalan.', culturalImportance: 'Heritage jewelry art of Old Delhi.' }
    ]
  },
  {
    id: 'JK',
    name: 'Jammu and Kashmir',
    tagline: 'Paradise on Earth – Land of Chinar, Shikaras and Saffron',
    capital: 'Srinagar (Summer), Jammu (Winter)',
    region: 'Union Territory',
    isUnionTerritory: true,
    mapColor: '#38bdf8',
    coordinates: { x: 215, y: 130 },
    about: {
      introduction: 'Jammu and Kashmir is immortalized as "Paradise on Earth"—a wonderland of snow-capped Pir Panjal peaks, tranquil Dal Lake with wooden Shikaras and houseboats, sacred Vaishno Devi, purple saffron fields of Pampore, and royal Chinar trees.',
      historicalBackground: 'Ancient realm recorded by Kalhana in Rajatarangini; ruled by Lalitaditya Muktapida who built the Sun Temple of Martand, Zain-ul-Abidin ("Budshah"), and the Dogra dynasty of Jammu.',
      culturalIdentity: 'Kashmiriyat (the syncretic ethos of communal harmony), Sufi mysticism (Lalleshwari and Nund Rishi), Pashmina shawls, and rich copper Samovar hospitality.',
      officialLanguage: 'Urdu, Dogri, Kashmiri',
      secondaryLanguages: 'Hindi, English, Pahari',
      importantTraditions: ['Shikara ride on Dal Lake', 'Kashmiri Wazwan 36-course royal banquet', 'Vaishno Devi and Amarnath cave pilgrimages']
    },
    culture: {
      customs: ['Serving steaming pink Noon Chai (salted tea) and Kehwa with saffron and crushed almonds', 'Carrying the Kangri (earthen brazier encased in woven willow wicker) under the Pheran coat for winter warmth', 'Welcoming guests with dry fruits and walnuts'],
      practices: ['Singing Sufiyana Kalam mystical classical poetry', 'Circumambulating the Dal Lake floating vegetable markets at sunrise'],
      folkTraditions: ['Rouff rhythmic women folk dance during Eid and spring', 'Bhand Pather satirical folk theatre', 'Kud dance of Jammu hills'],
      localLifestyle: 'Intimate balance between alpine valley farming, saffron harvest, walnut harvesting, walnut woodcarving, and winter snow contemplation.',
      traditionalCelebrations: 'Herath (Maha Shivratri) celebrated by Kashmiri Pandits for three days with soaked walnuts (Watak) distributed as holy blessings.'
    },
    food: [
      { name: 'Kashmiri Wazwan (Rogan Josh & Gushtaba)', description: 'Grand multi-course feast prepared by master chefs (Wazas): fork-tender lamb in Kashmiri red chili and maval flower gravy (Rogan Josh), followed by velvet mutton meatballs poached in fragrant yogurt-cardamom broth (Gushtaba).', culturalImportance: 'Supreme royal banquet heritage of Kashmir.' },
      { name: 'Kashmiri Kehwa & Girda Roti', description: 'Aromatic green tea brewed with whole saffron strands, cinnamon, green cardamom, and crushed almonds, served with fresh tandoor-baked bread (Girda or Tsot).', culturalImportance: 'Everyday warmth and hospitality elixir.' },
      { name: 'Dum Aloo & Nadru Yakhni', description: 'Baby potatoes slow-simmered in spiced yogurt and fennel-ginger gravy, alongside crisp lotus stems (Nadru) cooked in mild yogurt sauce.', culturalImportance: 'Vegetarian culinary triumph of Kashmiri cuisine.' }
    ],
    dressing: {
      menClothing: { name: 'Pheran & Karakul Cap', description: 'Long loose woolen tunic (Pheran) reaching below the knees with wide sleeves, worn with a tailored pyjama and a velvet or Persian astrakhan fur Karakul cap.' },
      womenClothing: { name: 'Embroidered Pheran & Taranga', description: 'Brightly colored Kashmiri woolen Pheran intricately hand-embroidered with Tilla (gold metallic thread) or Aari needlework around the neck and cuffs, worn with a head veil (Taranga/Kasaba).', sareeStyles: 'Traditional Pheran ensemble is the cultural hallmark.' },
      regionalTextiles: [
        { name: 'Pashmina & Kani Shawl', description: 'World-famous ultra-fine cashmere spun from the down coat of Changthangi goats; Kani shawls are woven with tiny wooden bobbins (kanis) like tapestry.' },
        { name: 'Kashmiri Silk Carpets', description: 'Pure silk-on-silk hand-knotted rugs with high knot densities of 600–900 knots per square inch.' }
      ],
      traditionalOrnaments: ['Dejhoor hexagon gold earrings with long ear-chains worn by Kashmiri married women', 'Halqaband choker'],
      culturalSignificance: 'The Dejhoor is the sacred ornament of marital union among Kashmiri women.'
    },
    festivals: [
      { name: 'Tulip Festival of Srinagar', timeOfYear: 'April', description: 'Celebrated at the Indira Gandhi Memorial Tulip Garden (Asia’s largest tulip garden) at the foothills of Zabarwan range, with 1.5 million blooming tulips in 60+ cultivars.', culturalImportance: 'Heralds the arrival of spring in the valley.' },
      { name: 'Amarnath and Vaishno Devi Pilgrimages', timeOfYear: 'Summer / Year-round', description: 'Historic high-altitude treks where millions seek blessings at the sacred holy ice stalagmite Shiva Lingam in Amarnath Cave at 3,888m, and the Trikuta Mountain shrine of Mata Vaishno Devi.', culturalImportance: 'Eternal spiritual destinations of northern India.' }
    ],
    danceMusic: {
      classicalDances: ['Sufiyana Kalam (Classical Music-Dance)'],
      folkDances: ['Rouff', 'Bhand Pather', 'Kud dance of Jammu', 'Hafiza dance'],
      instruments: ['Santoor (100-stringed hammer dulcimer)', 'Saz-e-Kashmir', 'Tumbaknari clay drum', 'Dukra'],
      musicalTraditions: 'Sufiyana Kalam classical singing using Santoor (mastered by Pandit Shivkumar Sharma) and mystical poetry of Lal Ded.',
      highlightDance: { name: 'Rouff', description: 'Delicate, lyrical folk dance performed by rows of women facing each other in colorful Pherans, linking arms around shoulders and gliding back and forth to melodic spring verses.', category: 'Folk' }
    },
    places: [
      { name: 'Dal Lake & Mughal Gardens', location: 'Srinagar', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Iconic 18-square-kilometer lake dotted with carved cedar houseboats and floating vegetable markets; surrounded by Mughal terraced water gardens (Shalimar Bagh, Nishat Bagh) built by Jahangir for Nur Jahan.', culturalImportance: 'The quintessential landscape emblem of Kashmir.', architecturalStyle: 'Classical Persian Mughal Terraced Water Architecture' },
      { name: 'Mata Vaishno Devi Shrine', location: 'Katra, Reasi District', type: 'Temple', isUnesco: false, historicalDescription: 'Ancient cave shrine situated at 5,200 feet in the holy Trikuta hills, where Goddess Shakti is worshipped in the form of three natural rock pinnacles (Pindies).', culturalImportance: 'One of India’s most revered pilgrimage destinations.', architecturalStyle: 'Sacred Himalayan Mountain Cave Shrine' },
      { name: 'Martand Sun Temple Ruins', location: 'Anantnag District', type: 'Temple', isUnesco: false, historicalDescription: 'Colossal 8th-century stone temple built by King Lalitaditya Muktapida of the Karkota dynasty, blending Gandharan, Roman, and Gupta architectural elements atop a plateau overlooking the Kashmir Valley.', culturalImportance: 'Monumental pinnacle of ancient Kashmiri stone architecture.', architecturalStyle: 'Kashmiri Classical Stone Temple with Roman Cloister' }
    ],
    artHandicrafts: [
      { name: 'Kashmiri Walnut Wood Carving', type: 'Woodwork', description: 'Intricate deep relief and undercut carvings of chinar leaves, dragons, and lotuses executed on seasoned Juglans regia walnut wood without nails.', culturalImportance: 'GI-tagged royal Kashmiri furniture craft.' },
      { name: 'Papier-Mâché Art', type: 'Craft', description: 'Waste paper mashed and molded into boxes, eggs, and vases, coated with gypsum, and hand-painted in miniature detail with liquid gold and lacquer.', culturalImportance: 'GI-tagged Persian craft introduced by Mir Sayyid Ali Hamadani in the 14th century.' }
    ]
  },
  {
    id: 'LA',
    name: 'Ladakh',
    tagline: 'The Land of High Passes, Ancient Monasteries and Cold Desert',
    capital: 'Leh',
    region: 'Union Territory',
    isUnionTerritory: true,
    mapColor: '#0284c7',
    coordinates: { x: 305, y: 115 },
    about: {
      introduction: 'Ladakh is the trans-Himalayan "Roof of the World"—a breathtaking high-altitude cold desert of stark moonscapes, turquoise glacial lakes (Pangong Tso, Tso Moriri), whitewashed cliff-hanging gompas, and spiritual resilience.',
      historicalBackground: 'Independent Buddhist kingdom for over 900 years ruled by the Namgyal dynasty since the 10th century; key crossroads of the ancient Silk Route between India, Tibet, and Central Asia.',
      culturalIdentity: 'Tibetan Vajrayana Buddhism and Balti culture, peaceful coexistence, spinning prayer wheels, yak caravans, and solar ecological wisdom.',
      officialLanguage: 'Ladakhi (Bhoti)',
      secondaryLanguages: 'Hindi, English, Balti',
      importantTraditions: ['Hemis Monastery Tsechu festival', 'Ladakh Polo matches in Leh', 'Losar Buddhist New Year']
    },
    culture: {
      customs: ['Greeting everyone with folded hands and a joyful "Julley!"', 'Offering warm salty Butter Tea (Gur Gur Chai) with roasted barley flour (Tsampa)', 'Walking clockwise around stupas and mani stone walls engraved with "Om Mani Padme Hum"'],
      practices: ['Monastic morning prayer assemblies with conch shells and deep throat chanting', 'Spinning hand prayer wheels during daily walks'],
      folkTraditions: ['Cham monastic sacred masked dances', 'Jabro folk dance of Changpa nomads', 'Shondol royal dance of women'],
      localLifestyle: 'Adapted to extreme high-altitude sub-zero winters through thick mud-brick insulation, dry composting toilets, solar heating, and community warmth.',
      traditionalCelebrations: 'Hemis Festival commemorates the birth anniversary of Guru Padmasambhava with two days of vivid Cham masked dances in the monastery courtyard.'
    },
    food: [
      { name: 'Ladakhi Thukpa & Skyu', description: 'Traditional thumb-pressed wheat flour pasta shells (Skyu) slow-cooked in a hearty vegetable and dried meat stew with root vegetables, alongside hot hand-pulled noodle soup (Thukpa).', culturalImportance: 'The ultimate winter comfort food keeping families warm in sub-zero weather.' },
      { name: 'Butter Tea (Gur Gur Chai) & Khambir', description: 'Salted tea churned in a wooden cylinder with fresh yak butter and soda, paired with thick whole-wheat fermented Ladakhi flatbread (Khambir).', culturalImportance: 'Essential high-altitude hydration and energy fuel.' },
      { name: 'Chhurpi (Yak Cheese) & Tingmo', description: 'Chewy dried sun-cured yak milk cheese, alongside steamed flower-shaped leavened fluffy buns (Tingmo) served with spicy chili dip.', culturalImportance: 'Everyday traditional staple of nomads and monks.' }
    ],
    dressing: {
      menClothing: { name: 'Goncha & Skerag', description: 'Voluminous ankle-length woolen robe (Goncha) fastened at the right neck, tied tightly at the waist with a vibrant sash (Skerag), worn with a high felt hat.' },
      womenClothing: { name: 'Kuntop, Bok & Perak', description: 'Rich velvet or wool Goncha worn with an embroidered sheepskin cape (Bok) draped over the shoulders, crowned with the magnificent turquoise Perak headpiece.', sareeStyles: 'Traditional Himalayan robes.' },
      regionalTextiles: [
        { name: 'Changthangi Pashmina', description: 'Finest and warmest cashmere wool harvested by Changpa nomads from Capra hircus goats grazing at 4,500m on the Changthang plateau.' },
        { name: 'Nambu Handloom Wool', description: 'Heavy, dense homespun sheep wool fabric woven on traditional pit looms.' }
      ],
      traditionalOrnaments: ['Perak cobra-hood headdress studded with hundreds of pure turquoise, coral, and lapis lazuli stones', 'Silver reliquary charm boxes (Gau)'],
      culturalSignificance: 'The Perak headdress is an heirloom passed from mother to eldest daughter representing wealth, lineage, and spiritual protection.'
    },
    festivals: [
      { name: 'Hemis Festival', timeOfYear: 'June - July', description: 'Celebrated in the courtyard of Hemis Gompa, where lamas dressed in silk brocades and elaborate masks enact the cosmic victory of wisdom over demonic forces to the sound of cymbals and 10-foot horns.', culturalImportance: 'Largest and most famous monastic festival in Ladakh.' },
      { name: 'Ladakh Festival', timeOfYear: 'September', description: 'Grand cultural carnival in Leh featuring traditional street processions, masked dances, archery tournaments, and high-energy horse polo matches.', culturalImportance: 'Showcase of the cultural diversity of Leh and Kargil.' }
    ],
    danceMusic: {
      classicalDances: ['Vajrayana Cham Sacred Monastic Dance'],
      folkDances: ['Shondol (Royal Dance of Ladakh)', 'Jabro nomad dance', 'Spao warrior dance', 'Khatok Chenmo'],
      instruments: ['Dungchen giant horn', 'Gyaling shawm', 'Damaru drum', 'Surna double-reed pipe', 'Daman twin drums'],
      musicalTraditions: 'Deep harmonic Tibetan Buddhist chant and nomadic Changpa songs echoing across high passes.',
      highlightDance: { name: 'Shondol Dance', description: 'Known as the "Royal Dance of Ladakh", historically performed for the king by graceful ladies dressed in magnificent silk Gonchas and turquoise Peraks; holds the Guinness World Record for the largest Ladakhi dance.', category: 'Folk' }
    },
    places: [
      { name: 'Thiksey & Diskit Monasteries', location: 'Leh and Nubra Valley', type: 'Temple', isUnesco: false, historicalDescription: '15th-century Gelug monastery perched like the Potala Palace of Lhasa on a hill slope; houses a magnificent two-story 15-meter statue of Maitreya (Future Buddha).', culturalImportance: 'Grandest architectural monastery complex in Central Ladakh.', architecturalStyle: 'Tibetan Fortress Gompa Architecture' },
      { name: 'Pangong Tso & Tso Moriri Lakes', location: 'Changthang Plateau (4,350m)', type: 'Natural Wonder', isUnesco: false, historicalDescription: '134-kilometer endorheic high-altitude saline lake extending from India into Tibet; changes colors from azure to turquoise, violet, and deep blue throughout the day.', culturalImportance: 'World-renowned high-altitude natural wonder.', architecturalStyle: 'High-Altitude Tectonic Endorheic Basin' },
      { name: 'Leh Palace & Shanti Stupa', location: 'Leh', type: 'Palace', isUnesco: false, historicalDescription: 'Nine-story 17th-century palace built by King Sengge Namgyal overlooking the town of Leh; nearby white-domed Shanti Stupa built by Japanese and Ladakhi Buddhists commemorates 2,500 years of Buddhism.', culturalImportance: 'Historic royal seat of the Ladakhi Kingdom.', architecturalStyle: 'Tibetan Mud-Stone Fortress Architecture' }
    ],
    artHandicrafts: [
      { name: 'Ladakhi Pashmina Spinning & Weaving', type: 'Handloom', description: 'Hand-spinning of raw Changthangi cashmere using traditional wooden takli spindles, followed by delicate shawl weaving.', culturalImportance: 'GI-tagged world-renowned luxury fiber.' },
      { name: 'Tibetan Metalwork & Prayer Wheels', type: 'Metalcraft', description: 'Copper, brass, and silver prayer wheels, butter lamps, and ritual bells embossed with the eight auspicious Ashtamangala symbols.', culturalImportance: 'Sacred monastic metallurgical art.' }
    ]
  },
  {
    id: 'CH',
    name: 'Chandigarh',
    tagline: 'The City Beautiful – Modernist Architecture and Rock Garden',
    capital: 'Chandigarh',
    region: 'Union Territory',
    isUnionTerritory: true,
    mapColor: '#dc2626',
    coordinates: { x: 237, y: 209 },
    about: {
      introduction: 'Chandigarh is India’s first planned modern city, envisioned by Jawaharlal Nehru as a symbol of free India’s faith in the future and designed by master Swiss-French architect Le Corbusier.',
      historicalBackground: 'Conceived after the 1947 partition to serve as the capital for Punjab (and later also Haryana); designed based on the human body with Sector 17 as the heart and Capitol Complex as the head.',
      culturalIdentity: 'Synthesis of modernist architectural heritage, urban greenery, Punjabi warmth, Haryanvi pride, and the visionary recycled art of Nek Chand’s Rock Garden.',
      officialLanguage: 'English, Punjabi, Hindi',
      importantTraditions: ['Chandigarh Rose Festival at Zakir Hussain Rose Garden', 'Boating on Sukhna Lake at dawn', 'Heritage architectural conservation']
    },
    culture: {
      customs: ['Morning fitness walks around the tranquil perimeter of Sukhna Lake', 'Gathering in open Sector 17 pedestrian plazas without vehicular traffic', 'Appreciating sustainable recycled urban art'],
      practices: ['Preserving Le Corbusier open hand philosophy ("Open to give, open to receive")', 'Cycling along dedicated green corridors across all sectors'],
      folkTraditions: ['Cosmopolitan hub celebrating both Punjabi Giddha and Haryanvi Dhamal', 'Outdoor music concerts at Tagore Theatre'],
      localLifestyle: 'High quality of life, abundant tree-lined avenues, clean civic pride, and vibrant youth culture.',
      traditionalCelebrations: 'The Rose Festival held in February showcases 50,000 rose bushes in 1,600 varieties alongside cultural music and folk dancing.'
    },
    food: [
      { name: 'Amritsari Kulcha with Chana & Lassi', description: 'Crisp layered tandoori bread filled with spiced potato and paneer mash, accompanied by slow-cooked chickpeas and a tall frothy glass of sweet curd lassi.', culturalImportance: 'Beloved city breakfast ritual.' },
      { name: 'Butter Chicken & Tandoori Platter', description: 'Succulent chicken marinated in yogurt and roasted in clay tandoors, paired with velvety tomato-fenugreek gravy and garlic naan.', culturalImportance: 'Quintessential North Indian culinary indulgence.' },
      { name: 'Sukhna Lake Street Snacks', description: 'Roasted spiced corn on the cob (bhutta) rubbed with lemon and black salt, golgappas, and kulfi falooda enjoyed by the lakeside.', culturalImportance: 'City evening leisure tradition.' }
    ],
    dressing: {
      menClothing: { name: 'Contemporary Kurta-Pyjama & Western Wear', description: 'Tailored cotton kurta with linen trousers or modern smart-casual shirts and blazers.' },
      womenClothing: { name: 'Designer Salwar Kameez & Phulkari Dupatta', description: 'Graceful Patiala salwar suit paired with a hand-embroidered bright Phulkari dupatta.', sareeStyles: 'Contemporary modern handloom sarees.' },
      regionalTextiles: [
        { name: 'Phulkari Embroidery', description: 'Traditional geometric silk-floss needlecraft from the surrounding Punjab plains.' },
        { name: 'Handcrafted Juttis', description: 'Leather slip-on shoes embroidered with metallic threads.' }
      ],
      traditionalOrnaments: ['Sleek contemporary gold and diamond jewelry', 'Sikh Kada bangles'],
      culturalSignificance: 'Chandigarh’s fashion blends chic modern urban minimalism with traditional Punjabi exuberance.'
    },
    festivals: [
      { name: 'Chandigarh Rose Festival', timeOfYear: 'February', description: 'Three-day mega floral extravaganza at Zakir Hussain Rose Garden featuring thousands of blooming rose varieties, flower competitions, classical dance performances, and helicopter joyrides.', culturalImportance: 'Premier city tourism festival celebrating nature.' },
      { name: 'Baisakhi & Lohri', timeOfYear: 'January and April', description: 'Celebrated enthusiastically across all sectors with traditional bonfires, Bhangra troupes, dhol drummers, and community feastings.', culturalImportance: 'Celebrates regional agrarian roots.' }
    ],
    danceMusic: {
      classicalDances: ['Kathak', 'Bharatanatyam (vibrant academies)'],
      folkDances: ['Bhangra', 'Giddha', 'Haryanvi folk dance'],
      instruments: ['Dhol', 'Tabla', 'Harmonium', 'Acoustic instruments'],
      musicalTraditions: 'Active theatrical and music culture hosted at Tagore Theatre and Punjab Kala Bhawan.',
      highlightDance: { name: 'Bhangra', description: 'Vigorous, joyous harvest dance with acrobatic leaps and synchronized clapping, performed at city cultural venues.', category: 'Folk' }
    },
    places: [
      { name: 'Capitol Complex & The Open Hand Monument', location: 'Sector 1', type: 'Heritage Site', isUnesco: true, historicalDescription: 'Masterpiece of 20th-century modernist architecture designed by Le Corbusier; includes the Legislative Assembly, High Court, Secretariat, and the 26-meter giant rotating Open Hand Monument symbolizing peace.', culturalImportance: 'UNESCO World Heritage Site of Modern Architecture.', architecturalStyle: 'High Modernist Brutalist Reinforced Concrete Architecture' },
      { name: 'Nek Chand’s Rock Garden', location: 'Sector 1', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Sprawling 40-acre visionary sculpture park secretly constructed over 18 years by road inspector Nek Chand entirely from urban discarded industrial waste, broken ceramic bangles, porcelain sinks, and tiles.', culturalImportance: 'World-renowned triumph of outsider art and sustainable recycling.', architecturalStyle: 'Visionary Recycled Mosaic Sculpture Art' },
      { name: 'Sukhna Lake', location: 'Sector 1', type: 'Natural Wonder', isUnesco: false, historicalDescription: '3-square-kilometer serene artificial lake created in 1958 by damming the seasonal Sukhna Choe stream at the foothills of the Shivalik range; designated protected wetland.', culturalImportance: 'The tranquil recreational soul of Chandigarh.', architecturalStyle: 'Engineered Scenic Urban Reservoir' }
    ],
    artHandicrafts: [
      { name: 'Recycled Waste Mosaic Art', type: 'Folk Craft', description: 'Mosaic sculpting technique pioneering the artistic transformation of glass, pottery shards, and industrial slag into human and animal figurines.', culturalImportance: 'Legacy of Nek Chand’s artistic philosophy.' },
      { name: 'Le Corbusier Modernist Furniture', type: 'Woodwork', description: 'Mid-century teak and woven cane chairs (Chandigarh Chair) designed by Pierre Jeanneret, now auctioned as global design classics.', culturalImportance: 'Icon of mid-century architectural design.' }
    ]
  },
  {
    id: 'PY',
    name: 'Puducherry',
    tagline: 'The French Riviera of the East and Sri Aurobindo’s Sanctuary',
    capital: 'Puducherry',
    region: 'Union Territory',
    isUnionTerritory: true,
    mapColor: '#dc2626',
    coordinates: { x: 323, y: 793 },
    about: {
      introduction: 'Puducherry (formerly Pondicherry) is a seaside sanctuary where vibrant French colonial architecture with yellow pastel villas and bougainvillea streets meets ancient Tamil temple culture and Sri Aurobindo’s spiritual philosophy at Auroville.',
      historicalBackground: 'Ancient Roman trade port at Arikamedu; French trading outpost established in 1674 by François Martin; governed by France for nearly three centuries until transferred to India in 1954.',
      culturalIdentity: 'Synthesis of French elegance and Tamil spirituality, beachfront strolls along Promenade Beach, Franco-Tamil cuisine, and experimental universal township living at Auroville.',
      officialLanguage: 'Tamil, French, English',
      secondaryLanguages: 'Malayalam, Telugu',
      importantTraditions: ['Sri Aurobindo Ashram darshan days', 'Bastille Day celebrations', 'Promenade seaside walks']
    },
    culture: {
      customs: ['Greeting in French or Tamil with warmth and peace', 'Meditating in silence under the golden dome of the Matrimandir in Auroville', 'Cycling along the colonial grid streets of the White Town (French Quarter)'],
      practices: ['Integral Yoga practiced by followers of Sri Aurobindo and The Mother', 'Handmade paper production'],
      folkTraditions: ['Tamil folk dances (Kolattam, Therukoothu) in the Black Town', 'French pétanque boules games in the parks'],
      localLifestyle: 'Laid-back coastal pace, artisanal bakeries serving croissants and baguettes, organic farming, and seaside reflection.',
      traditionalCelebrations: 'Bastille Day (July 14) celebrated with French and Indian flags, parades by retired French army soldiers, and cultural fireworks along the Goubert Avenue.'
    },
    food: [
      { name: 'Franco-Tamil Creole Curry (Kari Kouled)', description: 'Unique fusion dish blending French culinary technique with Tamil spices—fish or meatballs poached with coconut milk, aniseed, and mild spices.', culturalImportance: 'Signature heritage gastronomy of French Pondicherry.' },
      { name: 'Baguettes, Croissants & Filter Coffee', description: 'Freshly baked artisanal French sourdough bread and buttery croissants paired with steaming South Indian chicory filter coffee.', culturalImportance: 'Daily breakfast ritual across French Town cafes.' },
      { name: 'Prawn Balchao & Crepes', description: 'Tangy tamarind and vinegar spiced coastal prawns served alongside sweet dessert crepes topped with local honey and banana.', culturalImportance: 'Cosmopolitan seaside dining staple.' }
    ],
    dressing: {
      menClothing: { name: 'Linen Shirts & Cotton Trousers / Veshti', description: 'Breathable pastel linen shirts and relaxed trousers, alongside traditional white Tamil cotton veshti.' },
      womenClothing: { name: 'Kanjeevaram & Handloom Cotton Saree', description: 'Handwoven soft cotton or silk sarees worn with flowers in the hair, or relaxed bohemian linen tunics.', sareeStyles: 'Traditional Tamil temple drape.' },
      regionalTextiles: [
        { name: 'Auroville Organic Handlooms', description: 'Eco-dyed organic khadi and cotton textiles produced by sustainable social enterprises.' },
        { name: 'Puducherry Cotton Prints', description: 'Block-printed cotton fabrics featuring maritime and floral patterns.' }
      ],
      traditionalOrnaments: ['Silver filigree jewelry', 'Ceramic and seed bead necklaces', 'Gold temple studs'],
      culturalSignificance: 'Puducherry attire combines relaxed European seaside chic with conservative Tamil spiritual elegance.'
    },
    festivals: [
      { name: 'Bastille Day', timeOfYear: 'July 14', description: 'Celebration of the French National Day with military veterans marching down Goubert Avenue, illuminated French buildings, and cultural concerts.', culturalImportance: 'Honors the unique Indo-French bilateral history.' },
      { name: 'Auroville Birthday & Yoga Festival', timeOfYear: 'February', description: 'Commemorates the founding of Auroville in 1968 with people from over 50 nations gathering around the amphitheater with soil from their homelands.', culturalImportance: 'Global celebration of human unity and consciousness.' }
    ],
    danceMusic: {
      classicalDances: ['Bharatanatyam'],
      folkDances: ['Kolattam', 'Karagattam', 'Therukoothu'],
      instruments: ['Nadaswaram', 'Mridangam', 'Acoustic Guitar', 'Cello'],
      musicalTraditions: 'Fusion of Carnatic devotional hymns, French chanson music, and contemporary world meditative ambient music.',
      highlightDance: { name: 'Bharatanatyam', description: 'Revered temple classical dance taught at numerous cultural schools and performed in heritage church and temple courtyards.', category: 'Classical' }
    },
    places: [
      { name: 'Auroville & Matrimandir', location: 'Auroville', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Experimental universal township founded by Mirra Alfassa (The Mother) dedicated to human unity; at its center stands the Matrimandir, a colossal golden sphere surrounded by 12 petal meditation rooms.', culturalImportance: 'Global sanctuary of peace recognized by UNESCO and the Government of India.', architecturalStyle: 'Visionary Geodesic Golden Sphere Architecture' },
      { name: 'Sri Aurobindo Ashram', location: 'White Town', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Founded in 1926 by philosopher Sri Aurobindo; contains the marble Samadhi where Sri Aurobindo and The Mother rest, covered daily with intricate fresh floral mandalas.', culturalImportance: 'World-renowned spiritual center for seekers of integral yoga.', architecturalStyle: 'French Colonial Neoclassical Villa Compound' },
      { name: 'Promenade Beach & French Quarter', location: 'Goubert Avenue', type: 'Heritage Site', isUnesco: false, historicalDescription: '1.5-kilometer seaside boulevard closed to vehicles in the evening; features the 4-meter statue of Mahatma Gandhi surrounded by eight monolithic French carved pillars.', culturalImportance: 'Iconic beachfront heritage promenade.', architecturalStyle: 'French Colonial Waterfront Boulevard' }
    ],
    artHandicrafts: [
      { name: 'Puducherry Handmade Paper', type: 'Craft', description: '100% rag-cotton acid-free paper handmade at Sri Aurobindo Ashram paper factory using recycled cotton fibers and silk shreds.', culturalImportance: 'World-renowned eco-friendly paper export.' },
      { name: 'Terracotta Pottery of Villianur', type: 'Pottery', description: 'GI-tagged fine-clay terracotta figurines, tall ornamental lamps, and temple sculptures handcrafted using natural green clay from local riverbeds.', culturalImportance: 'Ancestral craft of the Kulalar community.' }
    ]
  },
  {
    id: 'AN',
    name: 'Andaman and Nicobar Islands',
    tagline: 'Emerald Islands, Cellular Jail and Coral Reefs',
    capital: 'Port Blair',
    region: 'Union Territory',
    isUnionTerritory: true,
    mapColor: '#0369a1',
    coordinates: { x: 698, y: 770 },
    about: {
      introduction: 'Andaman and Nicobar Islands is an archipelago of 572 emerald islands in the Bay of Bengal, blessed with untouched tropical rainforests, coral reefs, and the historic Cellular Jail ("Kala Pani") where Indian freedom fighters suffered for national liberty.',
      historicalBackground: 'Maritime naval base for Rajendra Chola I in the 11th century; transformed by the British into a penal settlement in 1858; temporarily captured by the Japanese during WWII and where Netaji Subhash Chandra Bose first hoisted the Indian Tricolour in 1943.',
      culturalIdentity: 'National pilgrimage to freedom fighters, ancient indigenous tribes (Great Andamanese, Sentinelese, Jarawa, Onge, Nicobarese, Shompen), and mini-India melting pot.',
      officialLanguage: 'Hindi, English',
      secondaryLanguages: 'Bengali, Tamil, Telugu, Malayalam, Nicobarese',
      importantTraditions: ['Island Tourism Festival', 'Pilgrimage to Cellular Jail National Memorial', 'Nicobarese ossuary feast']
    },
    culture: {
      customs: ['Honoring freedom fighters with solemn silence at the eternal flame of Swatantrya Jyot', 'Protecting indigenous tribal reserves and uncontacted tribes from outside exploitation', 'Living in harmony with maritime tides and coral reefs'],
      practices: ['Outrigger canoe racing among Nicobarese tribesmen', 'Scuba diving and marine conservation along coral shoals'],
      folkTraditions: ['Nicobarese tribal circle dance', 'Great Andamanese songs of ocean mythology', 'Pan-Indian cultural synthesis'],
      localLifestyle: 'Sustained by coconut plantations, sustainable seafood fishing, timber craft, and island tourism.',
      traditionalCelebrations: 'Island Tourism Festival celebrated in January at Port Blair showcasing classical, folk, and tribal art performances from across India.'
    },
    food: [
      { name: 'Andaman Seafood Platter (Lobster & Crab)', description: 'Freshly caught sea fish, tiger prawns, and mud crabs cooked with aromatic coconut milk, black pepper, and island curry leaves.', culturalImportance: 'Premier coastal bounty of the Bay of Bengal.' },
      { name: 'Fish Amritsari & Coastal Curries', description: 'Spiced crispy fish fritters alongside traditional Bengali and Tamil fish curries introduced by settled communities.', culturalImportance: 'Reflects the multi-state settler culture of the islands.' },
      { name: 'Coconut Prawn Curry', description: 'Succulent prawns simmered in fresh coconut milk, mustard seeds, green chilies, and lemongrass.', culturalImportance: 'Signature tropical island curry.' }
    ],
    dressing: {
      menClothing: { name: 'Casual Cotton Beachwear / Kurta', description: 'Breathable tropical shirts, cotton shorts, or traditional Indian dhotis worn during ceremonies.' },
      womenClothing: { name: 'Cotton Handloom Saree / Salwar', description: 'Lightweight tropical handloom sarees in breezy cottons, or contemporary island attire.', sareeStyles: 'Pan-Indian styles reflecting Bengali and South Indian residents.' },
      regionalTextiles: [
        { name: 'Nicobarese Mats', description: 'Woven mats made from dried pandanus leaves and coconut fibers.' },
        { name: 'Shell Embroidery', description: 'Cloth items adorned with polished cowrie shells.' }
      ],
      traditionalOrnaments: ['Polished mother-of-pearl jewelry', 'Shell bead necklaces', 'Coconut shell rings'],
      culturalSignificance: 'Island jewelry uses sustainable ocean treasures like conches and pearl oyster shells.'
    },
    festivals: [
      { name: 'Island Tourism Festival', timeOfYear: 'January', description: 'Ten-day cultural extravaganza in Port Blair featuring water sports, scuba showcases, and cultural troupes from all 28 Indian states.', culturalImportance: 'Premier cultural festival uniting the archipelago.' },
      { name: 'Netaji Subhash Chandra Bose Jayanti', timeOfYear: 'December 30 / January 23', description: 'Commemorates the historic day in 1943 when Netaji hoisted the Indian National Flag for the first time on Indian soil at Port Blair, renaming the islands Shahid and Swaraj Dweep.', culturalImportance: 'Sacred patriotic milestone of Indian freedom.' }
    ],
    danceMusic: {
      classicalDances: ['Pan-Indian Classical Traditions'],
      folkDances: ['Nicobarese dance', 'Andamanese tribal rhythm dance', 'Tamil and Bengali folk dances'],
      instruments: ['Bamboo flutes', 'Gongs', 'Hollow log percussion', 'Drums'],
      musicalTraditions: 'Indigenous rhythmic chanting recounting ancestral sea journeys, alongside patriotic freedom anthems.',
      highlightDance: { name: 'Nicobarese Dance', description: 'Traditional circle dance where villagers hold hands around each other’s shoulders under swaying palm trees on moonlit beaches, swaying rhythmically to harmonious vocal chanting.', category: 'Folk' }
    },
    places: [
      { name: 'Cellular Jail (Kala Pani National Memorial)', location: 'Port Blair', type: 'Monument', isUnesco: false, historicalDescription: '1906 colonial prison with seven radial wings and 693 individual solitary confinement cells, where Indian freedom heroes (including Veer Savarkar and Batukeshwar Dutt) were incarcerated.', culturalImportance: 'National pilgrimage memorial of India’s independence struggle.', architecturalStyle: 'Colonial Panopticon Brick Fortress Architecture' },
      { name: 'Radhanagar Beach & Havelock Island (Swaraj Dweep)', location: 'Swaraj Dweep', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Acclaimed by Time Magazine as the "Best Beach in Asia"; pristine crescent of powdery white sand bordered by turquoise sea and dense tropical mahua rainforest.', culturalImportance: 'Crown jewel of Indian eco-tourism and marine beauty.', architecturalStyle: 'Pristine Tropical White Sand Coral Coastline' },
      { name: 'Ross Island (Netaji Subhash Chandra Bose Dweep)', location: 'Port Blair Harbor', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Former administrative headquarters of the British settlement, now an evocative ghost town where giant strangler fig tree roots have enveloped colonial ballrooms, churches, and hospitals.', culturalImportance: 'Historical time capsule reclaimed by tropical nature.', architecturalStyle: 'Victorian Colonial Stone Ruins Enveloped by Ficus Roots' }
    ],
    artHandicrafts: [
      { name: 'Shell Craft of Port Blair', type: 'Craft', description: 'Artistic lampshades, jewelry boxes, ashtrays, and table decor carved and polished from turbo, nautilus, and conch shells.', culturalImportance: 'Indigenous marine artisan craft.' },
      { name: 'Cane and Bamboo Furnishings', type: 'Woodwork', description: 'Elegant handcrafted furniture and baskets constructed from local wild cane and padauk wood.', culturalImportance: 'Sustainable island handicraft.' }
    ]
  },
  {
    id: 'LD',
    name: 'Lakshadweep',
    tagline: 'One Hundred Thousand Islands of Coral Atolls and Turquoise Lagoons',
    capital: 'Kavaratti',
    region: 'Union Territory',
    isUnionTerritory: true,
    mapColor: '#0284c7',
    coordinates: { x: 145, y: 810 },
    about: {
      introduction: 'Lakshadweep is a tropical archipelago of 36 coral atolls and turquoise lagoons in the Arabian Sea, renowned for coral reefs, coconut canopies, and Islamic maritime heritage.',
      historicalBackground: 'Settled by Malayali seafaring migrants in the 7th century; converted to Islam by Arab missionary Saint Ubaidullah in 661 CE; ruled by the Arakkal Kingdom of Kannur before British annexation.',
      culturalIdentity: 'Matrilineal customs (Marumakkathayam), Jeseri dialect of Malayalam, scuba diving and coral reef conservation, and sustainable tuna pole-and-line fishing.',
      officialLanguage: 'Malayalam, English',
      secondaryLanguages: 'Jeseri, Mahl (spoken in Minicoy)',
      importantTraditions: ['Lava dance of Minicoy', 'Kolkali rhythmic stick dance', 'Eid-ul-Fitr at Ujra Mosque']
    },
    culture: {
      customs: ['Welcoming visitors with fresh tender coconut water (Karikku)', 'Observing Friday prayers at centuries-old carved timber mosques', 'Zero-plastic eco-discipline to preserve coral lagoons'],
      practices: ['Pole-and-line skipjack tuna fishing (certified one-by-one sustainable fishing)', 'Coir yarn twisting on wooden charkhas'],
      folkTraditions: ['Kolkali stick dance', 'Parichakali sword-and-shield dance', 'Lava rhythmic drum dance of Minicoy'],
      localLifestyle: 'Intimate coral atoll lifestyle governed by ocean winds, coconut copra drying, and communal village cooperation.',
      traditionalCelebrations: 'Milad-un-Nabi and Eid are celebrated with communal feasts and devotional singing across all inhabited atolls.'
    },
    food: [
      { name: 'Mas Min (Dried Smoked Tuna)', description: 'Hardwood-smoked and sun-dried skipjack tuna flakes cooked with freshly grated coconut, onions, green chilies, and curry leaves.', culturalImportance: 'Traditional staple that sustained islanders during monsoon seasons.' },
      { name: 'Tuna Coconut Curry with Appam', description: 'Fresh tuna chunks simmered in thick spiced coconut milk gravy, served with soft lacy fermented rice appams.', culturalImportance: 'Daily culinary pride of Lakshadweep homes.' },
      { name: 'Batla Pindi & Rayereha', description: 'Sweet steamed rice flour and jaggery delicacies flavored with cardamoms; Rayereha is an authentic fiery red tuna curry.', culturalImportance: 'Festive treats prepared during weddings and religious feasts.' }
    ],
    dressing: {
      menClothing: { name: 'Lungi & White Shirt with Keffiyeh', description: 'Checked cotton lungi wrapped around the waist paired with a white cotton shirt and prayer cap.' },
      womenClothing: { name: 'Kachi & Thattam', description: 'Rectangular unstitched black or crimson silk cloth tied with a silver waist belt (Kachi), paired with an embroidered long tunic and black head veil (Thattam).', sareeStyles: 'Pattu Pera silk dresses in Minicoy.' },
      regionalTextiles: [
        { name: 'Coir Handicrafts', description: 'Finest golden coir yarn hand-spun from fresh green coconut husks.' },
        { name: 'Minicoy Embroidered Robes', description: 'Silk and cotton robes embellished with geometric neckline embroidery.' }
      ],
      traditionalOrnaments: ['Aranjanam silver waist belt', 'Alikkathu row of gold ear studs', 'Minicoy silver bangles'],
      culturalSignificance: 'Traditional Kachi clothing is stitched with pure silk borders reflecting seafaring trade prosperity.'
    },
    festivals: [
      { name: 'Eid-ul-Fitr & Bakrid', timeOfYear: 'Variable (Lunar calendar)', description: 'Community prayers held at historic mosques followed by village feasts, gift exchanges, and vibrant Kolkali performances.', culturalImportance: 'Prime spiritual celebration uniting the islands.' },
      { name: 'National Tourism Water Sports Festival', timeOfYear: 'December', description: 'Showcase of kayaking, windsurfing, scuba diving, and traditional sailing boat races in the Kavaratti and Bangaram lagoons.', culturalImportance: 'Promotes eco-friendly maritime tourism.' }
    ],
    danceMusic: {
      classicalDances: ['Sufi Folk and Devotional Dances'],
      folkDances: ['Lava dance', 'Kolkali', 'Parichakali', 'Attom'],
      instruments: ['Duff tambourine', 'Dholak', 'Brass gongs', 'Harmonium'],
      musicalTraditions: 'Baith and Qawwali devotional chants honoring Sufi saints.',
      highlightDance: { name: 'Lava Dance', description: 'The famous folk dance of Minicoy island where men dressed in colorful crimson trousers and white headscarves move in synchronized formations to thunderous drums and gongs, holding decorated torches.', category: 'Folk' }
    },
    places: [
      { name: 'Agatti Island Lagoon & Coral Reef', location: 'Agatti Atoll', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'One of the most spectacular natural lagoons in the world, surrounded by live coral gardens teeming with sea turtles, rays, and tropical clownfish.', culturalImportance: 'Gateway airport island of Lakshadweep.', architecturalStyle: 'Pristine Coral Atoll Lagoon' },
      { name: 'Ujra Mosque', location: 'Kavaratti', type: 'Temple', isUnesco: false, historicalDescription: '17th-century wooden mosque built by Sheikh Mohammad Kasim; features an intricately carved cedarwood ceiling with floral motifs and a sacred freshwater well that never dries.', culturalImportance: 'Spiritual jewel of Islamic timber craftsmanship in Lakshadweep.', architecturalStyle: 'Traditional Coastal Kerala-Islamic Timber Architecture' },
      { name: 'Minicoy Lighthouse', location: 'Minicoy Island', type: 'Monument', isUnesco: false, historicalDescription: '49-meter brick lighthouse erected by the British in 1885, offering a 360-degree panoramic view of the entire crescent-shaped atoll and international sea lane.', culturalImportance: 'Historic beacon guiding Indian Ocean navigation.', architecturalStyle: '19th-Century Victorian Marine Brick Tower' }
    ],
    artHandicrafts: [
      { name: 'Coir Matting and Twine Craft', type: 'Folk Craft', description: 'Fine golden coir ropes and decorative door mats twisted from soaked green coconut husks.', culturalImportance: 'GI-tagged natural fiber craft.' },
      { name: 'Tortoiseshell and Coconut Carvings', type: 'Folk Craft', description: 'Intricate decorative miniature sailing boats (Jahadhoni) carved from seasoned coconut timber.', culturalImportance: 'Maritime souvenir craft of Minicoy.' }
    ]
  },
  {
    id: 'DNHDD',
    name: 'Dadra & Nagar Haveli and Daman & Diu',
    tagline: 'Portuguese Fortress Coast, Tribal Forests and Sea Breeze',
    capital: 'Daman',
    region: 'Union Territory',
    isUnionTerritory: true,
    mapColor: '#dc2626',
    coordinates: { x: 170, y: 515 },
    about: {
      introduction: 'This unified western coastal territory combines the historic Portuguese seaside fortresses and Baroque churches of Daman and Diu with the lush green teak forests and indigenous Warli and Kokna tribal traditions of Dadra and Nagar Haveli.',
      historicalBackground: 'Ruled by Portuguese seafarers from the 16th century until 1954 (Dadra & Nagar Haveli) and 1961 (Daman & Diu); merged into a single Union Territory in 2020.',
      culturalIdentity: 'Unique fusion of Portuguese colonial architecture, Gujarati trade rhythms, Warli tribal art, and tranquil Arabian Sea coastlines.',
      officialLanguage: 'Gujarati, Hindi, English',
      secondaryLanguages: 'Portuguese, Marathi, Kokna, Warli',
      importantTraditions: ['Nariyal Poornima coconut festival', 'Tarpa tribal harvest dance', 'Festa dos Reis (Feast of the Three Kings)']
    },
    culture: {
      customs: ['Offering golden coconuts to the Arabian Sea on Nariyal Poornima for ocean blessings', 'Dancing in giant circles around the Tarpa wind instrument in forest clearings', 'Attending festive church masses with brass band music'],
      practices: ['Painting white rice paste murals on mud walls', 'Boat building and coastal fishing'],
      folkTraditions: ['Tarpa dance of Warlis', 'Gheria dance during Diwali', 'Mando and Portuguese folk dances in Diu'],
      localLifestyle: 'Sustained by fishing, agriculture, chemical manufacturing, and vibrant coastal tourism.',
      traditionalCelebrations: 'Nariyal Poornima marks the end of the monsoon with thousands throwing coconuts into the sea, celebrating the resumption of fishing.'
    },
    food: [
      { name: 'Damanese Seafood & Prawn Balchao', description: 'Fresh Arabian Sea pomfret and lobsters marinated in garlic, red chilies, and vinegar, cooked in Portuguese-style savory sauce.', culturalImportance: 'Classic Indo-Portuguese coastal delicacy.' },
      { name: 'Ubadiyu', description: 'Earthen pot delicacy similar to Gujarati undhiyu: seasonal roots, beans, and wild herbs slow-cooked over wood embers in the ground with special local leaves (kalo).', culturalImportance: 'Winter tribal harvest specialty.' },
      { name: 'Cozy Damanese Macaroons & Bebinca', description: 'Cardamom-scented cashew nut macaroons baked in traditional bakeries, alongside multi-layered coconut milk cakes.', culturalImportance: 'Heritage Portuguese confection.' }
    ],
    dressing: {
      menClothing: { name: 'Dhoti-Kurta with Pagri', description: 'Traditional white cotton dhoti with kurta, or casual coastal shirts and trousers.' },
      womenClothing: { name: 'Lugda & Choli / Gujarati Saree', description: 'Knee-length brightly colored Lugda skirt worn by tribal women, or traditional Gujarati-style seedha pallu sarees.', sareeStyles: 'Gujarati front-pallu drape.' },
      regionalTextiles: [
        { name: 'Tribal Hand-Woven Cloth', description: 'Coarse cotton fabrics woven with earthy geometric patterns.' },
        { name: 'Mat Weaving', description: 'Grass and bamboo mats woven by Kokna women.' }
      ],
      traditionalOrnaments: ['Silver coin necklaces', 'Bichhiya toe rings', 'Chunky brass wrist bangles'],
      culturalSignificance: 'Traditional dress is durable for working in paddy fields and sea fishing.'
    },
    festivals: [
      { name: 'Nariyal Poornima', timeOfYear: 'August', description: 'Seaside festival where fishermen and locals decorate their trawlers with flags and offer coconuts to Lord Varuna (god of water) to begin the new fishing season.', culturalImportance: 'Grandest maritime celebration of Daman and Diu.' },
      { name: 'Tarpa Festival', timeOfYear: 'December', description: 'Tribal cultural festival held in Silvassa celebrating indigenous music, archery, Warli painting workshops, and all-night Tarpa dancing.', culturalImportance: 'Celebrates indigenous tribal heritage.' }
    ],
    danceMusic: {
      classicalDances: ['Folk and Portuguese synthesis'],
      folkDances: ['Tarpa dance', 'Bhavada mask dance', 'Dhol dance', 'Mando'],
      instruments: ['Tarpa (massive wind instrument made of dried gourd, bamboo, and wax)', 'Dholak', 'Ghumat drum'],
      musicalTraditions: 'Warli folk melodies played on the drone-like Tarpa echoing across forest hills.',
      highlightDance: { name: 'Tarpa Dance', description: 'Mesmerizing communal circle dance where men and women link hands and encircle the central Tarpa player, who blows the deep trumpet-like horn while stomping in synchronized harmony for hours.', category: 'Folk' }
    },
    places: [
      { name: 'Diu Fort & St. Paul’s Church', location: 'Diu', type: 'Fort', isUnesco: false, historicalDescription: 'Colossal 1535 stone fortress surrounded by the sea on three sides, with stone bastions, bronze cannons, and a lighthouse; nearby St. Paul’s Church features elaborate Baroque wood carvings.', culturalImportance: 'One of the most impressive Portuguese fortresses in Asia.', architecturalStyle: 'Portuguese Renaissance Military Stone Architecture' },
      { name: 'Moti Daman & Nani Daman Forts', location: 'Daman', type: 'Fort', isUnesco: false, historicalDescription: 'Twin 16th-century riverfront fortresses guarding the Daman Ganga river estuary, containing the Church of Bom Jesus with its 22k gold gilded altar.', culturalImportance: 'Architectural gem of Portuguese colonial history in India.', architecturalStyle: 'Portuguese Colonial Ramparts and Baroque Altars' },
      { name: 'Dudhni Lake & Vasona Lion Safari', location: 'Silvassa, Dadra & Nagar Haveli', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Scenic water expanse formed by Madhuban Dam surrounded by rolling Western Ghats foothills; nearby sanctuary preserves Asiatic lions.', culturalImportance: 'Popular nature and tribal tourism destination.', architecturalStyle: 'Western Ghats Foothill Lake Reservoir' }
    ],
    artHandicrafts: [
      { name: 'Warli Painting of Dadra & Nagar Haveli', type: 'Painting', description: 'Tribal pictorial storytelling painted with white rice paste on ochre clay walls, depicting communal farming and the circular Tarpa dance.', culturalImportance: 'Ancestral indigenous art form.' },
      { name: 'Tortoiseshell and Bamboo Crafts', type: 'Craft', description: 'Engraved decorative items, wooden animal figurines, and bamboo kitchen implements.', culturalImportance: 'Local artisan livelihood craft.' }
    ]
  }
];
