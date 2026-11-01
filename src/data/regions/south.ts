import { StateData } from '../../types/culture';

export const SOUTHERN_STATES: StateData[] = [
  {
    id: 'KA',
    name: 'Karnataka',
    tagline: 'One State, Many Worlds',
    capital: 'Bengaluru',
    region: 'Southern',
    isUnionTerritory: false,
    mapColor: '#ca8a04',
    coordinates: { x: 245, y: 700 },
    about: {
      introduction: 'Karnataka is a cradle of empires, home to ancient Hoysala stone craft, magnificent Vijayanagara ruins at Hampi, and lush Western Ghats plantations.',
      historicalBackground: 'Ruled by mighty dynasties including Kadambas, Chalukyas, Rashtrakutas, Hoysalas, and the Vijayanagara Empire, followed by the Wodeyars of Mysore.',
      culturalIdentity: 'Renowned for Carnatic classical music, Kannada literature, silk weaving, and spiritual harmony between ancient traditions and modern innovation.',
      officialLanguage: 'Kannada',
      importantTraditions: ['Mysore Dasara Jumboo Savari', 'Kambala buffalo racing', 'Karaga Shaktyotsava']
    },
    culture: {
      customs: ['Offering betel leaves and areca nuts to guests', 'Wearing jasmine garlands (Mallige) during festivities', 'Lighting brass Kuthuvilakku lamps'],
      practices: ['Morning raga singing in Carnatic tradition', 'Temple prasada distribution on plantain leaves'],
      folkTraditions: ['Dollu Kunitha vigorous drum dance', 'Goravara Kunitha Shiva devotion', 'Somana Kunitha mask dance'],
      localLifestyle: 'Deeply connected to coffee culture, filter kaapi, silk heritage, and temple festivals.',
      traditionalCelebrations: 'Mysore Dasara celebrated for 10 days with illuminated palace and majestic royal procession.'
    },
    food: [
      { name: 'Bisi Bele Bath', description: 'Fragrant spicy rice, lentil, and vegetable dish tempered with ghee, nutmeg, and curry leaves.', culturalImportance: 'Royal dish created in the palace kitchen of Mysore.' },
      { name: 'Mysore Masala Dosa', description: 'Crisp golden crepe smeared with fiery red garlic-chutney and stuffed with spiced potato filling.', culturalImportance: 'Iconic South Indian culinary ambassador worldwide.' },
      { name: 'Ragi Mudde', description: 'Steamed nutritious finger millet flour balls served with spicy mutton saaru or bassaru.', culturalImportance: 'Staple agricultural hearty meal of rural Old Mysore.' }
    ],
    dressing: {
      menClothing: { name: 'Panche & Angavastram', description: 'Pure white or cream handloom cotton or silk dhoti wrapped with elegance.' },
      womenClothing: { name: 'Mysore Silk Saree', description: 'Lustrous mulberry silk with pure gold zari borders, worn with traditional pleated pallu.', sareeStyles: 'Ilkal Saree with red Chikki Paras border and Kasuti embroidery.' },
      regionalTextiles: [
        { name: 'Mysore Silk', description: 'Famous for soft drape and pure 100% gold zari.' },
        { name: 'Ilkal Sarees', description: 'Distinctive handloom weave from Bagalkot with Kasuti needlecraft.' }
      ],
      traditionalOrnaments: ['Lakshmi Sara gold coin necklace', 'Vanki armlet', 'Jhumki ear drops'],
      culturalSignificance: 'Silk garments are sacred for religious pujas, temple weddings, and royal festivals.'
    },
    festivals: [
      { name: 'Mysore Dasara', timeOfYear: 'September - October', description: 'Grand ten-day state festival celebrating goddess Chamundeshwari with a 750kg golden howdah elephant procession.', culturalImportance: 'National festival preserving 400+ years of royal Vijayanagara and Wodeyar heritage.' },
      { name: 'Ugadi', timeOfYear: 'March - April', description: 'Kannada New Year celebrated with Bevu-Bella (neem and jaggery) symbolizing bitter and sweet moments of life.', culturalImportance: 'Spiritual new beginning and astronomical equinox.' }
    ],
    danceMusic: {
      classicalDances: ['Bharatanatyam (Mysore Bani)'],
      folkDances: ['Yakshagana', 'Dollu Kunitha', 'Veeragase', 'Suggi Kunitha'],
      instruments: ['Veena', 'Mridangam', 'Maddale drum', 'Chande drum'],
      musicalTraditions: 'Hub of Carnatic music championed by Purandara Dasa (Pitamaha of Carnatic music) and Kanaka Dasa.',
      highlightDance: { name: 'Yakshagana', description: 'Elaborate traditional theatre dance with towering headgear, striking face paint, and epic dialogues from Mahabharata.', category: 'Folk' }
    },
    places: [
      { name: 'Hampi Vijayanagara Ruins', location: 'Vijayanagara District', type: 'Heritage Site', isUnesco: true, historicalDescription: '14th-century capital of the Vijayanagara Empire spanning 4,100 hectares with monolithic stone chariots and riverside ruins.', culturalImportance: 'UNESCO World Heritage Site epitomizing South Indian temple city architecture.', architecturalStyle: 'Dravidian Imperial Vijayanagara Architecture' },
      { name: 'Mysore Palace (Amba Vilas)', location: 'Mysuru', type: 'Palace', isUnesco: false, historicalDescription: 'Indo-Saracenic royal seat of the Wodeyars featuring stained glass ceilings, Belgian mirrors, and carved mahogany.', culturalImportance: 'One of the most visited monuments in Asia.', architecturalStyle: 'Indo-Saracenic Rajput-Gothic' },
      { name: 'Chennakeshava Temple', location: 'Belur, Hassan', type: 'Temple', isUnesco: true, historicalDescription: '12th-century Hoysala soapstone temple adorned with thousands of intricate micro-carved dancers and deities.', culturalImportance: 'UNESCO World Heritage Hoysala Sacred Ensembles.', architecturalStyle: 'Hoysala Star-shaped Vimana Architecture' }
    ],
    artHandicrafts: [
      { name: 'Channapatna Wooden Toys', type: 'Woodwork', description: 'Lacquerware ivory-wood non-toxic toys handcrafted with natural vegetable dyes.', culturalImportance: 'Patronized by Tipu Sultan, holding GI certification.' },
      { name: 'Bidriware', type: 'Metalcraft', description: 'Blackened zinc-copper alloy inlaid with pure silver floral motifs.', culturalImportance: 'Centuries-old Persian-origin metallurgy perfected in Bidar.' }
    ]
  },
  {
    id: 'TN',
    name: 'Tamil Nadu',
    tagline: 'Land of Living Temples and Classical Art',
    capital: 'Chennai',
    region: 'Southern',
    isUnionTerritory: false,
    mapColor: '#b91c1c',
    coordinates: { x: 280, y: 815 },
    about: {
      introduction: 'Tamil Nadu boasts one of the oldest living classical languages and cultures on Earth, marked by soaring gopurams, rhythmic Bharatanatyam, and timeless Sangam poetry.',
      historicalBackground: 'Shaped by the imperial Cholas, Pandyas, Pallavas, and Cheras who built maritime trade spanning Southeast Asia and erected monumental Dravidian granite shrines.',
      culturalIdentity: 'Reverence for Tamil literature, temple worship, Carnatic music sabhas, and classical artistic discipline.',
      officialLanguage: 'Tamil',
      importantTraditions: ['Pongal harvest thanksgiving', 'Margazhi Carnatic Music Season', 'Jallikattu bull-embracing sport']
    },
    culture: {
      customs: ['Drawing intricate white rice powder Kolams outside doorways at dawn', 'Welcoming guests with fresh coconut water and banana leaf meals', 'Worship at ancestral Kula Deivam temples'],
      practices: ['Singing Thevaram and Divya Prabandham devotional hymns', 'Temple car rathotsavam processions'],
      folkTraditions: ['Karagattam balance dance with brass pots', 'Mayil Attam peacock dance', 'Oyillattam rhythmic scarf dance'],
      localLifestyle: 'Centered around temple towers, classical learning, filter coffee, and traditional handloom culture.',
      traditionalCelebrations: 'Pongal celebrated over four days (Bhogi, Surya Pongal, Mattu Pongal, and Kaanum Pongal).'
    },
    food: [
      { name: 'Traditional South Indian Dosa & Idli with Sambar', description: 'Fermented black gram and rice steamed cakes and crispy thin crepes with fragrant drumstick sambar and coconut chutney.', culturalImportance: 'Ancient staple recorded in Tamil Sangam literature over 2,000 years ago.' },
      { name: 'Chettinad Chicken / Kozhi', description: 'Fiery curry flavored with freshly roasted star anise, kalpasi (black stone flower), marathi mokku, and black pepper.', culturalImportance: 'Culinary legacy of the globe-trotting Chettiar trading merchants.' },
      { name: 'Sweet Pongal (Sakkarai Pongal)', description: 'Rice and yellow moong dal cooked in fresh clay pots with jaggery, pure ghee, roasted cashews, and cardamoms.', culturalImportance: 'Offered to Surya the Sun God during the Thai Pongal harvest festival.', image: '/src/assets/images/festival_pongal_tamil_nadu_1793519817527.jpg' }
    ],
    dressing: {
      menClothing: { name: 'Veshti & Angavastram', description: 'Fine hand-woven cotton or silk dhoti paired with traditional border angavastram over the shoulder.' },
      womenClothing: { name: 'Kanjeevaram Silk Saree', description: 'Woven with heavy mulberry silk and beaten silver-gold zari with temple borders (korvai technique).', sareeStyles: 'Madisar nine-yard traditional Brahmin drape.' },
      regionalTextiles: [
        { name: 'Kanchipuram Silk', description: 'Heaviest and most durable gold-zari silk sarees in South India.' },
        { name: 'Madurai Sungudi', description: 'Tie-dye cotton sarees created by Saurashtrian weavers.' }
      ],
      traditionalOrnaments: ['Vanki armlet', 'Manga Malai mango-motif necklace', 'Kasumalai gold coin chain', 'Jhimikki'],
      culturalSignificance: 'Kanchipuram silks represent auspicious divine blessings of Devi Kamakshi during weddings.'
    },
    festivals: [
      { name: 'Pongal', timeOfYear: 'January', description: 'Harvest festival thanking the Sun, rain, and farm bulls with boiling of sweet milk-rice pots shouting "Pongalo Pongal!".', culturalImportance: 'Prime cultural holiday of all Tamils honoring agriculture.', image: '/src/assets/images/festival_pongal_tamil_nadu_1793519817527.jpg' },
      { name: 'Chithirai Thiruvizha', timeOfYear: 'April - May', description: 'Divine wedding festival of Meenakshi and Sundareswarar drawing over a million pilgrims to Madurai.', culturalImportance: 'Symbolizes communal unity between Shaivite and Vaishnavite lineages.' }
    ],
    danceMusic: {
      classicalDances: ['Bharatanatyam'],
      folkDances: ['Karagattam', 'Kavadi Aattam', 'Mayilattam', 'Therukoothu street theatre'],
      instruments: ['Nadaswaram', 'Thavil drum', 'Veena', 'Mridangam', 'Ghatam clay pot'],
      musicalTraditions: 'Epicenter of Carnatic classical music, hosted annually in Chennai as the world’s largest music festival.',
      highlightDance: { name: 'Bharatanatyam', description: 'Ancient temple dance codified in Natya Shastra, expressing sacred geometry, expressive abhinaya eye and hand mudras.', category: 'Classical' }
    },
    places: [
      { name: 'Brihadeeswarar Temple (Big Temple)', location: 'Thanjavur', type: 'Temple', isUnesco: true, historicalDescription: 'Commissioned by Raja Raja Chola I in 1010 CE; features a monolithic 80-tonne granite kumbam atop a 66-meter vimana tower.', culturalImportance: 'Crown jewel of Great Living Chola Temples (UNESCO).', architecturalStyle: 'Peak Dravidian Imperial Chola Granite Architecture' },
      { name: 'Meenakshi Amman Temple', location: 'Madurai', type: 'Temple', isUnesco: false, historicalDescription: 'Ancient city-temple with 14 grand gopuram gateway towers adorned with thousands of polychrome mythological sculptures.', culturalImportance: 'Spiritual heart of Pandya heritage and Tamil Sangam culture.', architecturalStyle: 'Dravidian Nayak Architecture' },
      { name: 'Shore Temple & Rock Reliefs', location: 'Mahabalipuram', type: 'Heritage Site', isUnesco: true, historicalDescription: '7th-century coastal Pallava granite sanctuaries including Descent of the Ganges monolithic rock relief.', culturalImportance: 'Earliest monolithic rock-cut Dravidian sanctuaries in India.', architecturalStyle: 'Pallava Rock-Cut and Structural Architecture' }
    ],
    artHandicrafts: [
      { name: 'Tanjore Painting', type: 'Painting', description: 'Gilded 22k gold foil paintings on wood panels embedded with semi-precious Jaipur stones depicting divine forms.', culturalImportance: 'Patronized by Thanjavur Maratha and Nayak kings.' },
      { name: 'Swamimalai Bronze Idols', type: 'Metalcraft', description: 'Lost-wax casting technique producing exquisite Nataraja sculptures following ancient Shilpa Shastras.', culturalImportance: 'GI-certified craft preserving millennium-old Chola metallurgy.' }
    ]
  },
  {
    id: 'KL',
    name: 'Kerala',
    tagline: "God's Own Country",
    capital: 'Thiruvananthapuram',
    region: 'Southern',
    isUnionTerritory: false,
    mapColor: '#15803d',
    coordinates: { x: 228, y: 790 },
    about: {
      introduction: 'A serene tropical paradise nestled between the Arabian Sea and misty Western Ghats, Kerala is celebrated for Ayurvedic wisdom, tranquil backwaters, and dramatic Kathakali dance.',
      historicalBackground: 'Ancient hub of the global spice route trading pepper and cardamom with Phoenicians, Romans, and Arabs; ruled by the Cheras, Zamorins of Calicut, and Travancore kings.',
      culturalIdentity: 'Matrilineal historical customs (Marumakkathayam), high literacy, egalitarian harmony, and deep ecological reverence for rivers and coconut groves.',
      officialLanguage: 'Malayalam',
      importantTraditions: ['Onam harvest festival and Athapookkalam floral carpets', 'Vallam Kali snake boat races', 'Theyyam sacred ritual trance']
    },
    culture: {
      customs: ['Serving vegetarian feasts on fresh plantain leaves with pointed tip to the left', 'Lighting Nilavilakku brass lamps at dusk and dawn', 'Ayurvedic seasonal rejuvenation rituals (Karkidaka Chikitsa)'],
      practices: ['Temple drum ensembles (Panchavadyam and Pandi Melam) with hundreds of percussionists', 'Sacred serpent grove worship (Sarpa Kavu)'],
      folkTraditions: ['Theyyam divine spirit invocation in North Malabar', 'Padayani ritual masked dance', 'Ottamthullal solo satirical performance'],
      localLifestyle: 'Harmonious water-based culture, coir weaving, spice cultivation, and community temple gatherings.',
      traditionalCelebrations: 'Onam welcomes the benevolent mythological King Mahabali back to his beloved realm with ten days of festivities.'
    },
    food: [
      { name: 'Kerala Sadya', description: 'Grand vegetarian banquet of 26+ dishes including Parippu, Sambar, Avial, Thoran, Olan, and Payasam served on banana leaf.', culturalImportance: 'Culinary climax of Onam, eaten together seated on the floor.' },
      { name: 'Appam with Stew (Ishtu)', description: 'Bowl-shaped crispy-edged soft-centered rice crepes fermented with toddy/yeast, served with aromatic coconut milk vegetable or chicken stew.', culturalImportance: 'Beloved Christian and pan-Kerala breakfast delight.' },
      { name: 'Puttu and Kadala Curry', description: 'Steamed layered cylinders of ground rice and grated coconut paired with spiced black chickpea curry.', culturalImportance: 'Time-honored wholesome daily staple of Malayali households.' }
    ],
    dressing: {
      menClothing: { name: 'Mundu & Neriyathu', description: 'Crisp handloom unstitched white cotton fabric with pure gold kasavu border wrapped around the waist.' },
      womenClothing: { name: 'Kasavu Saree / Set Mundu', description: 'Two-piece or six-yard pristine off-white handloom cotton saree adorned with golden temple borders.', sareeStyles: 'Set Mundu (Mundum Neriyathum) two-piece drape.' },
      regionalTextiles: [
        { name: 'Balaramapuram Handloom', description: 'Finest superfine cotton with genuine gold zari borders.' },
        { name: 'Chendamangalam Weaves', description: 'Heritage GI-tagged handlooms known for soft feel and minimalism.' }
      ],
      traditionalOrnaments: ['Elakkathali choker', 'Palakka Mala green stone necklace', 'Nagapada Thali snake-hood pendant', 'Jimikki'],
      culturalSignificance: 'Pristine white and gold symbolize spiritual purity, simplicity, and natural beauty.'
    },
    festivals: [
      { name: 'Onam', timeOfYear: 'August - September', description: 'Ten-day harvest festival featuring floral carpets (Pookkalam), Pulikkali tiger dances, snake boat races, and Onasadya.', culturalImportance: 'National festival of Kerala uniting all communities regardless of religion.' },
      { name: 'Thrissur Pooram', timeOfYear: 'April - May', description: 'Mother of all temple festivals with 30 caparisoned elephants, Ilanjithara Melam percussion orchestra, and dazzling fireworks.', culturalImportance: 'Started in 1798 by Raja Rama Varma (Sakthan Thampuran).' }
    ],
    danceMusic: {
      classicalDances: ['Kathakali', 'Mohiniyattam'],
      folkDances: ['Theyyam', 'Thiruvathirakali', 'Pulikkali', 'Chakyar Koothu', 'Koodiyattam (UNESCO intangible heritage)'],
      instruments: ['Chenda drum', 'Maddalam', 'Edakka hourglass drum', 'Kuzhal horn', 'Elathalam cymbals'],
      musicalTraditions: 'Sopana Sangeetham devotional temple singing along temple steps with the Edakka drum.',
      highlightDance: { name: 'Kathakali', description: 'Dramatic dance-drama with stylized green (paccha) makeup for heroes, fierce headdresses, and silent eye-acting.', category: 'Classical' }
    },
    places: [
      { name: 'Sree Padmanabhaswamy Temple', location: 'Thiruvananthapuram', type: 'Temple', isUnesco: false, historicalDescription: 'Ancient Vishnu shrine featuring 100-foot 7-tier gopuram, monolithic pillars, and legendary subterranean treasure vaults.', culturalImportance: 'One of the wealthiest and most sacred 108 Divya Desams.', architecturalStyle: 'Kerala and Dravidian Syncretic Architecture' },
      { name: 'Alleppey (Alappuzha) Backwaters', location: 'Alappuzha', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Vast network of palm-fringed lagoons, canals, and Vembanad Lake traversed by traditional Kettuvallam houseboats.', culturalImportance: 'Known as the Venice of the East and living backwater heritage.', architecturalStyle: 'Traditional Coir and Anjili-wood Boat Craft' },
      { name: 'Mattancherry Dutch Palace', location: 'Kochi', type: 'Palace', isUnesco: false, historicalDescription: 'Built by Portuguese in 1555 and renovated by Dutch; houses vibrant Hindu murals depicting the Ramayana in tempera.', culturalImportance: 'Showcase of medieval Kerala temple mural paintings.', architecturalStyle: 'Nālukettu Kerala Palace Architecture' }
    ],
    artHandicrafts: [
      { name: 'Aranmula Kannadi', type: 'Metalcraft', description: 'Mysterious front-surface reflective metal alloy mirrors handcrafted with copper and tin by a single master artisan guild.', culturalImportance: 'GI-tagged sacred mirror, one of eight auspicious Ashta Mangalya items.' },
      { name: 'Nettur Petti', type: 'Woodwork', description: 'Pyramidal jewel boxes made from polished rosewood and brass filigree joints.', culturalImportance: 'Royal heirloom chests of Malabar aristocracy.' }
    ]
  },
  {
    id: 'AP',
    name: 'Andhra Pradesh',
    tagline: 'The Sunrise State of Temples and Kuchipudi',
    capital: 'Amaravati',
    region: 'Southern',
    isUnionTerritory: false,
    mapColor: '#0284c7',
    coordinates: { x: 350, y: 705 },
    about: {
      introduction: 'Andhra Pradesh is a vibrant land of sacred pilgrimage sites, fertile Krishna-Godavari deltas, fiery Telugu cuisine, and graceful Kuchipudi dance.',
      historicalBackground: 'Ruled by Satavahanas, Ikshvakus, Eastern Chalukyas, Kakatiyas, and the Vijayanagara Empire; ancient Buddhist learning center at Amaravati and Nagarjunakonda.',
      culturalIdentity: 'Deep pride in classical Telugu language (termed the "Italian of the East"), temple architecture, handloom weaving, and spicy culinary excellence.',
      officialLanguage: 'Telugu',
      importantTraditions: ['Tirupati Venkateswara Brahmotsavam', 'Ugadi Pachadi preparation', 'Kalamkari textile painting']
    },
    culture: {
      customs: ['Offering prayers at Tirumala Tirupati Devasthanam before major life events', 'Preparing Ugadi Pachadi combining six tastes of life', 'Adorning thresholds with Muggu rice powder patterns'],
      practices: ['Chanting Venkateswara Suprabhatam at dawn', 'Harikatha story-telling musical performances'],
      folkTraditions: ['Tappeta Gullu drum dance by Yadava shepherds', 'Veeranatyam dance of Lord Shiva', 'Dhimsa tribal dance in Araku Valley'],
      localLifestyle: 'Agricultural lifestyle anchored in paddy, chilies, tobacco, and temple-oriented community gatherings.',
      traditionalCelebrations: 'Sankranti celebrated as a three-day harvest festival (Bhogi, Makara Sankranti, and Kanuma) with Haridasu singers.'
    },
    food: [
      { name: 'Andhra Pulihora (Tamarind Rice)', description: 'Tangy rice flavored with thick tamarind pulp, mustard seeds, curry leaves, green chilies, and crunchy roasted peanuts.', culturalImportance: 'Supreme temple prasadam across Andhra shrines.' },
      { name: 'Gongura Pachadi', description: 'Spicy and sour pickle prepared with fresh red sorrel (gongura) leaves, dried Guntur red chilies, garlic, and gingelly oil.', culturalImportance: 'Soul food of Andhra cuisine, known as the "Pride of Andhra".' },
      { name: 'Pootharekulu (Paper Sweet)', description: 'Wafer-thin edible rice starch sheets rolled with powdered sugar, pure ghee, and grated dry fruits.', culturalImportance: 'Centuries-old delicate royal confection from Atreyapuram village (GI tagged).' }
    ],
    dressing: {
      menClothing: { name: 'Dhoti & Kurta with Kanduva', description: 'Traditional white dhoti paired with an embroidered cotton or silk Kanduva stole over the shoulder.' },
      womenClothing: { name: 'Uppada Silk / Mangalagiri Saree', description: 'Handcrafted Jamdani weave using pure silk and gold metallic threads.', sareeStyles: 'Venkatagiri and Dharmavaram grand silk sarees.' },
      regionalTextiles: [
        { name: 'Uppada Jamdani', description: 'Translucent superfine silk woven using century-old non-mechanical Jamdani technique.' },
        { name: 'Mangalagiri Cotton', description: 'Crisp durable handloom with Nizam gold borders, woven near Panakala Narasimha temple.' }
      ],
      traditionalOrnaments: ['Vaddanam gold waist belt', 'Kante rigid neck collar', 'Kasulaperu coin chain'],
      culturalSignificance: 'Andhra sarees are renowned for lightweight comfort, intricate gold temple borders, and festive grandeur.'
    },
    festivals: [
      { name: 'Tirumala Brahmotsavam', timeOfYear: 'September - October', description: 'Nine-day celestial festival at Tirumala where Lord Venkateswara is taken in procession on celestial vehicles like Garuda Vahana.', culturalImportance: 'The most sacred and attended pilgrimage festival in southern India.' },
      { name: 'Makara Sankranti', timeOfYear: 'January', description: 'Grand agricultural festival with decorated cattle, Gobbemmalu cow dung decorations, and kite flying across towns.', culturalImportance: 'Celebration of seasonal harvest and sun solstice.' }
    ],
    danceMusic: {
      classicalDances: ['Kuchipudi'],
      folkDances: ['Veeranatyam', 'Kolattam stick dance', 'Bhamakalapam', 'Dhimsa'],
      instruments: ['Nadaswaram', 'Mridangam', 'Venu flute', 'Thavil'],
      musicalTraditions: 'Birthplace of Saint Tyagaraja and Annamacharya, who composed thousands of sankirtanas dedicated to Lord Venkateswara.',
      highlightDance: { name: 'Kuchipudi', description: 'Classical dance-drama born in Kuchipudi village, characterized by Tarangam footwork dancing atop the rim of a brass plate while balancing water on the head.', category: 'Classical' }
    },
    places: [
      { name: 'Sri Venkateswara Swamy Temple (Tirupati)', location: 'Tirupati', type: 'Temple', isUnesco: false, historicalDescription: 'Ancient temple situated atop the seventh peak of Tirumala Hills; mentioned in early Sangam literature and patronized by Krishnadevaraya.', culturalImportance: 'The world’s most frequented Hindu pilgrimage destination.', architecturalStyle: 'Dravidian Temple Architecture with Ananda Nilayam Golden Vimana' },
      { name: 'Lepakshi Veerabhadra Temple', location: 'Sri Sathya Sai District', type: 'Temple', isUnesco: false, historicalDescription: '16th-century Vijayanagara architectural wonder famed for its Hanging Pillar, monolithic Nandi bull, and ceiling frescoes.', culturalImportance: 'Exceptional monument of Vijayanagara mural art and engineering.', architecturalStyle: 'Vijayanagara Stone Architecture' },
      { name: 'Borra Caves & Araku Valley', location: 'Visakhapatnam District', type: 'Natural Wonder', isUnesco: false, historicalDescription: 'Million-year-old limestone karst caves with natural stalactite and stalagmite formations, including a naturally formed Shiva lingam.', culturalImportance: 'Sacred tribal destination set in scenic Eastern Ghats coffee hills.', architecturalStyle: 'Natural Karstic Limestone Caverns' }
    ],
    artHandicrafts: [
      { name: 'Srikalahasti Kalamkari', type: 'Painting', description: 'Freehand pen drawing using bamboo reed pens, fermented iron jaggery ink, and natural vegetable dyes depicting temple deities.', culturalImportance: 'GI-tagged ancient organic textile art.' },
      { name: 'Kondapalli Wooden Toys', type: 'Woodwork', description: 'Handcrafted toys carved from soft Tella Poniki wood depicting Dashavatara, rural life, and wedding bullock carts.', culturalImportance: 'Centuries-old folk toy craft from Kondapalli near Vijayawada.' }
    ]
  },
  {
    id: 'TG',
    name: 'Telangana',
    tagline: 'Heart of the Deccan and Kakatiya Heritage',
    capital: 'Hyderabad',
    region: 'Southern',
    isUnionTerritory: false,
    mapColor: '#c2410c',
    coordinates: { x: 320, y: 625 },
    about: {
      introduction: 'Telangana is a land where ancient Kakatiya stone artistry meets grand Nizami pearls, Qutb Shahi domes, and vibrant floral folk celebrations.',
      historicalBackground: 'Ruled by the Kakatiya dynasty from Warangal, followed by the Bahmani Sultanate, Qutb Shahis of Golconda, and the Asaf Jahi Nizams of Hyderabad.',
      culturalIdentity: 'Synthesis of Telugu heritage and Deccan Islamic courtly culture (Ganga-Jamuni tehzeeb), famed for pearls, biryani, and Pochampally ikat.',
      officialLanguage: 'Telugu',
      secondaryLanguages: 'Urdu',
      importantTraditions: ['Bathukamma floral celebration', 'Bonalu thanksgiving festival to Goddess Mahakali', 'Sammakka Saralamma Jatara']
    },
    culture: {
      customs: ['Arranging conical towers of wild seasonal flowers for Bathukamma', 'Carrying decorated brass or clay pots with cooked rice and neem on heads for Bonalu', 'Sharing Osmania biscuits with Irani chai'],
      practices: ['Ganga-Jamuni tehzeeb courtly etiquette and hospitality', 'Dakhni Urdu poetry and Qawwali gatherings'],
      folkTraditions: ['Oggu Katha musical narration of folk deities', 'Gussadi tribal dance of Raj Gonds in Adilabad', 'Perini Shivatandavam warrior dance'],
      localLifestyle: 'Cosmopolitan blend of IT innovation, royal culinary passion, and vibrant regional village rituals.',
      traditionalCelebrations: 'Bathukamma is a state festival celebrated by women during Navratri worshipping nature with floral arrangements.'
    },
    food: [
      { name: 'Hyderabadi Dum Biryani', description: 'Long-grain basmati rice and marinated goat meat slow-cooked in a sealed copper handi with saffron, mint, and fried onions.', culturalImportance: 'World-renowned culinary crown of Qutb Shahi and Nizami heritage.' },
      { name: 'Sarva Pindi', description: 'Crisp savory pancake made from rice flour, roasted peanuts, chana dal, sesame seeds, ginger, and curry leaves pressed into a cast iron pan.', culturalImportance: 'Traditional rural snack of Telangana farmers.' },
      { name: 'Haleem', description: 'Rich savory porridge of pounded meat, broken wheat, lentils, pure ghee, and spices slow-cooked for 12 hours.', culturalImportance: 'GI-tagged seasonal delicacy during the holy month of Ramadan.' }
    ],
    dressing: {
      menClothing: { name: 'Dhoti-Kurta / Sherwani', description: 'Traditional Telugu cotton pancha or regal Hyderabadi brocade sherwani with churidar.' },
      womenClothing: { name: 'Pochampally Ikat / Gadwal Saree', description: 'Geometric tie-dye silk saree with contrasting solid silk borders and zari pallu.', sareeStyles: 'Narayanpet and Dharmavaram sarees.' },
      regionalTextiles: [
        { name: 'Pochampally Ikat', description: 'Intricate double-ikat tie-and-dye weaving technique with UNESCO-recognized village status.' },
        { name: 'Gadwal Sarees', description: 'Unique weave featuring cotton body seamlessly interlocked with silk pallu and gold border.' }
      ],
      traditionalOrnaments: ['Hyderabadi natural pearl strings (Basra pearls)', 'Chintaak choker', 'Satlada seven-strand pearl necklace'],
      culturalSignificance: 'Pochampally weaves reflect geometric precision and ancient handloom ingenuity.'
    },
    festivals: [
      { name: 'Bathukamma', timeOfYear: 'September - October', description: 'Nine-day flower festival celebrated by women singing folk songs around vibrant floral cones (Gopuram shape) made from seasonal blooms like Gunugu and Tangedu.', culturalImportance: 'Official state festival celebrating the goddess of nature and womanhood.' },
      { name: 'Bonalu', timeOfYear: 'July - August', description: 'Annual folk festival during the month of Ashada offering gratitude to Goddess Mahakali with women carrying decorated pots on their heads accompanied by Pothuraju dancers.', culturalImportance: 'Historic festival originating during the 1813 plague epidemic to seek divine protection.' }
    ],
    danceMusic: {
      classicalDances: ['Kuchipudi'],
      folkDances: ['Perini Shivatandavam', 'Gussadi', 'Lambadi dance', 'Dappu dance'],
      instruments: ['Dappu tambourine', 'Oggu damarukam drum', 'Shehnai', 'Tabla'],
      musicalTraditions: 'Ghazal and Qawwali traditions fostered in Hyderabad alongside energetic Telugu folk songs.',
      highlightDance: { name: 'Perini Shivatandavam', description: 'Ancient Kakatiya warrior dance performed by male dancers to martial drum beats to invigorate soldiers before battle.', category: 'Classical' }
    },
    places: [
      { name: 'Ramappa Temple (Rudreshwara)', location: 'Mulugu District', type: 'Temple', isUnesco: true, historicalDescription: '13th-century Kakatiya temple built with floating lightweight bricks, carved sandbox foundations, and lustrous basalt brackets.', culturalImportance: 'UNESCO World Heritage Site acclaimed by Marco Polo as "the brightest star in the galaxy of medieval temples".', architecturalStyle: 'Kakatiya Sandbox and Steatite Stone Architecture' },
      { name: 'Golconda Fort & Qutb Shahi Tombs', location: 'Hyderabad', type: 'Fort', isUnesco: false, historicalDescription: 'Imposing medieval citadel famed for acoustic engineering (a handclap at the entrance can be heard 1km away at the hilltop) and Koh-i-Noor diamond trade.', culturalImportance: 'Historic capital of the Golconda Sultanate.', architecturalStyle: 'Indo-Islamic Deccan Military Architecture' },
      { name: 'Charminar & Mecca Masjid', location: 'Old City, Hyderabad', type: 'Monument', isUnesco: false, historicalDescription: 'Four-towered triumphal arch built in 1591 by Muhammad Quli Qutb Shah to commemorate the cessation of a deadly epidemic.', culturalImportance: 'Global emblem of Hyderabad.', architecturalStyle: 'Corde Indo-Islamic Deccan Architecture' }
    ],
    artHandicrafts: [
      { name: 'Bidriware of Hyderabad', type: 'Metalcraft', description: 'Zinc-copper alloy items chemically blackened with historical Golconda fort mud and inlaid with pure silver threads.', culturalImportance: 'GI-tagged royal Deccan handicraft.' },
      { name: 'Cheriyal Scroll Painting', type: 'Painting', description: 'Narrative scroll paintings on khadi cloth prepared with tamarind seed paste and natural mineral pigments depicting rural folk legends.', culturalImportance: 'Rare visual storytelling art from Cheriyal village.' }
    ]
  }
];
