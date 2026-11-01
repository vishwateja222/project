import { StateData } from '../../types/culture';

export const NORTHERN_STATES: StateData[] = [
  {
    id: 'RJ',
    name: 'Rajasthan',
    tagline: 'The Land of Kings and Desert Splendor',
    capital: 'Jaipur',
    region: 'Northern',
    isUnionTerritory: false,
    mapColor: '#ea580c',
    coordinates: { x: 180, y: 330 },
    about: {
      introduction: 'Rajasthan is an iconic tapestry of sandstone forts, vibrant turban colors, desert sand dunes, royal chivalry, and timeless folk music echoing across the Thar.',
      historicalBackground: 'Homeland of Rajput clans (Chauhans, Sisodias, Rathores, Kachwahas) who built unyielding hill forts and patronized miniature paintings and Mewari architecture.',
      culturalIdentity: 'Fierce pride in courage, hospitality ("Padharo Mhare Des"), vivid tie-dye textiles, camel caravans, and elaborate desert festivities.',
      officialLanguage: 'Hindi',
      secondaryLanguages: 'Rajasthani (Marwari, Mewari, Dhundhari)',
      importantTraditions: ['Pushkar Camel Fair', 'Teej & Gangaur royal processions', 'Padharo Mhare Des hospitality']
    },
    culture: {
      customs: ['Tying the ceremonial Safa / Pagri turban as a symbol of honor', 'Welcoming guests with folded hands, saffron tilak, and garlands', 'Folk ballad singing around desert campfires'],
      practices: ['Langa and Manganiyar musical gatherings', 'Miniature mural painting on haveli facades in Shekhawati'],
      folkTraditions: ['Ghoomar twirling dance by royal women', 'Kalbelia snake-charmer dance', 'Bhavai pot-balancing acrobatics', 'Kathputli string puppetry'],
      localLifestyle: 'Resilient desert lifestyle revolving around water harvesting (bawdis/stepwells), camel rearing, and colorful craft bazaars.',
      traditionalCelebrations: 'Gangaur festival worshipping Gauri (Parvati) with women carrying idols on heads in colorful processions.'
    },
    food: [
      { name: 'Dal Baati Churma', description: 'Hard wheat flour dough balls baked over dried cow dung cakes, dipped in pure desi ghee, served with spicy mixed Panchmel dal and sweet powdered wheat churma.', culturalImportance: 'Culinary symbol of Rajasthani survival in arid warfare campaigns.' },
      { name: 'Gatte ki Sabzi', description: 'Gram flour dumplings boiled and simmered in a luscious yogurt gravy spiced with coriander, cumin, and fenugreek.', culturalImportance: 'Classic vegetarian dish developed when fresh vegetables were scarce in desert heat.' },
      { name: 'Laal Maas', description: 'Tender mutton cooked in fiery red Mathania chili paste, yogurt, and whole spices infused with smoke (dhungar technique).', culturalImportance: 'Royal Rajput hunting feast dish perfected in Mewar and Marwar palace kitchens.' }
    ],
    dressing: {
      menClothing: { name: 'Angrakha, Dhoti & Safa', description: 'Flared side-tied white Angrakha jacket worn over dhoti and crowned with a multi-colored Leheriya or Bandhani Pagri.' },
      womenClothing: { name: 'Ghagra Choli with Odhni', description: 'Wide flared kalidar skirt (Ghagra) paired with a fitted blouse (Kanchli) and a semi-transparent embroidered veil (Odhni).', sareeStyles: 'Kota Doria lightweight checkered sarees and Bandhani tie-dye sarees.' },
      regionalTextiles: [
        { name: 'Bandhani & Leheriya', description: 'Ancient resist tie-dye creating wave patterns (leheriya) and fine dots (bandhej).' },
        { name: 'Kota Doria', description: 'Lightweight cotton-silk weave characterized by square khat patterns.' }
      ],
      traditionalOrnaments: ['Borla / Rakhdi round forehead pendant', 'Kundan-Meenakari necklace', 'Aad Rajputi choker', 'Haathphool', 'Paijeb anklets'],
      culturalSignificance: 'Turbans and odhnis indicate caste, region, marital status, and seasonal celebrations.'
    },
    festivals: [
      { name: 'Pushkar Camel Fair', timeOfYear: 'October - November', description: 'Massive desert gathering of 50,000 camels, horses, and cattle with sacred Kartik Purnima lake baths and folk competitions.', culturalImportance: 'One of the world’s largest livestock fairs and sacred Brahma pilgrimage.' },
      { name: 'Gangaur', timeOfYear: 'March - April', description: 'Folk festival celebrating the marital devotion of Shiva and Parvati with women dressing in bridal finery carrying clay idols.', culturalImportance: 'Celebrated with regal splendor at Jaipur City Palace and Udaipur.' }
    ],
    danceMusic: {
      classicalDances: ['Kathak (Jaipur Gharana)'],
      folkDances: ['Ghoomar', 'Kalbelia', 'Chari fire-pot dance', 'Bhavai', 'Gair dance'],
      instruments: ['Kamayacha bowed lute', 'Morchang jaw harp', 'Sarangi', 'Khartal wooden clappers', 'Dholak'],
      musicalTraditions: 'Soul-stirring oral lineages of Manganiyar and Langa hereditary desert musicians.',
      highlightDance: { name: 'Kalbelia', description: 'UNESCO-inscribed serpent dance performed by Kalbelia nomad women in flowing swirling black ghagras matching the movements of a cobra to the Pungi flute.', category: 'Folk' }
    },
    places: [
      { name: 'Amber Fort & Palace', location: 'Jaipur', type: 'Fort', isUnesco: true, historicalDescription: '16th-century hilltop citadel featuring the Sheesh Mahal (hall of mirrors) constructed from Belgian convex mirrors, Maota Lake, and Mughal gardens.', culturalImportance: 'UNESCO Hill Forts of Rajasthan.', architecturalStyle: 'Rajput and Mughal Syncretic Architecture' },
      { name: 'Mehrangarh Fort', location: 'Jodhpur', type: 'Fort', isUnesco: false, historicalDescription: 'Perched 400 feet above the Blue City of Jodhpur, built in 1459 by Rao Jodha with burnished sandstone ramparts, palanquin galleries, and royal chambers.', culturalImportance: 'One of India’s largest and best-preserved fortresses.', architecturalStyle: 'Marwar Rajput Military Architecture' },
      { name: 'Dilwara Jain Temples', location: 'Mount Abu', type: 'Temple', isUnesco: false, historicalDescription: '11th to 13th-century white marble temples famed for gossamer-thin, translucent marble ceiling carvings resembling lace and filigree.', culturalImportance: 'Peak artistic achievement of Solanki and Maru-Gurjara marble architecture.', architecturalStyle: 'Māru-Gurjara Architecture' }
    ],
    artHandicrafts: [
      { name: 'Jaipur Blue Pottery', type: 'Pottery', description: 'Turquoise and cobalt glazed pottery made without clay using ground quartz stone, Fuller’s earth, and natural resins.', culturalImportance: 'GI-tagged Turko-Persian craft introduced to Jaipur by Sawai Ram Singh II.' },
      { name: 'Kundan and Meenakari Jewelry', type: 'Craft', description: 'Enameling pure gold with brilliant mineral colors on the reverse side while setting uncut gemstones (Polki) with pure gold foils on the front.', culturalImportance: 'Centuries-old royal jewelry tradition of Jaipur.' }
    ]
  },
  {
    id: 'PB',
    name: 'Punjab',
    tagline: 'The Land of Five Rivers and Golden Heart',
    capital: 'Chandigarh',
    region: 'Northern',
    isUnionTerritory: false,
    mapColor: '#f59e0b',
    coordinates: { x: 205, y: 210 },
    about: {
      introduction: 'Punjab is the agrarian breadbasket of India, renowned for the shimmering Golden Temple of Amritsar, vibrant Bhangra beats, boundless hospitality, and martial Sikh bravery.',
      historicalBackground: 'Crossroads of ancient Central Asian invasions; birthplace of Sikhism founded by Guru Nanak Dev Ji; realm of Maharaja Ranjit Singh’s Sikh Empire.',
      culturalIdentity: 'Spirit of Chardi Kala (eternal optimism), Seva (selfless service), langar (community kitchens), farming exuberance, and rich musical poetry.',
      officialLanguage: 'Punjabi',
      importantTraditions: ['Langar free community kitchen', 'Baisakhi harvest celebration', 'Lohri bonfire festival']
    },
    culture: {
      customs: ['Turban tying (Dastaar) with pride and dignity', 'Welcoming visitors with a tall brass glass of sweet lassi and makhan', 'Touching elders feet (Pairi Pauna) with humility'],
      practices: ['Gurbani Kirtan recital at Gurudwaras', 'Akhand Path continuous scripture reading'],
      folkTraditions: ['Bhangra harvest harvest dance', 'Giddha clapping and singing by women', 'Gatka Sikh martial art with swords and shields', 'Kikli twirling dance for young girls'],
      localLifestyle: 'Vibrant rural farming life centered on mustard fields, cattle, tractor parades, and warm brotherhood in villages.',
      traditionalCelebrations: 'Baisakhi marks both the rabi harvest and the founding of the Khalsa Panth by Guru Gobind Singh in 1699.'
    },
    food: [
      { name: 'Makki di Roti & Sarson da Saag', description: 'Stone-ground yellow cornmeal flatbread served with slow-cooked spiced mustard greens, homemade white butter (makhan), and jaggery.', culturalImportance: 'The definitive seasonal winter staple of Punjabi heritage.' },
      { name: 'Amritsari Kulcha with Chole', description: 'Crispy layered tandoor-baked leavened bread stuffed with spiced potatoes and onions, served with tangy chickpea curry and tamarind chutney.', culturalImportance: 'Amritsar’s legendary breakfast pride.' },
      { name: 'Butter Chicken & Dal Makhani', description: 'Charcoal-smoked tandoori chicken simmered in creamy tomato-fenugreek gravy, paired with overnight slow-simmered black lentils.', culturalImportance: 'Globally celebrated Delhi-Punjab gastronomic masterpiece.' }
    ],
    dressing: {
      menClothing: { name: 'Kurta Pyjama / Tehmat with Pagri', description: 'Cotton kurta paired with loose pyjama or tehmat (sarong), topped with a crisp starched turban (Pagri/Dastaar).' },
      womenClothing: { name: 'Patiala Salwar Kameez with Phulkari', description: 'Flared heavily pleated Patiala pants paired with knee-length tunic and a brightly embroidered Phulkari dupatta.', sareeStyles: 'Punjabi women traditionally prefer the salwar suit over sarees.' },
      regionalTextiles: [
        { name: 'Phulkari Embroidery', description: 'Geometric floral embroidery done with untwisted silk floss (pat) on coarse hand-spun khaddar fabric.' },
        { name: 'Punjabi Jutti', description: 'Handcrafted leather footwear embroidered with gold and silver zari threads.' }
      ],
      traditionalOrnaments: ['Kada steel/gold bangle', 'Saggi Phul head ornament', 'Nath nose ring', 'Kaintha necklace'],
      culturalSignificance: 'Phulkari dupattas are lovingly embroidered by grandmothers for brides as cherished heirlooms.'
    },
    festivals: [
      { name: 'Baisakhi', timeOfYear: 'April', description: 'Harvest festival celebrating the ripening of wheat crops, commemorated with lively Bhangra dances and holy dips in the Amrit Sarovar at the Golden Temple.', culturalImportance: 'Commemorates the formation of the Khalsa in 1699.' },
      { name: 'Lohri', timeOfYear: 'January', description: 'Winter solstice celebration gathered around blazing bonfires, tossing sesame seeds, jaggery, peanuts, and popcorn into the flames while singing folk songs.', culturalImportance: 'Celebration of fertility, new brides, and newborn babies.' }
    ],
    danceMusic: {
      classicalDances: ['Kathak (Punjab Gharana / Patiala influence)'],
      folkDances: ['Bhangra', 'Giddha', 'Jhumar', 'Sammi', 'Gatka martial dance'],
      instruments: ['Dhol big drum', 'Tumbi single-string lute', 'Chimta brass tongs with jingles', 'Algoza twin flutes', 'Bugchu'],
      musicalTraditions: 'Rich heritage of Sufi singing (Waris Shah’s Heer Ranjha, Bulleh Shah) and Patiala Gharana of classical music.',
      highlightDance: { name: 'Bhangra', description: 'High-energy harvest dance featuring acrobatic jumps, clapping, shoulder shrugging, and vigorous footwork to the booming beat of the dhol.', category: 'Folk' }
    },
    places: [
      { name: 'Harmandir Sahib (Golden Temple)', location: 'Amritsar', type: 'Temple', isUnesco: false, historicalDescription: 'Spiritual epicenter of Sikhism; gold-plated sanctum surrounded by the sacred Amrit Sarovar lake, serving over 100,000 free hot meals daily in the world’s largest communal langar.', culturalImportance: 'Symbol of universal human equality with four entrances open to all faiths.', architecturalStyle: 'Sikh Sacred Architecture with Gurmukhi Frescoes' },
      { name: 'Jallianwala Bagh', location: 'Amritsar', type: 'Monument', isUnesco: false, historicalDescription: 'Historic public garden where British troops under Reginald Dyer opened fire on unarmed freedom gatherings in 1919; bullet holes preserved on walls.', culturalImportance: 'National memorial honoring martyrs of India’s independence struggle.', architecturalStyle: 'Memorial Park with Flame of Liberty Monument' },
      { name: 'Qila Mubarak', location: 'Bathinda', type: 'Fort', isUnesco: false, historicalDescription: 'Ancient mud-and-brick fortress dating back to the Kushan period (6th century CE), where Razia Sultana, the first female empress of Delhi, was held captive.', culturalImportance: 'Oldest surviving fort in India.', architecturalStyle: 'Kushan-Early Medieval Brick Fortress' }
    ],
    artHandicrafts: [
      { name: 'Phulkari Hand Embroidery', type: 'Handloom', description: 'Silk floss thread needlecraft done from the reverse side of khaddar cloth creating intricate darning stitches.', culturalImportance: 'GI-tagged ancestral needlecraft symbolizing life and blessings.' },
      { name: 'Amritsari Brass & Copper Utensils', type: 'Metalcraft', description: 'Hand-hammered brass, copper, and kansa tableware crafted by the Thatheras of Jandiala Guru.', culturalImportance: 'India’s first UNESCO-inscribed craft tradition on the Intangible Cultural Heritage list.' }
    ]
  },
  {
    id: 'UP',
    name: 'Uttar Pradesh',
    tagline: 'The Cradle of Indian Civilizations and Epics',
    capital: 'Lucknow',
    region: 'Northern',
    isUnionTerritory: false,
    mapColor: '#d97706',
    coordinates: { x: 350, y: 330 },
    about: {
      introduction: 'Uttar Pradesh is the spiritual beating heart of Bharat—home to eternal Varanasi on the sacred Ganges, the birthplace of Rama in Ayodhya and Krishna in Mathura, the marble poetry of the Taj Mahal, and the nawabi tehzeeb of Lucknow.',
      historicalBackground: 'Seat of ancient Janapadas, the Maurya, Gupta, and Mughal empires, and pivotal battlegrounds of the 1857 First War of Indian Independence.',
      culturalIdentity: 'Ganga-Jamuni tehzeeb, Vedic philosophy, classical Kathak dance, Avadhi culinary elegance, and Banarasi silk weaving.',
      officialLanguage: 'Hindi',
      secondaryLanguages: 'Urdu',
      importantTraditions: ['Kumbh Mela at Prayagraj', 'Varanasi Ganga Aarti', 'Braj Holi celebrations', 'Awadhi Dastarkhwan']
    },
    culture: {
      customs: ['Offering morning Arghya water to the rising sun on the ghats of Ganga', 'Exchanging Paan (betel leaf) prepared with gulkand and kattha after meals', 'Touching elders feet and greeting with "Ram Ram" or "Adaab"'],
      practices: ['Ganga Aarti at Dashashwamedh Ghat with multi-tiered brass oil lamps', 'Sufi Qawwali sessions at Dargahs'],
      folkTraditions: ['Raslila theatrical dance of Krishna in Vrindavan', 'Ramlila enactment in Varanasi', 'Charkula balance dance', 'Nautanki folk theatre'],
      localLifestyle: 'Spiritual contemplation along sacred riverbanks, scholastic discussions, vibrant bazaars, and artistic craftsmanship.',
      traditionalCelebrations: 'Kumbh Mela is the largest peaceful congregation of humanity on earth, held at the Triveni Sangam in Prayagraj.'
    },
    food: [
      { name: 'Banarasi Paan & Chaat', description: 'Tamatar Chaat served in clay kulhad and iconic Maghai betel leaf stuffed with gulkand, menthol, areca nut, and silver leaf (vark).', culturalImportance: 'Famed throughout Indian folklore, literature, and cinema.' },
      { name: 'Galouti Kebab & Awadhi Biryani', description: 'Melt-in-mouth smoked minced meat patties infused with 160 secret spices and rose water, created for the toothless Nawab of Awadh.', culturalImportance: 'Peak refinement of Awadhi royal court gastronomy.' },
      { name: 'Bedmi Puri with Aloo Sabzi & Jalebi', description: 'Crisp urad-dal stuffed fried puris served with tangy fenugreek-spiced potato curry and piping hot coiled saffron jalebis.', culturalImportance: 'Everyday morning breakfast ritual across Mathura, Agra, and Varanasi.' }
    ],
    dressing: {
      menClothing: { name: 'Chikankari Kurta & Churidar', description: 'Pristine white muslin kurta delicately hand-embroidered with shadow-work Chikankari paired with tailored churidar.' },
      womenClothing: { name: 'Banarasi Silk Saree', description: 'Heavily brocaded silk saree woven with real gold and silver threads (zari) featuring floral jaal, paisleys, and Mughal motifs.', sareeStyles: 'Katan silk, Organza Kora, and Tanchoi Banarasi weaves.' },
      regionalTextiles: [
        { name: 'Banarasi Brocade', description: 'Handloom weave from Varanasi dating to the Buddhist era, mentioned in the Jatakas.' },
        { name: 'Lucknowi Chikankari', description: 'Delicate 400-year-old white-on-white shadow embroidery patronized by Empress Nur Jahan.' }
      ],
      traditionalOrnaments: ['Paasa side-head ornament', 'Guluband choker', 'Karanphool Jhumka', 'Nath with pearl string'],
      culturalSignificance: 'A Banarasi saree is considered the pinnacle bridal heirloom in Indian weddings.'
    },
    festivals: [
      { name: 'Kumbh Mela', timeOfYear: 'January - February (cyclic)', description: 'UNESCO-inscribed mass pilgrimage at Prayagraj Sangam where tens of millions bathe in the holy confluence of Ganga, Yamuna, and mythical Saraswati.', culturalImportance: 'World’s largest spiritual gathering symbolizing purification of the soul.' },
      { name: 'Braj Lathmar Holi', timeOfYear: 'March', description: 'Playful historic Holi celebration in Barsana and Nandgaon where women humorously beat men’s shields with wooden sticks amidst clouds of herbal gulal.', culturalImportance: 'Celebrates the divine play of Radha and Krishna.' }
    ],
    danceMusic: {
      classicalDances: ['Kathak (Lucknow and Banaras Gharanas)'],
      folkDances: ['Raslila', 'Charkula', 'Kajari', 'Nautanki', 'Dhobiya dance'],
      instruments: ['Shehnai (immortalized by Ustad Bismillah Khan)', 'Sitar', 'Tabla (Banaras Gharana)', 'Sarangi', 'Pakhawaj'],
      musicalTraditions: 'Heart of Hindustani classical music, Thumri, Dadra, Kajari, and the legendary Benaras Gharana.',
      highlightDance: { name: 'Kathak', description: 'Storytelling classical dance characterized by intricate tatkar rhythmic footwork, rapid pirouettes (chakkars), and subtle facial expressions (abhinaya).', category: 'Classical' }
    },
    places: [
      { name: 'Taj Mahal', location: 'Agra', type: 'Monument', isUnesco: true, historicalDescription: '17th-century white Makrana marble mausoleum built by Mughal Emperor Shah Jahan for Mumtaz Mahal; symmetrical wonder with Pietra Dura gemstone inlays.', culturalImportance: 'One of the New Seven Wonders of the World and UNESCO World Heritage Site.', architecturalStyle: 'Mughal High Classical Architecture' },
      { name: 'Varanasi Ghats & Kashi Vishwanath', location: 'Varanasi (Kashi)', type: 'Temple', isUnesco: false, historicalDescription: 'One of the world’s oldest continuously inhabited cities; 84 stone steps (ghats) hugging the Ganges alongside the golden spire of Jyotirlinga Kashi Vishwanath.', culturalImportance: 'The spiritual heart of Hinduism, Moksha Dham for salvation.', architecturalStyle: 'North Indian Nagara Temple and Riverside Ghat Terraces' },
      { name: 'Fatehpur Sikri', location: 'Agra District', type: 'Heritage Site', isUnesco: true, historicalDescription: '16th-century red sandstone imperial capital built by Akbar, featuring the towering 54-meter Buland Darwaza and white marble tomb of Salim Chishti.', culturalImportance: 'Masterpiece of Mughal architectural fusion and tolerance.', architecturalStyle: 'Mughal-Persian-Hindu Fusion Sandstone' }
    ],
    artHandicrafts: [
      { name: 'Chikankari & Zardozi of Lucknow', type: 'Handloom', description: 'Intricate needlework with 32 distinct stitches (Bakhiya, Phanda, Murri) alongside heavy metallic wire embroidery (Zardozi).', culturalImportance: 'GI-tagged courtly royal art of Awadh.' },
      { name: 'Moradabad Brassware', type: 'Metalcraft', description: 'Intricately engraved and polished brass vases, lamps, and decorative artifacts, earning Moradabad the moniker "Peetal Nagri" (Brass City).', culturalImportance: 'World-renowned metalcraft industry exporting across the globe.' }
    ]
  },
  {
    id: 'UK',
    name: 'Uttarakhand',
    tagline: 'Devbhoomi – The Abode of Gods and Himalayas',
    capital: 'Dehradun',
    region: 'Northern',
    isUnionTerritory: false,
    mapColor: '#10b981',
    coordinates: { x: 305, y: 245 },
    about: {
      introduction: 'Uttarakhand is the sacred land where holy Ganga and Yamuna are born from glacial peaks, crowned by the Garhwal and Kumaon Himalayas, sacred Char Dham shrines, and serene bugyal alpine meadows.',
      historicalBackground: 'Described in the Skanda Purana as Kedarkhand and Manaskhand; ruled by Katyuri, Chand, and Garhwal rulers, visited by Adi Shankaracharya in the 8th century CE.',
      culturalIdentity: 'Reverence for mountain gods, spiritual austerity, Himalayan folk melodies, Pahadi warmth, and bravery in the armed forces.',
      officialLanguage: 'Hindi',
      secondaryLanguages: 'Garhwali, Kumaoni, Jaunsari',
      importantTraditions: ['Char Dham Yatra (Kedarnath, Badrinath, Gangotri, Yamunotri)', 'Ganga Aarti at Har Ki Pauri, Haridwar', 'Nanda Devi Raj Jat pilgrimage']
    },
    culture: {
      customs: ['Welcoming guests with fresh mountain spring water and Bhatt ki Churkani', 'Offering prayer bells at mountain passes to ensure safe journey', 'Fasting during Harela to celebrate nature’s green harvest'],
      practices: ['Pahari Jaagar spirit invocation rituals', 'Devta Naach community trance dances'],
      folkTraditions: ['Chholiya warrior sword dance of Kumaon', 'Jhora and Chanchari group folk circle dances', 'Pandav Nritya reenacting the Mahabharata'],
      localLifestyle: 'Intimate terrace farming, herb gathering, mountain cattle rearing, and deep bond with the sacred alpine ecology.',
      traditionalCelebrations: 'Nanda Devi Fair celebrated with joy honoring goddess Nanda Devi as the daughter of the Himalayas.'
    },
    food: [
      { name: 'Kafuli & Bhatt ki Churkani', description: 'Rich green spinach and fenugreek puree cooked in iron kadhai with rice flour paste, served with slow-roasted black soybean curry.', culturalImportance: 'Nutrient-rich staple powering mountain farmers against harsh winters.' },
      { name: 'Chainsoo & Phaanu', description: 'Roasted and ground black gram dal slow-cooked into an earthy aromatic stew seasoned with fragrant mountain wild herb (Jamboo).', culturalImportance: 'Traditional Garhwali and Kumaoni comfort dish.' },
      { name: 'Bal Mithai & Singori', description: 'Fudge-like roasted khoya sweet coated with tiny white sugar pearls, alongside Singori wrapped in fragrant Malu leaves.', culturalImportance: 'GI-tagged heritage sweet from Almora.' }
    ],
    dressing: {
      menClothing: { name: 'Pahari Kurta, Pyjama & Topi', description: 'Woolen or cotton kurta with tailored trousers and the traditional peaked Uttarakhand wool cap.' },
      womenClothing: { name: 'Ghaghra-Pichora & Rangwali', description: 'Long pleated skirt paired with Choli and the auspicious yellow and red hand-dyed Pichora veil with sun motifs.', sareeStyles: 'Dhoti-style tied saris for working in steep terraced hillsides.' },
      regionalTextiles: [
        { name: 'Pashmina & Ringal Craft', description: 'Warm hand-spun Bhotia woolen shawls, tweed blankets, and Ringal bamboo baskets.' },
        { name: 'Kumaoni Pichora', description: 'Saffron-red printed ceremonial mantle worn by every Kumaoni bride.' }
      ],
      traditionalOrnaments: ['Tehri Nath oversized gold nose ring adorned with pearls', 'Guloband velvet choker with gold plates', 'Dhagula silver wrist cuffs'],
      culturalSignificance: 'The Tehri Nath is a regal emblem of marital status and family honor in Garhwal.'
    },
    festivals: [
      { name: 'Ganga Dussehra & Haridwar Kumbh', timeOfYear: 'May - June / Spring cycle', description: 'Commemoration of the descent of River Ganga from the heavens to Earth by King Bhagiratha, celebrated with thousands of floating leaf-oil lamps.', culturalImportance: 'Prime water purification festival of northern India.' },
      { name: 'Harela Festival', timeOfYear: 'July', description: 'Green harvest festival celebrated during the monsoon marking the onset of the agricultural season with sowing of five to seven grains.', culturalImportance: 'Reverence for nature and agricultural fertility.' }
    ],
    danceMusic: {
      classicalDances: ['Himalayan Classical Temple Ragas'],
      folkDances: ['Chholiya sword dance', 'Jhora', 'Chanchari', 'Pandav Nritya'],
      instruments: ['Dhol-Damau folk drums', 'Ransingha S-curved trumpet', 'Masakbeen (Highland bagpipe)', 'Hurka'],
      musicalTraditions: 'Pahari folk songs echoing across valleys celebrating love, seasons, and legendary heroes like Malu Shahi.',
      highlightDance: { name: 'Chholiya', description: 'A martial sword dance dating back over a thousand years to Rajput warriors, performed in vibrant white and red attire during Himalayan weddings to ward off evil spirits.', category: 'Folk' }
    },
    places: [
      { name: 'Kedarnath Temple', location: 'Rudraprayag District', type: 'Temple', isUnesco: false, historicalDescription: 'One of the 12 sacred Jyotirlingas, situated at 3,583 meters against the towering snow-capped Kedarnath dome; built of massive granite slabs.', culturalImportance: 'Supreme Shiva pilgrimage sanctuary founded by the Pandavas and restored by Adi Shankara.', architecturalStyle: 'Himalayan Nagara Stone Architecture' },
      { name: 'Badrinath Temple', location: 'Chamoli District', type: 'Temple', isUnesco: false, historicalDescription: 'Sacred seat of Lord Vishnu (Badri Vishal) on the banks of Alaknanda River between Nar and Narayana mountain ranges; brightly painted facade.', culturalImportance: 'Pivotal destination of the All-India Char Dham.', architecturalStyle: 'Traditional Garhwal Conical Temple' },
      { name: 'Valley of Flowers & Nanda Devi Biosphere', location: 'Chamoli', type: 'Natural Wonder', isUnesco: true, historicalDescription: 'Pristine high-altitude alpine meadow carpeted with endemic flora, medicinal herbs, and endangered fauna like snow leopards.', culturalImportance: 'UNESCO World Heritage Natural Site associated with Sanjeevani herb in the Ramayana.', architecturalStyle: 'Himalayan Glacial Floral Valley' }
    ],
    artHandicrafts: [
      { name: 'Aipan Folk Art', type: 'Painting', description: 'Traditional ritual floor and wall geometric motifs hand-drawn using red clay base (Geru) and white rice flour paste (Biswar).', culturalImportance: 'GI-tagged sacred folk art of Kumaon homes.' },
      { name: 'Ringal Bamboo Weaving', type: 'Folk Craft', description: 'Eco-friendly baskets, mats, and containers skillfully woven by mountain artisans from dwarf bamboo (Ringal).', culturalImportance: 'Heritage sustainable mountain handicraft.' }
    ]
  },
  {
    id: 'HP',
    name: 'Himachal Pradesh',
    tagline: 'The Land of Snow and Gods',
    capital: 'Shimla',
    region: 'Northern',
    isUnionTerritory: false,
    mapColor: '#0d9488',
    coordinates: { x: 270, y: 185 },
    about: {
      introduction: 'Himachal Pradesh is a majestic Himalayan sanctuary of snow-capped peaks, apple orchards, ancient deodar wooden temples, and tranquil Tibetan Buddhist monasteries.',
      historicalBackground: 'Ruled by local Katoch rulers of Kangra, hill Rajas of Chamba and Bushahr; later summer capital of the British Raj at Shimla.',
      culturalIdentity: 'Village village has its own reigning deity (Devta), famed for Kullu woolen shawls, Chamba rumal embroidery, and peaceful mountain living.',
      officialLanguage: 'Hindi',
      secondaryLanguages: 'Pahari (Kangri, Mandeali, Kulluvi)',
      importantTraditions: ['Kullu Dussehra assembly of village devtas', 'Minjar Fair of Chamba', 'Tibetan Losar New Year in Spiti']
    },
    culture: {
      customs: ['Greeting elders with folded hands and offering Kullu caps as a token of respect', 'Village affairs decided by the divine oracle of the local Devta', 'Gathering around wood stoves (Bukhari) during snowfall'],
      practices: ['Devta Rath yatra processions carried on wooden palanquins', 'Spinning sheep wool on takli spindles'],
      folkTraditions: ['Nati folk group dance', 'Dangi dance of Chamba', 'Chham masked lama monastic dance in Spiti'],
      localLifestyle: 'Mountain serenity centered on apple orchards, seasonal pastoral migration with Gaddi shepherds, and woodcraft.',
      traditionalCelebrations: 'Kullu Dussehra begins when the rest of India finishes Dussehra, gathering over 300 deities at Dhalpur Maidan.'
    },
    food: [
      { name: 'Himachali Dham', description: 'Traditional festive feast cooked without onion and garlic by hereditary chefs (Botis) featuring Madra (chickpeas in spiced yogurt), Mah ki Dal, Khatta, and Meetha rice.', culturalImportance: 'Served on leaf plates at all major celebrations.' },
      { name: 'Siddu', description: 'Steamed leavened wheat flour bread stuffed with spiced crushed walnuts, poppy seeds, and paneer, eaten dipped in hot desi ghee.', culturalImportance: 'Wholesome winter comfort food in Kullu and Shimla.' },
      { name: 'Kullu Trout Fish', description: 'Pan-fried fresh Himalayan river trout marinated with lemon juice, mustard oil, and mild Pahadi spices.', culturalImportance: 'Celebrated culinary delicacy from clean mountain streams.' }
    ],
    dressing: {
      menClothing: { name: 'Chola, Dora & Himachali Cap', description: 'Long woolen coat (Chola) tied tightly at the waist with a black wool sash (Dora), crowned with a colourful embroidered Kullu or Bushahri cap.' },
      womenClothing: { name: 'Pattu & Dhaathu', description: 'Warm handwoven woolen blanket (Pattu) pinned gracefully with silver brooches (Boomani), topped with a silk headscarf (Dhaathu).', sareeStyles: 'Traditional mountain dress preferred over sarees.' },
      regionalTextiles: [
        { name: 'Kullu Shawls', description: 'Fine woolen shawls adorned with bright geometric border designs woven using dovetail tapestry technique.' },
        { name: 'Chamba Rumal', description: 'Double-sided needle embroidery (Dorukha) that looks identical on both faces, depicting scenes of Krishna.' }
      ],
      traditionalOrnaments: ['Chanderhaar silver multi-strand necklace', 'Chak silver head disc', 'Nath (Baloo) large nose ring'],
      culturalSignificance: 'The Himachali cap with velvet band is the iconic cultural identity marker of the state.'
    },
    festivals: [
      { name: 'Kullu Dussehra', timeOfYear: 'October', description: 'Century-old week-long celebration where 300+ palanquins of local deities pay homage to Lord Raghunath at Dhalpur grounds.', culturalImportance: 'Declared a festival of international significance.' },
      { name: 'Minjar Fair', timeOfYear: 'July - August', description: 'Historic festival in Chamba celebrating the blossoming of corn (minjar), commemorated by floating silk and gold tassels in the Ravi River.', culturalImportance: 'Preserves 1,000-year-old royal Chamba tradition.' }
    ],
    danceMusic: {
      classicalDances: ['Himalayan Temple Dances'],
      folkDances: ['Nati', 'Dangi', 'Chham masked dance', 'Jhamakda'],
      instruments: ['Narsingha trumpet', 'Karnal long horn', 'Shehnai', 'Dhol', 'Nagada kettle drums'],
      musicalTraditions: 'Lyrical Pahadi love ballads echoing across alpine cedar forests.',
      highlightDance: { name: 'Nati', description: 'Guinness World Record-holding community circle dance where hundreds of men and women in traditional attire sway gently to sweet hill flutes and drums.', category: 'Folk' }
    },
    places: [
      { name: 'Tabo Monastery & Dhankar Fort', location: 'Spiti Valley', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Founded in 996 CE, Tabo is known as the "Ajanta of the Himalayas" for ancient mud-brick walls containing thousand-year-old murals and stucco statues.', culturalImportance: 'One of the oldest continuously operating Buddhist monasteries.', architecturalStyle: 'Tibetan Mud-Brick and Cedar Monastic Architecture' },
      { name: 'Hidimba Devi Temple', location: 'Manali', type: 'Temple', isUnesco: false, historicalDescription: '16th-century four-tiered wooden pagoda temple set amidst dense giant cedar forests, dedicated to Hidimba from the Mahabharata.', culturalImportance: 'Masterpiece of Kath-Kuni wooden pagoda architecture.', architecturalStyle: 'Kath-Kuni Indigenous Timber and Stone Layering' },
      { name: 'Kangra Fort', location: 'Kangra', type: 'Fort', isUnesco: false, historicalDescription: 'Considered the oldest dated fort in India, seat of the ancient Katoch dynasty who ruled the Trigarta Kingdom mentioned in the Mahabharata.', culturalImportance: 'Witnessed sieges by Mahmud Ghazni, Jahangir, and Ranjit Singh.', architecturalStyle: 'Himalayan Hill Fortress Architecture' }
    ],
    artHandicrafts: [
      { name: 'Kangra Miniature Painting', type: 'Painting', description: 'Delicate lyrical miniature paintings depicting Radha-Krishna with soft natural colors made from semi-precious stones and plant dyes.', culturalImportance: 'GI-tagged Pahari painting school patronized by Raja Sansar Chand.' },
      { name: 'Kullu and Kinnauri Handloom Shawls', type: 'Handloom', description: 'Woven on handlooms using pure merino and pashmina wool with complex geometric motifs.', culturalImportance: 'GI-tagged world-famous winter textile.' }
    ]
  },
  {
    id: 'HR',
    name: 'Haryana',
    tagline: 'Land of the Gita, Sports Champions and Rural Pride',
    capital: 'Chandigarh',
    region: 'Northern',
    isUnionTerritory: false,
    mapColor: '#fbbf24',
    coordinates: { x: 248, y: 265 },
    about: {
      introduction: 'Haryana is the historic battlefield of Kurukshetra where Lord Krishna delivered the immortal Bhagavad Gita, today celebrated as a farming titan and sports champion powerhouse of India.',
      historicalBackground: 'Part of the ancient Vedic Saraswati river basin; site of three epic battles of Panipat that shaped Indian imperial history.',
      culturalIdentity: 'Straightforward agrarian honesty, Murrah buffalo breeding ("Desan me Des Haryana, Jit Doodh Dahi ka Khana"), wrestling (Dangals), and vibrant Saang folk theatre.',
      officialLanguage: 'Hindi',
      secondaryLanguages: 'Haryanvi, Punjabi',
      importantTraditions: ['International Gita Mahotsav at Kurukshetra', 'Surajkund International Crafts Mela', 'Village Dangal wrestling tournaments']
    },
    culture: {
      customs: ['Drinking pure milk and fresh churned white butter (Tiddi Ghee)', 'Welcoming guests at rural Choupals with Hookah and charpoy seating', 'Touching elders feet with respect'],
      practices: ['Akharas wrestling training in red clay', 'Morning milk churning by village women'],
      folkTraditions: ['Saang theatrical musical folk opera', 'Ragini musical storytelling contests', 'Dhamal celebratory warrior dance', 'Ghoomar of Haryana'],
      localLifestyle: 'Rooted in wrestling, agriculture, dairy cattle, joint family camaraderie, and modern technological enterprise in Gurugram.',
      traditionalCelebrations: 'International Gita Mahotsav celebrated annually at Brahma Sarovar with scripture recitations and light shows.'
    },
    food: [
      { name: 'Bajre ki Khichdi with Hara Chana & Chhachh', description: 'Slow-cooked pearl millet and moong dal porridge topped with a massive dollop of white butter, accompanied by spiced buttermilk.', culturalImportance: 'Traditional winter powerhouse meal of Haryanvi farmers.' },
      { name: 'Kadhi Pakora & Kachri ki Chutney', description: 'Sour yogurt and gram flour gravy with soft onion fritters, paired with tangy wild cucumber (kachri) chutney.', culturalImportance: 'Staple comfort delicacy across rural homes.' },
      { name: 'Ghevar & Malpua', description: 'Disc-shaped honeycomb sweet soaked in fragrant saffron sugar syrup, topped with rabdi and dry fruits.', culturalImportance: 'Special festive delicacy prepared during Teej and Raksha Bandhan.' }
    ],
    dressing: {
      menClothing: { name: 'Dhoti, Kurta & Paggar', description: 'Stark white cotton kurta with dhoti and an imposing white or colorful turban (Paggar/Khandwa).' },
      womenClothing: { name: 'Daaman, Kurti & Chunder', description: 'Heavy swirling skirt made of 20 meters of fabric (Daaman) paired with a fitted cotton top (Kurti) and bright odhni (Chunder).', sareeStyles: 'Traditional Haryanvi women wear the Daaman-Kurti ensemble.' },
      regionalTextiles: [
        { name: 'Panipat Durries', description: 'Handwoven flat-weave carpets and durries earned Panipat the title "City of Weavers".' },
        { name: 'Chunder Tie-Dye', description: 'Brightly colored tie-dyed cotton head veils with gota lace borders.' }
      ],
      traditionalOrnaments: ['Tagdi silver waist chain', 'Hansli rigid silver torque necklace', 'Pari silver anklets', 'Borla'],
      culturalSignificance: 'The Khandwa turban represents prestige, honor, and head of the family in rural Haryanvi society.'
    },
    festivals: [
      { name: 'Surajkund International Crafts Mela', timeOfYear: 'February', description: 'World’s largest crafts fair held beside the ancient 10th-century Sun reservoir, showcasing thousands of master artisans and folk dancers from across India and globe.', culturalImportance: 'Global melting pot of indigenous crafts and heritage.' },
      { name: 'Gita Mahotsav', timeOfYear: 'November - December', description: 'Celebration at Kurukshetra marking the day the Bhagavad Gita was expounded to Arjuna before the Mahabharata war.', culturalImportance: 'International philosophical celebration.' }
    ],
    danceMusic: {
      classicalDances: ['Kathak'],
      folkDances: ['Dhamal', 'Saang dance', 'Loor dance', 'Gugga dance', 'Khoria dance'],
      instruments: ['Iktara', 'Sarangi', 'Deru small wooden drum', 'Chimta', 'Bansuri'],
      musicalTraditions: 'Ragini folk music battles where poets debate social philosophy and mythology.',
      highlightDance: { name: 'Dhamal', description: 'Ancient celebratory dance tracing back to the Mahabharata, performed by male dancers on moonlit nights to the beats of the Daf tambourine.', category: 'Folk' }
    },
    places: [
      { name: 'Brahma Sarovar & Jyotisar', location: 'Kurukshetra', type: 'Heritage Site', isUnesco: false, historicalDescription: 'One of the largest man-made water tanks in Asia; Jyotisar is the sacred banyan tree spot where Lord Krishna delivered the Gita.', culturalImportance: 'Holistic pilgrimage site of ancient Indian philosophical thought.', architecturalStyle: 'Ancient Water Reservoir and Sacred Pavilion Shrines' },
      { name: 'Rakhigarhi Archaeological Site', location: 'Hisar District', type: 'Heritage Site', isUnesco: false, historicalDescription: 'Largest Indus Valley / Harappan civilization metropolis spanning over 350 hectares, with planned streets, brick drainage, and granaries dating to 5500 BCE.', culturalImportance: 'Revolutionized understanding of ancient South Asian urbanization.', architecturalStyle: 'Mature Harappan Urban Brick Engineering' },
      { name: 'Yadavindra Gardens (Pinjore)', location: 'Panchkula', type: 'Palace', isUnesco: false, historicalDescription: '17th-century Mughal terraced water garden built by Nawab Fidai Khan, featuring cascading fountains, water channels, and pavilions.', culturalImportance: 'Splendid example of Charbagh terrace design in the Shivalik foothills.', architecturalStyle: 'Classical Mughal Terraced Water Architecture' }
    ],
    artHandicrafts: [
      { name: 'Terracotta Pottery & Clay Sculpting', type: 'Pottery', description: 'Handcrafted unglazed earthen pottery, grain storage vessels, and toys painted with natural earth pigments.', culturalImportance: 'Ancient continuous pottery tradition tracing to Harappan civilization.' },
      { name: 'Panipat Handloom Weaving', type: 'Handloom', description: 'Heritage flat-weave durries, blankets, and rugs woven on traditional pit looms.', culturalImportance: 'Major center of Indian handloom exports.' }
    ]
  }
];
