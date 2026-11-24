import fs from 'node:fs';
import path from 'node:path';

export type WikimediaCategory =
  | 'Culture'
  | 'Traditional Dresses'
  | 'Historical Heritage'
  | 'Festivals'
  | 'Food'
  | 'Natural Beauty';

export interface WikimediaPhotoRecord {
  id: string;
  url: string;
  title: string;
  stateId: string;
  stateName: string;
  category: WikimediaCategory;
  originalSource: 'Wikimedia Commons';
  sourcePageUrl: string;
  photographer: string;
  license: string;
  attribution: string;
  width: number;
  height: number;
}

interface StateQueryConfig {
  stateId: string;
  stateName: string;
  excludeKeywords: string[];
  queries: Record<WikimediaCategory, string[]>;
}

const ALL_CATEGORIES: WikimediaCategory[] = [
  'Historical Heritage',
  'Culture',
  'Traditional Dresses',
  'Festivals',
  'Food',
  'Natural Beauty',
];

const STATE_CONFIGS: StateQueryConfig[] = [
  {
    stateId: 'KA',
    stateName: 'Karnataka',
    excludeKeywords: ['kerala', 'tamil nadu', 'andhra', 'telangana', 'rajasthan', 'gujarat', 'varanasi', 'taj mahal'],
    queries: {
      'Historical Heritage': [
        'Hampi Stone Chariot Vittala Temple Karnataka',
        'Mysore Palace Amba Vilas',
        'Chennakesava Temple Belur Hoysaleswara Halebidu',
        'Gol Gumbaz Bijapur Pattadakal Badami caves',
      ],
      Culture: [
        'Yakshagana Karnataka dance theatre',
        'Channapatna wooden toys Karnataka',
        'Bidriware metal craft Karnataka',
        'Dollu Kunitha Kambala Karnataka culture',
      ],
      'Traditional Dresses': [
        'Mysore silk saree Karnataka',
        'Ilkal saree Karnataka handloom',
        'Kodava saree Coorg traditional attire',
        'Mysore Peta turban traditional Karnataka',
      ],
      Festivals: [
        'Mysore Dasara procession elephant',
        'Kambala buffalo race Karnataka',
        'Ugadi Hampi Utsav Karaga Bangalore',
        'Pattadakal Dance Festival Mahamastakabhisheka Shravanabelagola',
      ],
      Food: [
        'Bisi Bele Bath Karnataka',
        'Mysore Masala Dosa Maddur Vada',
        'Mysore Pak sweet Karnataka',
        'Ragi Mudde Dharwad Peda Jolada Rotti',
      ],
      'Natural Beauty': [
        'Jog Falls Shimoga Karnataka',
        'Coorg Kodagu coffee plantation misty hills Karnataka',
        'Kabini Nagarhole Kudremukh Western Ghats Karnataka',
        'Gokarna Om Beach Abbey Falls Karnataka',
      ],
    },
  },
  {
    stateId: 'TN',
    stateName: 'Tamil Nadu',
    excludeKeywords: ['kerala', 'karnataka', 'mysore', 'hampi', 'andhra', 'telangana', 'rajasthan'],
    queries: {
      'Historical Heritage': [
        'Brihadeeswarar Temple Thanjavur Chola',
        'Meenakshi Amman Temple Madurai Gopuram',
        'Shore Temple Mahabalipuram Pallava',
        'Rameswaram Ramanathaswamy corridor Gingee Fort',
      ],
      Culture: [
        'Bharatanatyam classical dance Tamil Nadu',
        'Thanjavur Tanjore painting Chola bronze Nataraja',
        'Kolam rangoli Tamil Nadu morning art',
        'Carnatic music Nadhaswaram Thavil Mridangam',
      ],
      'Traditional Dresses': [
        'Kanjeevaram Kanchipuram silk saree',
        'Veshti Angavastram Tamil Nadu traditional men',
        'Sungudi saree Madurai handloom',
        'Chettinad cotton saree Tamil Nadu',
      ],
      Festivals: [
        'Pongal festival Tamil Nadu pot harvest',
        'Jallikattu Tamil Nadu bull festival',
        'Chithirai festival Madurai Thaipusam Palani',
        'Mahamaham Kumbakonam Karthigai Deepam Tiruvannamalai',
      ],
      Food: [
        'Masala Dosa Idli Sambar Tamil Nadu',
        'Chettinad cuisine Tamil Nadu',
        'Ven Pongal Sakkarai Pongal Tamil',
        'Madurai Jigarthanda Filter Coffee Kothu Parotta',
      ],
      'Natural Beauty': [
        'Ooty Nilgiri Hills tea garden Tamil Nadu',
        'Kodaikanal lake valley Tamil Nadu',
        'Kanyakumari Vivekananda Rock sunrise',
        'Hogenakkal Falls Marina Beach Rameswaram Dhanushkodi',
      ],
    },
  },
  {
    stateId: 'KL',
    stateName: 'Kerala',
    excludeKeywords: ['tamil nadu', 'karnataka', 'madurai', 'thanjavur', 'mysore', 'hampi', 'goa'],
    queries: {
      'Historical Heritage': [
        'Padmanabhaswamy Temple Thiruvananthapuram Kerala',
        'Mattancherry Palace Fort Kochi Chinese fishing nets',
        'Bekal Fort Kasaragod Kerala',
        'Vadakkunnathan Temple Thrissur Edakkal Caves',
      ],
      Culture: [
        'Kathakali Kerala classical dance',
        'Theyyam Mohiniyattam Kalaripayattu Kerala',
        'Aranmula mirror Kathakali mask Chenda percussion',
        'Kerala mural painting Guruvayur',
      ],
      'Traditional Dresses': [
        'Kerala Kasavu saree Set Mundu gold border',
        'Mundu traditional dress Kerala',
        'Balaramapuram handloom Kerala',
        'Onam kasavu attire Kerala',
      ],
      Festivals: [
        'Vallam Kali snake boat race Kerala Onam',
        'Thrissur Pooram decorated elephants Kerala',
        'Onam Pookalam floral carpet Kerala',
        'Attukal Pongala Vishu Kerala festival',
      ],
      Food: [
        'Kerala Sadya banana leaf feast',
        'Appam stew Puttu Kadala curry Kerala',
        'Kerala fish curry Karimeen Pollichathu',
        'Malabar biryani Payasam Banana chips Kerala',
      ],
      'Natural Beauty': [
        'Alleppey Alappuzha backwaters houseboat Kerala',
        'Munnar tea plantations Western Ghats Kerala',
        'Athirappilly Falls Wayanad Periyar Thekkady Kerala',
        'Varkala cliff beach Kovalam Kumarakom Kerala',
      ],
    },
  },
  {
    stateId: 'AP',
    stateName: 'Andhra Pradesh',
    excludeKeywords: ['telangana', 'hyderabad', 'charminar', 'golconda', 'tamil nadu', 'kerala', 'karnataka'],
    queries: {
      'Historical Heritage': [
        'Tirumala Venkateswara Temple Tirupati',
        'Lepakshi Veerabhadra Temple Nandi Andhra Pradesh',
        'Amaravati Stupa Undavalli Caves Andhra Pradesh',
        'Gandikota canyon fort Sri Kalahasti Temple',
      ],
      Culture: [
        'Kuchipudi classical dance Andhra Pradesh',
        'Kalamkari Srikalahasti painting Andhra Pradesh',
        'Kondapalli wooden toys Etikoppaka Andhra Pradesh',
        'Burrakatha Harikatha Andhra folklore',
      ],
      'Traditional Dresses': [
        'Mangalagiri cotton saree Uppada silk saree Andhra',
        'Venkatagiri Dharmavaram silk saree Andhra Pradesh',
        'Pochampally Dharmavaram Kalamkari saree',
        'Andhra traditional attire dhoti kanduva',
      ],
      Festivals: [
        'Tirupati Srivari Brahmotsavam festival',
        'Sankranti Bhogi Andhra Pradesh kite Rangoli',
        'Visakha Utsav Flamingo Festival Pulicat',
        'Ugadi Rottela Panduga Nellore Andhra',
      ],
      Food: [
        'Pulihora Gongura Andhra cuisine',
        'Pootharekulu Atreyapuram sweet Andhra',
        'Pesarattu Upma Andhra meals',
        'Guntur chilli pickles Bobbatlu Andhra food',
      ],
      'Natural Beauty': [
        'Araku Valley Borra Caves Visakhapatnam Andhra',
        'Papikondalu Godavari river Andhra Pradesh',
        'RK Beach Rishikonda Visakhapatnam',
        'Talakona waterfall Lambasingi Horsley Hills Andhra',
      ],
    },
  },
  {
    stateId: 'TG',
    stateName: 'Telangana',
    excludeKeywords: ['andhra pradesh', 'tirupati', 'visakhapatnam', 'karnataka', 'maharashtra'],
    queries: {
      'Historical Heritage': [
        'Charminar Hyderabad Telangana',
        'Golconda Fort Qutb Shahi Tombs Hyderabad',
        'Ramappa Temple Palampet Telangana UNESCO',
        'Thousand Pillar Temple Warangal Fort Chowmahalla Palace',
      ],
      Culture: [
        'Perini Sivatandavam Telangana dance',
        'Nirmal paintings toys Telangana',
        'Pembarthi brass craft Cheriyal scroll painting Telangana',
        'Deccani Hyderabadi bangles Laad Bazaar',
      ],
      'Traditional Dresses': [
        'Pochampally Ikat saree Telangana',
        'Gadwal Narayanpet silk saree Telangana',
        'Hyderabadi Khara Dupatta Sherwani traditional',
        'Siddipet Gollabhama handloom saree',
      ],
      Festivals: [
        'Bathukamma floral festival Telangana',
        'Bonalu festival Hyderabad Telangana',
        'Sammakka Sarakka Medaram Jatara Telangana',
        'Nagoba Jatara Adilabad Telangana',
      ],
      Food: [
        'Hyderabadi Dum Biryani',
        'Hyderabadi Haleem Double ka Meetha',
        'Sarva Pindi Sakinalu Telangana food',
        'Irani Chai Osmania biscuit Mirchi ka Salan',
      ],
      'Natural Beauty': [
        'Kuntala Waterfall Bogatha Waterfall Telangana',
        'Hussain Sagar Lake Nagarjuna Sagar Dam Telangana',
        'Ananthagiri Hills Kawal Tiger Reserve Telangana',
        'Pakhal Lake Bhadrachalam Godavari Telangana',
      ],
    },
  },
  {
    stateId: 'RJ',
    stateName: 'Rajasthan',
    excludeKeywords: ['gujarat', 'kutch', 'modhera', 'madhya pradesh', 'punjab', 'haryana'],
    queries: {
      'Historical Heritage': [
        'Amber Fort Amer Jaipur Rajasthan',
        'Hawa Mahal City Palace Jaipur Rajasthan',
        'Mehrangarh Fort Jodhpur Jaisalmer Fort',
        'Chittorgarh Fort Dilwara Temples Mount Abu Udaipur City Palace',
      ],
      Culture: [
        'Kalbelia folk dance Rajasthan',
        'Kathputli puppetry Rajasthan Bikaner camel',
        'Blue Pottery Jaipur Pichwai painting Nathdwara',
        'Ghoomar dance Manganiyar folk musicians Thar Rajasthan',
      ],
      'Traditional Dresses': [
        'Rajasthani Pagri Safa turban traditional',
        'Bandhani Leheriya saree Ghagra Choli Rajasthan',
        'Bagru Sanganeri block print textile Jaipur',
        'Kota Doria saree Barmer embroidery Rajasthan',
      ],
      Festivals: [
        'Pushkar Camel Fair Rajasthan',
        'Gangaur festival Teej Jaipur Rajasthan',
        'Desert Festival Jaisalmer Mewar Festival Udaipur',
        'Bikaner Camel Festival Elephant Festival Jaipur',
      ],
      Food: [
        'Dal Baati Churma Rajasthan',
        'Gatte ki Sabzi Ker Sangri Rajasthani thali',
        'Mirchi Bada Pyaaz Kachori Bikaneri Bhujia',
        'Ghevar Mawa Kachori Rajasthani sweet',
      ],
      'Natural Beauty': [
        'Thar Desert Sam Sand Dunes Jaisalmer Rajasthan',
        'Lake Pichola Udaipur Aravalli hills Rajasthan',
        'Ranthambore National Park Tiger Rajasthan',
        'Keoladeo Ghana National Park Bharatpur Mount Abu Nakki Lake',
      ],
    },
  },
  {
    stateId: 'PB',
    stateName: 'Punjab',
    excludeKeywords: ['haryana', 'chandigarh', 'rajasthan', 'delhi', 'lahore', 'pakistan'],
    queries: {
      'Historical Heritage': [
        'Harmandir Sahib Golden Temple Amritsar',
        'Jallianwala Bagh Wagah Border Amritsar',
        'Qila Mubarak Patiala Bathinda Fort Punjab',
        'Anandpur Sahib Takht Keshgarh Sahib Punjab',
      ],
      Culture: [
        'Bhangra Giddha folk dance Punjab',
        'Amritsari Punjabi Jutti craft Punjab',
        'Gatka Sikh martial art Punjab',
        'Punjab village heritage tractor mustard fields',
      ],
      'Traditional Dresses': [
        'Phulkari embroidery shawl Punjab',
        'Sikh turban Dastar Pagri Punjab traditional',
        'Patiala Salwar kameez Punjabi attire',
        'Punjabi Kurta Tehmat traditional dress',
      ],
      Festivals: [
        'Vaisakhi Baisakhi festival Golden Temple Punjab',
        'Hola Mohalla Anandpur Sahib Punjab',
        'Lohri bonfire Punjab festival',
        'Gurpurab Guru Nanak Dev Ji Amritsar',
      ],
      Food: [
        'Makki di Roti Sarson da Saag Punjab',
        'Amritsari Kulcha Chole Punjab',
        'Lassi Pinni Punjabi Langar food',
        'Butter chicken Dal Makhani Tandoori roti Punjab',
      ],
      'Natural Beauty': [
        'Harike Wetland Beas River Punjab',
        'Mustard fields rural Punjab landscape',
        'Ropar Wetland Sutlej River Punjab',
        'Shivalik Foothills Pathankot Ranjit Sagar Dam Punjab',
      ],
    },
  },
  {
    stateId: 'UP',
    stateName: 'Uttar Pradesh',
    excludeKeywords: ['uttarakhand', 'kedarnath', 'badrinath', 'delhi', 'red fort', 'madhya pradesh'],
    queries: {
      'Historical Heritage': [
        'Taj Mahal Agra Uttar Pradesh',
        'Fatehpur Sikri Buland Darwaza Agra Fort',
        'Varanasi Ghats Kashi Vishwanath Dashashwamedh',
        'Bara Imambara Lucknow Jhansi Fort Sarnath Dhamek Stupa',
      ],
      Culture: [
        'Kathak classical dance Lucknow Varanasi',
        'Varanasi Ganga Aarti evening lamps',
        'Moradabad brassware Firozabad glass bangle',
        'Ramlila Ramayana theatre Uttar Pradesh',
      ],
      'Traditional Dresses': [
        'Banarasi silk saree Varanasi weaving',
        'Lucknow Chikankari embroidery kurta Uttar Pradesh',
        'Zardozi Agra zari embroidery',
        'UP traditional kurta dhoti wedding attire',
      ],
      Festivals: [
        'Kumbh Mela Prayagraj Allahabad Sangam',
        'Lathmar Holi Barsana Mathura Vrindavan',
        'Dev Deepawali Varanasi Ghats lights',
        'Taj Mahotsav Agra Ayodhya Deepotsav',
      ],
      Food: [
        'Lucknowi Awadhi Biryani Tunday Galouti Kebab',
        'Banarasi Chaat Tamatar Chaat Bedmi Puri Jalebi',
        'Agra Petha Mathura Peda',
        'Banarasi Paan Thandai Uttar Pradesh',
      ],
      'Natural Beauty': [
        'Triveni Sangam Ganga Yamuna Prayagraj',
        'Dudhwa National Park Lakhimpur Kheri Uttar Pradesh',
        'Chandra Prabha Wildlife Sanctuary Vindhya waterfalls UP',
        'Chambal River Sanctuary Uttar Pradesh Saryu Ayodhya',
      ],
    },
  },
  {
    stateId: 'UK',
    stateName: 'Uttarakhand',
    excludeKeywords: ['himachal', 'shimla', 'manali', 'spiti', 'kashmir', 'ladakh', 'uttar pradesh'],
    queries: {
      'Historical Heritage': [
        'Kedarnath Temple Uttarakhand Himalaya',
        'Badrinath Temple Uttarakhand',
        'Jageshwar Temples Almora Uttarakhand',
        'Har Ki Pauri Haridwar Rishikesh Lakshman Jhula',
      ],
      Culture: [
        'Aipan folk art Kumaon Uttarakhand',
        'Chholiya folk dance Uttarakhand',
        'Garhwali Kumaoni cultural folk music',
        'Bhotiya wool craft Uttarakhand',
      ],
      'Traditional Dresses': [
        'Pichora Kumaoni traditional attire Uttarakhand',
        'Garhwali traditional dress Nathuli nose ring',
        'Uttarakhand Pahari Topi cap',
        'Kumaoni bride traditional costume Uttarakhand',
      ],
      Festivals: [
        'Haridwar Kumbh Mela Ganga Aarti',
        'Nanda Devi Raj Jat Yatra Uttarakhand',
        'Kumaoni Holi Harela Phool Dei Uttarakhand',
        'Devidhura Bagwal stone festival Uttarakhand',
      ],
      Food: [
        'Bal Mithai Almora Uttarakhand sweet',
        'Garhwali Kumaoni thali Kafuli Bhatt ki Churkani',
        'Singori Uttarakhand sweet Kumaoni Raita',
        'Mandua ki Roti Aloo ke Gutke Uttarakhand',
      ],
      'Natural Beauty': [
        'Valley of Flowers National Park Uttarakhand',
        'Nainital Lake Naini Uttarakhand',
        'Jim Corbett National Park Auli Nanda Devi peak',
        'Tungnath Chopta Tehri Lake Bhagirathi Uttarakhand',
      ],
    },
  },
  {
    stateId: 'HP',
    stateName: 'Himachal Pradesh',
    excludeKeywords: ['uttarakhand', 'ladakh', 'leh', 'pangong', 'kashmir', 'sikkim'],
    queries: {
      'Historical Heritage': [
        'Tabo Monastery Spiti Key Monastery Himachal',
        'Hadimba Devi Temple Manali Himachal',
        'Kangra Fort Masroor Rock Cut Temple Himachal',
        'Viceregal Lodge Shimla Christ Church Ridge',
      ],
      Culture: [
        'Nati folk dance Kullu Himachal Pradesh',
        'Kangra miniature painting Chamba Rumal',
        'Thangka Buddhist scroll painting Spiti Kinnaur',
        'Himachali wood carving Kinnaur architecture',
      ],
      'Traditional Dresses': [
        'Kullu Topi Himachali cap',
        'Kullu shawl Kinnauri shawl handloom',
        'Himachali traditional Chola Pattu attire',
        'Chamba Gaddi traditional dress Himachal',
      ],
      Festivals: [
        'Kullu Dussehra Rath Yatra Himachal',
        'Minjar Fair Chamba Shimla Summer Festival',
        'Losar Spiti Valley mask dance Cham Himachal',
        'Lavi Fair Rampur Renuka Fair Himachal',
      ],
      Food: [
        'Himachali Dham Kangri Dham feast',
        'Siddu steamed bread Himachal Pradesh',
        'Chana Madra Kullu Trout Mittha Himachal',
        'Thukpa Tibetan food McLeodGanj Dharamshala',
      ],
      'Natural Beauty': [
        'Spiti Valley Chandra Taal Lake Himachal Pradesh',
        'Rohtang Pass Solang Valley Manali snow',
        'Khajjiar Dalhousie Great Himalayan National Park',
        'Kinnaur Sangla Valley Beas River Parvati Valley',
      ],
    },
  },
  {
    stateId: 'HR',
    stateName: 'Haryana',
    excludeKeywords: ['punjab', 'golden temple', 'amritsar', 'rajasthan', 'delhi'],
    queries: {
      'Historical Heritage': [
        'Brahma Sarovar Kurukshetra Haryana',
        'Yadavindra Gardens Pinjore Haryana',
        'Rakhigarhi Indus Valley site Haryana',
        'Sheikh Chilli Tomb Thanesar Ibrahim Lodi Panipat',
      ],
      Culture: [
        'Surajkund International Crafts Mela Faridabad Haryana',
        'Phag Dhamal Haryanvi folk dance',
        'Panipat handloom durrie weaving Haryana',
        'Saang Swang folk theatre Haryana',
      ],
      'Traditional Dresses': [
        'Haryanvi Daaman Kurti Chunder traditional dress',
        'Haryanvi Dhoti Kurta Paggar turban',
        'Panipat handloom textiles Haryana',
        'Haryana traditional village women jewelry Hansli',
      ],
      Festivals: [
        'International Gita Mahotsav Kurukshetra Haryana',
        'Surajkund Mela Haryana crafts festival',
        'Pinjore Heritage Festival Teej Haryana',
        'Gugga Naumi Sanjhi festival Haryana',
      ],
      Food: [
        'Bajre ki Khichdi Kadhi Pakora Haryana',
        'Kachri ki Chutney Besan Masala Roti Haryana',
        'Ghevar Gohana Jalebi Haryana sweet',
        'Churma Lassi Haryanvi thali',
      ],
      'Natural Beauty': [
        'Sultanpur National Park Bird Sanctuary Haryana',
        'Morni Hills Tikkar Taal Panchkula Haryana',
        'Damdama Lake Aravalli Hills Gurugram Haryana',
        'Kalesar National Park Yamunanagar Haryana',
      ],
    },
  },
  {
    stateId: 'GJ',
    stateName: 'Gujarat',
    excludeKeywords: ['rajasthan', 'jaipur', 'jodhpur', 'udaipur', 'jaisalmer', 'maharashtra'],
    queries: {
      'Historical Heritage': [
        'Rani ki Vav Patan Gujarat',
        'Sun Temple Modhera Gujarat',
        'Statue of Unity Kevadia Somnath Temple Gujarat',
        'Dwarkadhish Temple Champaner Pavagadh Adalaj Stepwell',
      ],
      Culture: [
        'Rann Utsav Kutch Bhunga mud houses Gujarat',
        'Rogan art Kutch Gujarat Mata ni Pachedi',
        'Pithora tribal painting Sankheda wooden lacquerware',
        'Bandhani tie dye artisans Jamnagar Bhuj',
      ],
      'Traditional Dresses': [
        'Patan Patola double ikat silk saree Gujarat',
        'Chaniya Choli Gujarati Navratri attire',
        'Gujarati Kediyu Chorno men traditional',
        'Kutchi embroidery Rabari textile mirror work',
      ],
      Festivals: [
        'Navratri Garba Dandiya Raas Gujarat',
        'International Kite Festival Uttarayan Ahmedabad Gujarat',
        'Rann Utsav White Rann festival Kutch',
        'Modhera Dance Festival Tarnetar Fair Gujarat',
      ],
      Food: [
        'Gujarati Thali Khaman Dhokla',
        'Undhiyu Jalebi Fafda Gujarat',
        'Khandvi Thepla Dabeli Kutchi',
        'Basundi Shrikhand Surti Ghari Gujarat',
      ],
      'Natural Beauty': [
        'Great Rann of Kutch white salt desert Gujarat',
        'Gir National Park Asiatic Lion Gujarat',
        'Saputara Hill Station Dang forest Gujarat',
        'Marine National Park Jamnagar Shivrajpur Beach Nalsarovar',
      ],
    },
  },
  {
    stateId: 'MH',
    stateName: 'Maharashtra',
    excludeKeywords: ['goa', 'gujarat', 'karnataka', 'madhya pradesh', 'rajasthan'],
    queries: {
      'Historical Heritage': [
        'Ajanta Caves Ellora Kailasa Temple Maharashtra',
        'Gateway of India Mumbai Elephanta Caves',
        'Raigad Fort Pratapgad Sinhagad Shivneri Maharashtra',
        'Chhatrapati Shivaji Terminus Shaniwar Wada Bibi Ka Maqbara',
      ],
      Culture: [
        'Warli tribal painting Maharashtra',
        'Lavani Tamasha folk dance Maharashtra',
        'Kolhapuri Chappal Sawantwadi wooden toys',
        'Dhol Tasha Lezim Pathak Pune Maharashtra',
      ],
      'Traditional Dresses': [
        'Paithani silk saree Yeola Maharashtra',
        'Nauvari saree Marathi traditional woman',
        'Marathi Pheta turban Dhoti Kurta traditional',
        'Kolhapuri Saaj jewelry Himroo shawl Aurangabad',
      ],
      Festivals: [
        'Ganesh Chaturthi Ganpati immersion Mumbai Pune',
        'Gudi Padwa Maharashtra New Year',
        'Pandharpur Wari Ashadhi Ekadashi',
        'Ellora Ajanta Festival Narali Purnima',
      ],
      Food: [
        'Vada Pav Misal Pav Mumbai Maharashtra',
        'Puran Poli Ukdiche Modak Maharashtra',
        'Pav Bhaji Sabudana Khichdi Thalipeeth',
        'Kolhapuri Thali Solkadhi Malvani fish curry',
      ],
      'Natural Beauty': [
        'Kaas Plateau Valley of Flowers Satara Maharashtra',
        'Lonar Crater Lake Tadoba National Park Maharashtra',
        'Sahyadri Western Ghats Mahabaleshwar Matheran waterfalls',
        'Tarkarli Beach Konkan coast Ratnagiri Maharashtra',
      ],
    },
  },
  {
    stateId: 'GA',
    stateName: 'Goa',
    excludeKeywords: ['maharashtra', 'mumbai', 'kerala', 'karnataka', 'pondicherry', 'puducherry'],
    queries: {
      'Historical Heritage': [
        'Basilica of Bom Jesus Old Goa',
        'Fort Aguada Chapora Fort Goa',
        'Se Cathedral Church Old Goa',
        'Shri Mangueshi Temple Shanta Durga Temple Goa',
      ],
      Culture: [
        'Fontainhas Latin Quarter Panaji Goa',
        'Azulejos Portuguese tiles Goa Kunbi dance',
        'Goan Mario Miranda terracotta pottery',
        'Dekhni Fugdi Mando Goan cultural dance',
      ],
      'Traditional Dresses': [
        'Kunbi saree Goa traditional tribal drape',
        'Goan Catholic wedding festive attire Kashti',
        'Goa traditional fisherfolk attire',
        'Navvari Goan temple festival saree',
      ],
      Festivals: [
        'Goa Carnival parade Panaji',
        'Shigmo festival Goa spring parade',
        'Sao Joao festival Goa',
        'Feast of St Francis Xavier Old Goa',
      ],
      Food: [
        'Goan Fish Curry Rice Thali',
        'Goan Vindaloo Xacuti Pork Sorpotel',
        'Bebinca Goan layered dessert',
        'Goan Poi bread Chorizo seafood',
      ],
      'Natural Beauty': [
        'Dudhsagar Falls Goa',
        'Palolem Beach Vagator Beach Goa',
        'Salim Ali Bird Sanctuary Chorao Island Mandovi Goa',
        'Arambol Agonda Butterfly Beach Goa sunset',
      ],
    },
  },
  {
    stateId: 'MP',
    stateName: 'Madhya Pradesh',
    excludeKeywords: ['chhattisgarh', 'uttar pradesh', 'rajasthan', 'maharashtra', 'gujarat'],
    queries: {
      'Historical Heritage': [
        'Khajuraho Group of Monuments Madhya Pradesh',
        'Great Stupa Sanchi Madhya Pradesh',
        'Gwalior Fort Jahaz Mahal Mandu Orchha',
        'Bhimbetka Rock Shelters Mahakaleshwar Temple Ujjain',
      ],
      Culture: [
        'Gond tribal painting Madhya Pradesh',
        'Bagh block print Madhya Pradesh',
        'Matki dance Rai folk dance Bundelkhand MP',
        'Bhopali Zardozi Ujjain Panchkroshi craft',
      ],
      'Traditional Dresses': [
        'Chanderi silk saree Madhya Pradesh',
        'Maheshwari handloom saree Maheshwar MP',
        'Bagh print cotton textile Madhya Pradesh',
        'Bhil Gond tribal traditional attire MP',
      ],
      Festivals: [
        'Khajuraho Dance Festival temples',
        'Ujjain Simhastha Kumbh Mela',
        'Bhagoria Haat festival Madhya Pradesh',
        'Tansen Music Festival Gwalior Lokrang Bhopal',
      ],
      Food: [
        'Indori Poha Jalebi Madhya Pradesh',
        'Dal Bafla Malwa Madhya Pradesh',
        'Bhutte ka Kees Mawa Bati Bhopal',
        'Chhena Malpua Indori Namkeen Chaat',
      ],
      'Natural Beauty': [
        'Dhuandhar Falls Marble Rocks Bhedaghat Jabalpur',
        'Kanha National Park Bandhavgarh Tiger Madhya Pradesh',
        'Pachmarhi Satpura Hills Bee Falls MP',
        'Pench Panna Raneh Falls Ken Gharial Madhya Pradesh',
      ],
    },
  },
  {
    stateId: 'CG',
    stateName: 'Chhattisgarh',
    excludeKeywords: ['madhya pradesh', 'odisha', 'jharkhand', 'maharashtra', 'bihar'],
    queries: {
      'Historical Heritage': [
        'Laxman Temple Sirpur Chhattisgarh',
        'Bhoramdeo Temple Kawardha Chhattisgarh',
        'Danteshwari Temple Dantewada Bastar',
        'Ratanpur Mahamaya Temple Malhar Chhattisgarh',
      ],
      Culture: [
        'Bastar Dhokra bell metal craft Chhattisgarh',
        'Pandavani folk singing Teejan Bai Chhattisgarh',
        'Panthi Raut Nacha tribal dance Chhattisgarh',
        'Bastar wrought iron bamboo craft',
      ],
      'Traditional Dresses': [
        'Kosa silk saree Champa Chhattisgarh',
        'Bastar tribal traditional attire ornaments',
        'Lugda Polkha traditional dress Chhattisgarh',
        'Godna tattoo handloom textile Chhattisgarh',
      ],
      Festivals: [
        'Bastar Dussehra Jagdalpur Chhattisgarh',
        'Madai festival Bastar Chhattisgarh',
        'Rajim Kumbh Mela Hareli festival Chhattisgarh',
        'Chakradhar Samaroh Raigarh Sirpur Festival',
      ],
      Food: [
        'Chila Faraa Chhattisgarh traditional food',
        'Bafauri Muthia Dubki Kadhi Chhattisgarh',
        'Red ant chutney Bastar Chapda Dehrori',
        'Mahua laddoo Petha Chhattisgarh cuisine',
      ],
      'Natural Beauty': [
        'Chitrakote Falls Bastar Chhattisgarh',
        'Tirathgarh Waterfall Kanger Valley Chhattisgarh',
        'Barnawapara Mainpat hills Chhattisgarh',
        'Kutumsar Cave Hasdeo Indravati river Chhattisgarh',
      ],
    },
  },
  {
    stateId: 'BR',
    stateName: 'Bihar',
    excludeKeywords: ['jharkhand', 'uttar pradesh', 'west bengal', 'odisha', 'nepal'],
    queries: {
      'Historical Heritage': [
        'Mahabodhi Temple Bodh Gaya Bihar',
        'Nalanda University Ruins Bihar',
        'Sher Shah Suri Tomb Sasaram Golghar Patna',
        'Vikramshila Barabar Caves Rajgir Vishwa Shanti Stupa',
      ],
      Culture: [
        'Madhubani Mithila painting Bihar',
        'Sikki grass craft Manjusha art Bhagalpur',
        'Jat Jatin Bidesiya folk culture Bihar',
        'Tikuli art Patna pottery Bihar',
      ],
      'Traditional Dresses': [
        'Bhagalpuri Tussar silk saree Bihar',
        'Madhubani handpainted silk saree Mithila',
        'Bihar Dhoti Kurta Gamchha Mithila Paag turban',
        'Sujani embroidery Bihar textile',
      ],
      Festivals: [
        'Chhath Puja festival Bihar river ghats',
        'Sonepur Cattle Fair Harihar Kshetra Bihar',
        'Rajgir Mahotsav Pitrapaksha Gaya',
        'Sama Chakeva Bihula festival Bihar',
      ],
      Food: [
        'Litti Chokha Bihar',
        'Thekua Chhath Puja Silao Khaja Bihar',
        'Sattu Paratha Dal Pitha Bihari food',
        'Tilkut Gaya Makhana Kheer Bihar',
      ],
      'Natural Beauty': [
        'Valmiki National Park Bihar Gandak river',
        'Kakolat Waterfall Nawada Bihar',
        'Kanwar Lake Bird Sanctuary Begusarai Bihar',
        'Kaimur Hills Telhar Kund Waterfall Bihar',
      ],
    },
  },
  {
    stateId: 'OD',
    stateName: 'Odisha',
    excludeKeywords: ['west bengal', 'kolkata', 'bihar', 'andhra', 'chhattisgarh'],
    queries: {
      'Historical Heritage': [
        'Konark Sun Temple stone wheel Odisha',
        'Jagannath Temple Puri Odisha',
        'Lingaraj Temple Bhubaneswar Rajarani Temple',
        'Udayagiri Khandagiri Caves Dhauli Shanti Stupa Odisha',
      ],
      Culture: [
        'Odissi classical dance Odisha',
        'Pattachitra Raghurajpur Odisha painting',
        'Gotipua dance Konark sand art Puri',
        'Cuttack Silver Filigree Tarakasi',
      ],
      'Traditional Dresses': [
        'Sambalpuri Ikat silk saree Odisha',
        'Bomkai Khandua Berhampuri Patta saree Odisha',
        'Pipli Applique craft Odisha handloom',
        'Odia Dhoti Kurta Gamucha traditional',
      ],
      Festivals: [
        'Puri Rath Yatra Jagannath chariot Odisha',
        'Konark Dance Festival Odisha',
        'Dhanu Yatra Bargarh Bali Yatra Cuttack',
        'Raja Parba Nuakhai Boita Bandana Odisha',
      ],
      Food: [
        'Pakhala Bhata Odisha meal',
        'Chhena Poda Pahala Rasagola Odisha',
        'Dalma Puri Khaja Mahaprasad Odisha',
        'Dahi Bara Aloo Dum Cuttack Manda Pitha',
      ],
      'Natural Beauty': [
        'Chilika Lake Irrawaddy dolphin Nalabana Odisha',
        'Simlipal National Park Barehipani Waterfall Odisha',
        'Bhitarkanika Mangroves Gahirmatha Olive Ridley',
        'Puri Beach Chandipur Golden Beach Daringbadi Odisha',
      ],
    },
  },
  {
    stateId: 'WB',
    stateName: 'West Bengal',
    excludeKeywords: ['odisha', 'puri', 'konark', 'assam', 'bihar', 'bangladesh', 'dhaka'],
    queries: {
      'Historical Heritage': [
        'Victoria Memorial Hall Kolkata',
        'Howrah Bridge Dakshineswar Kali Temple Belur Math',
        'Bishnupur Terracotta Temples Bankura West Bengal',
        'Hazarduari Palace Murshidabad Adina Mosque Gaur',
      ],
      Culture: [
        'Purulia Chhau mask dance West Bengal',
        'Baul folk singers Santiniketan West Bengal',
        'Kumartuli clay Durga idol making Kolkata',
        'Kalighat Patachitra Bankura Terracotta horse',
      ],
      'Traditional Dresses': [
        'Baluchari saree Tant saree West Bengal',
        'Garad Jamdani Dhakai Murshidabad silk saree Kolkata',
        'Bengali Dhoti Panjabi Kurta traditional',
        'Kantha stitch embroidery Santiniketan',
      ],
      Festivals: [
        'Durga Puja Kolkata pandal idol',
        'Poush Mela Santiniketan Basanta Utsav',
        'Kali Puja Ganga Sagar Mela West Bengal',
        'Charak Puja Rash Mela Bishnupur',
      ],
      Food: [
        'Rosogolla Mishti Doi Sandesh Bengali sweets',
        'Shorshe Ilish Hilsa Bengali fish curry',
        'Kolkata Kathi Roll Biryani Kosha Mangsho',
        'Luchi Alur Dom Puchka West Bengal',
      ],
      'Natural Beauty': [
        'Sundarbans National Park Royal Bengal Tiger mangrove',
        'Darjeeling Himalayan tea gardens Kanchenjunga view',
        'Sandakphu Singalila Ridge Dooars Gorumara',
        'Mandarmani Digha Hooghly River West Bengal',
      ],
    },
  },
  {
    stateId: 'JH',
    stateName: 'Jharkhand',
    excludeKeywords: ['bihar', 'west bengal', 'odisha', 'chhattisgarh'],
    queries: {
      'Historical Heritage': [
        'Baidyanath Dham Deoghar Temple Jharkhand',
        'Maluti Terracotta Temples Dumka Jharkhand',
        'Jagannath Temple Ranchi Sun Temple Bundu',
        'Palamu Fort Rajrappa Chhinnamasta Temple Jharkhand',
      ],
      Culture: [
        'Seraikela Chhau dance mask Jharkhand',
        'Sohrai Khovar tribal wall painting Hazaribagh',
        'Santhal tribal music dance drums Jharkhand',
        'Jharkhand Dokra wood craft bamboo',
      ],
      'Traditional Dresses': [
        'Kuchai Tussar silk Jharkhand handloom',
        'Santhal Parhan Panchi traditional tribal saree',
        'Jharkhand tribal silver ornaments traditional attire',
        'Bhagwan dhoti gamchha Jharkhand',
      ],
      Festivals: [
        'Sarhul festival tribal Jharkhand',
        'Karam Puja Tusu Parab Jharkhand',
        'Shravani Mela Deoghar Jharkhand',
        'Jitiya Sohrai festival Jharkhand',
      ],
      Food: [
        'Dhuska Ghugni Jharkhand food',
        'Chhilka Roti Pittha Tilkut Jharkhand',
        'Handia Bamboo Shoot Rugra Mushroom Jharkhand',
        'Arsa Pitha Malpua Thekua Jharkhand',
      ],
      'Natural Beauty': [
        'Hundru Falls Dassam Falls Ranchi Jharkhand',
        'Betla National Park Palamu Jharkhand',
        'Netarhat hills Patratu Valley Jharkhand',
        'Jonha Falls Lodh Falls Parasnath Hill Jharkhand',
      ],
    },
  },
  {
    stateId: 'AS',
    stateName: 'Assam',
    excludeKeywords: ['meghalaya', 'arunachal', 'nagaland', 'manipur', 'mizoram', 'tripura', 'sikkim'],
    queries: {
      'Historical Heritage': [
        'Kamakhya Temple Guwahati Assam',
        'Rang Ghar Talatal Ghar Sivasagar Ahom Assam',
        'Umananda Temple Brahmaputra Sivasagar Sivadol',
        'Agnigarh Tezpur Hajo Poa Mecca Assam',
      ],
      Culture: [
        'Sattriya classical dance Majuli Assam',
        'Bihu folk dance Pepa horn Gogona Assam',
        'Majuli Mukha mask making Satra Assam',
        'Jaapi bamboo hat Assam Gamosa',
      ],
      'Traditional Dresses': [
        'Muga silk Mekhela Chador Assam',
        'Pat silk Eri silk Assamese Mekhela Sador',
        'Assamese Gamosa red white handloom',
        'Mising Bodo Dokhona traditional attire Assam',
      ],
      Festivals: [
        'Rongali Bohag Bihu festival Assam',
        'Ambubachi Mela Kamakhya Assam',
        'Majuli Raas Mahotsav Ali Aye Ligang',
        'Jonbeel Mela Bwisagu Assam',
      ],
      Food: [
        'Assamese Thali Masor Tenga fish curry',
        'Khaar Duck curry Joha rice Assam',
        'Pitha Laru Jolpan Bihu sweets Assam',
        'Assam black tea garden orthodox',
      ],
      'Natural Beauty': [
        'Kaziranga National Park One Horned Rhinoceros Assam',
        'Majuli River Island Brahmaputra Assam sunset',
        'Manas National Park Haflong Lake Assam',
        'Dibru Saikhowa Pobitora tea estates Jorhat Assam',
      ],
    },
  },
  {
    stateId: 'SK',
    stateName: 'Sikkim',
    excludeKeywords: ['darjeeling', 'west bengal', 'arunachal', 'ladakh', 'himachal', 'bhutan', 'nepal'],
    queries: {
      'Historical Heritage': [
        'Rumtek Monastery Gangtok Sikkim',
        'Pemayangtse Monastery Rabdentse Ruins Pelling Sikkim',
        'Tashiding Monastery Do Drul Chorten Gangtok',
        'Enchey Monastery Dubdi Monastery Yuksom Sikkim',
      ],
      Culture: [
        'Lepcha Bhutia cultural dance Sikkim',
        'Singhi Chham Snow Lion Cham dance Sikkim',
        'Buddhist prayer wheels Mani walls Gangtok Sikkim',
        'Sikkim Temi tea handloom Lepcha weaving',
      ],
      'Traditional Dresses': [
        'Bhutia Bakhu Kho traditional dress Sikkim',
        'Lepcha traditional attire Dumvum Dumdyam Sikkim',
        'Pangden colourful striped apron Sikkim',
        'Sikkimese traditional jewelry headpiece',
      ],
      Festivals: [
        'Pang Lhabsol Saga Dawa festival Sikkim',
        'Losoong Namsoong Chaam mask dance Sikkim',
        'Bumchu festival Tashiding Losar Gangtok',
        'Sikkim International Flower Festival',
      ],
      Food: [
        'Sikkimese Momos Thukpa Gangtok',
        'Sel Roti Gundruk Sinki Sikkim food',
        'Phagshapa Sha Phaley Chhurpi Sikkim',
        'Kinema Tongba bamboo beer Sikkim',
      ],
      'Natural Beauty': [
        'Gurudongmar Lake North Sikkim',
        'Tsomgo Changu Lake Nathu La Pass Sikkim',
        'Khangchendzonga Kangchenjunga peaks Pelling Sikkim',
        'Yumthang Valley Rhododendrons Teesta River Sikkim',
      ],
    },
  },
  {
    stateId: 'AR',
    stateName: 'Arunachal Pradesh',
    excludeKeywords: ['sikkim', 'assam', 'meghalaya', 'nagaland', 'tibet', 'bhutan'],
    queries: {
      'Historical Heritage': [
        'Tawang Monastery Galden Namgey Lhatse Arunachal',
        'Ita Fort Itanagar Golden Pagoda Namsai Arunachal',
        'Malinithan Bhismaknagar Parashuram Kund Arunachal',
        'Urgelling Monastery Jaswant Garh Tawang',
      ],
      Culture: [
        'Apatani tribe Ziro Arunachal Pradesh',
        'Aji Lhamu Monpa Cham dance Tawang',
        'Nishi Adi Monpa cane bamboo crafts Arunachal',
        'Yak dance Lion and Peacock dance Arunachal',
      ],
      'Traditional Dresses': [
        'Monpa traditional woolen dress Tawang Arunachal',
        'Apatani woven Gale shawl Arunachal',
        'Adi Nyishi traditional tribal attire beads hornbill',
        'Mishmi Sherdukpen handloom Arunachal Pradesh',
      ],
      Festivals: [
        'Torgya festival Tawang Monastery Arunachal',
        'Ziro Festival of Music Dree festival Apatani',
        'Losar Tawang Solung festival Adi Siang',
        'Reh Mopin Nyokum Arunachal festival',
      ],
      Food: [
        'Thukpa Zan Khura butter tea Tawang',
        'Bamboo shoot pork Lukter Arunachal',
        'Apong rice beer Pika Pila Apatani food',
        'Marua Momos Tawang Arunachal Pradesh',
      ],
      'Natural Beauty': [
        'Sela Pass Bum La Madhuri Sangetsar Lake Tawang',
        'Ziro Valley pine paddy fields Arunachal',
        'Namdapha National Park Siang River Mechuka Valley',
        'Nuranang Jang Falls Gorichen peak Arunachal',
      ],
    },
  },
  {
    stateId: 'ML',
    stateName: 'Meghalaya',
    excludeKeywords: ['assam', 'nagaland', 'mizoram', 'arunachal', 'manipur'],
    queries: {
      'Historical Heritage': [
        'Nartiang Monoliths Jaintia Hills Meghalaya',
        'Mawphlang Sacred Grove Khasi Meghalaya',
        'David Scott Trail Kiang Nangbah Shillong heritage',
        'All Saints Cathedral Don Bosco Museum Shillong',
      ],
      Culture: [
        'Khasi Garo bamboo weaving basketry Meghalaya',
        'Nongkrem folk dance Khasi Meghalaya',
        'Shillong rock music archery Teer Meghalaya',
        'Living root engineering Khasi tribe',
      ],
      'Traditional Dresses': [
        'Jainsem Dhara Khasi traditional women attire Meghalaya',
        'Jymphong Khasi men traditional waistcoat',
        'Garo Dakmanda traditional handloom Meghalaya',
        'Ryndia Eri silk Meghalaya weave',
      ],
      Festivals: [
        'Wangala Hundred Drums Garo festival Meghalaya',
        'Shad Suk Mynsiem Nongkrem dance festival Khasi',
        'Behdienkhlam Jaintia festival Meghalaya',
        'Cherry Blossom Festival Shillong Meghalaya',
      ],
      Food: [
        'Jadoh Khasi red rice pork Meghalaya',
        'Dohneiiong Tungrymbai Pumaloi Meghalaya food',
        'Sohra Lakadong turmeric tea Meghalaya',
        'Nakham Bitchi Garo cuisine Meghalaya',
      ],
      'Natural Beauty': [
        'Double Decker Living Root Bridge Nongriat Cherrapunji',
        'Nohkalikai Falls Seven Sisters Falls Sohra Meghalaya',
        'Umngot River Dawki crystal water Meghalaya',
        'Umiam Lake Laitlum Canyon Mawlynnong Meghalaya',
      ],
    },
  },
  {
    stateId: 'NL',
    stateName: 'Nagaland',
    excludeKeywords: ['manipur', 'mizoram', 'meghalaya', 'assam', 'arunachal'],
    queries: {
      'Historical Heritage': [
        'Kisama Heritage Village Kohima Nagaland',
        'Kohima War Cemetery World War II Nagaland',
        'Kachari Ruins Dimapur Nagaland',
        'Khonoma Green Village Morung Nagaland',
      ],
      Culture: [
        'Naga warrior dance Morung wood carving Nagaland',
        'Angami Ao Konyak Naga tribe culture',
        'Naga bamboo basketry spear shield craft',
        'Log drum Konyak Mon Nagaland',
      ],
      'Traditional Dresses': [
        'Naga traditional shawl Ao Chakhesang',
        'Angami Naga traditional warrior attire',
        'Konyak Naga beaded necklace headgear',
        'Rattans cane hat hornbill feather Nagaland',
      ],
      Festivals: [
        'Hornbill Festival Kisama Kohima Nagaland',
        'Sekrenyi Angami Moatsu Ao festival Nagaland',
        'Aoling festival Konyak Mon Nagaland',
        'Tuluni Tokhu Emong Nagaland festival',
      ],
      Food: [
        'Naga smoked pork Axone bamboo shoot',
        'Raja Mircha Bhut Jolokia Naga curry',
        'Anishi smoked pork Zutho rice beer Nagaland',
        'Galho Naga khichdi boiled pork',
      ],
      'Natural Beauty': [
        'Dzukou Valley Nagaland',
        'Mount Japfu Kohima Pfutsero Nagaland',
        'Doyang River Amur Falcon Shilloi Lake Nagaland',
        'Intanki National Park Triple Falls Dimapur',
      ],
    },
  },
  {
    stateId: 'MN',
    stateName: 'Manipur',
    excludeKeywords: ['nagaland', 'mizoram', 'assam', 'tripura', 'meghalaya'],
    queries: {
      'Historical Heritage': [
        'Kangla Fort Imphal Manipur',
        'INA Memorial Moirang Manipur',
        'Shree Govindajee Temple Imphal Manipur',
        'Khongjom War Memorial Andro Heritage Village Manipur',
      ],
      Culture: [
        'Manipuri classical dance Raas Leela',
        'Thang Ta martial art Manipur',
        'Ima Keithel Women Market Imphal Manipur',
        'Pung Cholom drum dance Longpi black pottery',
      ],
      'Traditional Dresses': [
        'Potloi Kumil Manipuri classical bride costume',
        'Phanek Innaphi Manipuri traditional saree',
        'Moirang Phee Wangkhei Phee handloom Manipur',
        'Meitei Dhoti Koyet turban traditional',
      ],
      Festivals: [
        'Sangai Festival Manipur',
        'Lai Haraoba Yaoshang Holi Manipur',
        'Ningol Chakouba Kang Rath Yatra Imphal',
        'Kut festival Shirui Lily festival Ukhrul',
      ],
      Food: [
        'Eromba Kangshoi Singju Manipur cuisine',
        'Chak Hao black rice kheer Manipur',
        'Ngari fermented fish Manipuri thali',
        'Chamthong Ooti Manipuri food',
      ],
      'Natural Beauty': [
        'Loktak Lake Phumdis Keibul Lamjao National Park Manipur',
        'Sangai Brow-antlered Deer Manipur',
        'Shirui Kashong Peak Ukhrul Dzukou Manipur',
        'Barak Waterfall Tamenglong Koubru hills',
      ],
    },
  },
  {
    stateId: 'MZ',
    stateName: 'Mizoram',
    excludeKeywords: ['manipur', 'nagaland', 'tripura', 'meghalaya', 'assam'],
    queries: {
      'Historical Heritage': [
        'Solomon Temple Aizawl Mizoram',
        'Sibuta Lung Tomb of Vanhimailian Mizoram',
        'Kawtchhuah Ropui Vangchhia heritage Mizoram',
        'Falkawn Mizo Village Mizoram State Museum',
      ],
      Culture: [
        'Cheraw bamboo dance Mizoram',
        'Khuallam Chheihlam Mizo folk dance',
        'Mizo bamboo hat Khumbeu cane craft',
        'Aizawl traditional Mizo music guitar choir',
      ],
      'Traditional Dresses': [
        'Puanchei Kawrchei Mizo traditional dress',
        'Puan Laisui Mizo handloom weaving',
        'Vakiria Mizo traditional bamboo feather headdress',
        'Pawndum Mizo traditional shawl',
      ],
      Festivals: [
        'Chapchar Kut festival Mizoram',
        'Mim Kut Pawl Kut Anthurium festival Mizoram',
        'Thalfavang Kut Aizawl Mizoram',
        'Christmas New Year Aizawl Mizoram',
      ],
      Food: [
        'Bai Mizo vegetable bamboo shoot stew',
        'Sawhchiar Vawksa Rep smoked pork Mizoram',
        'Sanpiau Mizo rice porridge Koat Pitha',
        'Mizo fermented soybean Bekang Chhum Han',
      ],
      'Natural Beauty': [
        'Phawngpui Blue Mountain National Park Mizoram',
        'Vantawng Falls Serchhip Mizoram',
        'Reiek Tlang Tam Dil Lake Mizoram',
        'Murlen National Park Dampa Tiger Reserve Mizoram',
      ],
    },
  },
  {
    stateId: 'TR',
    stateName: 'Tripura',
    excludeKeywords: ['assam', 'mizoram', 'manipur', 'meghalaya', 'west bengal', 'bangladesh'],
    queries: {
      'Historical Heritage': [
        'Neermahal Water Palace Rudrasagar Tripura',
        'Ujjayanta Palace Agartala Tripura',
        'Unakoti rock carvings Kailashahar Tripura',
        'Tripura Sundari Temple Matabari Chabimura',
      ],
      Culture: [
        'Hojagiri Reang dance Tripura',
        'Garia Bizu folk dance Tripura',
        'Tripura bamboo cane craft tribal hut',
        'Tripuri Chakma Jamatia cultural music',
      ],
      'Traditional Dresses': [
        'Rignai Risa Tripura traditional handloom',
        'Rikutu Gamcha Tripuri men attire',
        'Tripura tribal silver coin necklace Rangbaw',
        'Pachra Risa Reang attire Tripura',
      ],
      Festivals: [
        'Kharchi Puja Fourteen Gods Agartala Tripura',
        'Garia Puja Ker Puja Tripura',
        'Ashokastami Unakoti Mela Tripura',
        'Neermahal Water Festival Orange Tourism Jampui',
      ],
      Food: [
        'Mui Borok Gudok Berma Tripura food',
        'Chakhwi bamboo shoot Bangui rice Tripura',
        'Wahan Mosdeng Wahan Tripuri pork dish',
        'Awan Bangwi Queen Pineapple Tripura',
      ],
      'Natural Beauty': [
        'Dumboor Lake Sepahijala Wildlife Sanctuary Tripura',
        'Jampui Hills Tripura sunrise orange valley',
        'Clouded Leopard Trishna Wildlife Sanctuary',
        'Rudrasagar Lake Gomati River Tripura',
      ],
    },
  },
  {
    stateId: 'DL',
    stateName: 'Delhi',
    excludeKeywords: ['agra', 'taj mahal', 'varanasi', 'jaipur', 'haryana', 'uttar pradesh'],
    queries: {
      'Historical Heritage': [
        'Red Fort Lal Qila Delhi',
        'Qutub Minar Mehrauli Delhi',
        'Humayun Tomb New Delhi India Gate',
        'Jama Masjid Akshardham Lotus Temple Old Delhi',
      ],
      Culture: [
        'Chandni Chowk Dilli Haat Delhi crafts',
        'Hazrat Nizamuddin Dargah Qawwali Delhi',
        'Hauz Khas Mehrauli architecture Delhi',
        'Rashtrapati Bhavan Connaught Place New Delhi',
      ],
      'Traditional Dresses': [
        'Nehru Jacket Kurta New Delhi traditional',
        'Anarkali suit Zardozi Chandni Chowk bridal',
        'Old Delhi Mughal embroidered Sherwani',
        'Delhi ethnic handloom weavers',
      ],
      Festivals: [
        'Republic Day Parade Kartavya Path New Delhi',
        'Phool Walon Ki Sair Mehrauli Delhi',
        'Qutub Festival Jashn e Rekhta Delhi',
        'Ramlila Maidan Dussehra Surajkund Delhi Diwali',
      ],
      Food: [
        'Old Delhi Chole Bhature Paranthe Wali Gali',
        'Dilli ki Chaat Golgappe Aloo Tikki',
        'Karim Jama Masjid Nihari Mughlai Kebab Delhi',
        'Daulat ki Chaat Jalebi Old Delhi',
      ],
      'Natural Beauty': [
        'Lodhi Gardens New Delhi',
        'Yamuna Ghat Okhla Bird Sanctuary Delhi',
        'Sunder Nursery Garden of Five Senses Delhi',
        'Aravalli Biodiversity Park Sanjay Van Delhi',
      ],
    },
  },
  {
    stateId: 'JK',
    stateName: 'Jammu and Kashmir',
    excludeKeywords: ['ladakh', 'leh', 'pangong', 'nubra', 'kargil', 'himachal', 'uttarakhand'],
    queries: {
      'Historical Heritage': [
        'Martand Sun Temple Anantnag Kashmir',
        'Vaishno Devi Katra Jammu Temple',
        'Pari Mahal Shankaracharya Temple Srinagar',
        'Shalimar Bagh Nishat Bagh Mughal Gardens Srinagar',
      ],
      Culture: [
        'Shikara wooden boat craftsmen Dal Lake Srinagar',
        'Kashmiri walnut wood carving papier mache',
        'Rouff folk dance Santoor Rabab music Kashmir',
        'Kashmiri carpet hand knotted weaving Srinagar',
      ],
      'Traditional Dresses': [
        'Kashmiri Pheran Karakul cap traditional',
        'Kashmiri Pashmina Shawl Kani weave Sozni',
        'Kasaba traditional Kashmiri bride headdress jewelry',
        'Dogri traditional attire Jammu',
      ],
      Festivals: [
        'Indira Gandhi Memorial Tulip Festival Srinagar',
        'Amarnath Yatra Vaishno Devi Navratri Katra',
        'Herath Shivratri Kashmir Eid Hazratbal',
        'Shikara Festival Dal Lake Kashmir',
      ],
      Food: [
        'Kashmiri Wazwan Rogan Josh Yakhni Gushtaba',
        'Kashmiri Kahwa saffron almond tea Samovar',
        'Nadru Yakhni Dum Aloo Kashmiri Rajma Chawal',
        'Kandur bakery Girda Sheer Chai Kashmir',
      ],
      'Natural Beauty': [
        'Dal Lake Houseboats Srinagar Kashmir',
        'Gulmarg meadows Gondola snow Kashmir',
        'Pahalgam Betaab Valley Sonamarg Kashmir',
        'Dachigam National Park Mansar Lake Jammu',
      ],
    },
  },
  {
    stateId: 'LA',
    stateName: 'Ladakh',
    excludeKeywords: ['srinagar', 'dal lake', 'gulmarg', 'pahalgam', 'jammu', 'vaishno devi', 'shimla'],
    queries: {
      'Historical Heritage': [
        'Thiksey Monastery Leh Ladakh',
        'Leh Palace Shanti Stupa Ladakh',
        'Diskit Monastery Nubra Valley Lamayuru Ladakh',
        'Hemis Monastery Alchi Monastery Ladakh',
      ],
      Culture: [
        'Ladakhi Buddhist monks prayer wheels Ladakh',
        'Shondol Royal Dance Ladakh',
        'Ladakhi apricot drying traditional mud village',
        'Kargil polo Pashmina Changpa nomads Ladakh',
      ],
      'Traditional Dresses': [
        'Perak turquoise headdress Ladakh traditional',
        'Ladakhi Goncha robe Skerag traditional',
        'Ladakhi Changpa woolen dress Pashmina',
        'Zanskar traditional Ladakhi attire',
      ],
      Festivals: [
        'Hemis Festival mask dance Cham Ladakh',
        'Ladakh Festival Leh Sindhu Darshan',
        'Losar Dosmoche Ladakh monastery festival',
        'Matho Nagrang Spituk Gustor Ladakh',
      ],
      Food: [
        'Ladakhi Thukpa Momos Skyu',
        'Gur Gur Chai butter tea Khambir Ladakh',
        'Chhurpi Chang barley beer Tingmo Ladakh',
        'Apricot jam Chuli Ladakhi meal',
      ],
      'Natural Beauty': [
        'Pangong Tso Lake Ladakh',
        'Nubra Valley Hunder sand dunes Bactrian camel Ladakh',
        'Tso Moriri Lake Khardung La Pass Ladakh',
        'Zanskar Valley Confluence Indus Zanskar Sangam Magnetic Hill',
      ],
    },
  },
  {
    stateId: 'CH',
    stateName: 'Chandigarh',
    excludeKeywords: ['amritsar', 'golden temple', 'shimla', 'kurukshetra', 'jaipur'],
    queries: {
      'Historical Heritage': [
        'Open Hand Monument Capitol Complex Chandigarh Le Corbusier',
        'Rock Garden Nek Chand Chandigarh',
        'Palace of Assembly Chandigarh Secretariat Le Corbusier',
        'Tower of Shadows Capitol Complex Chandigarh',
      ],
      Culture: [
        'Chandigarh Government Museum and Art Gallery',
        'Sector 17 Plaza Chandigarh architecture',
        'Nek Chand mosaic sculpture Rock Garden Chandigarh',
        'International Dolls Museum Chandigarh Tagore Theatre',
      ],
      'Traditional Dresses': [
        'Chandigarh Phulkari Punjabi Jutti craft',
        'Chandigarh Kurta Pyjama cultural fashion',
        'Punjabi Patiala ethnic boutique Chandigarh',
        'Chandigarh folk bhangra costume youth',
      ],
      Festivals: [
        'Zakir Hussain Rose Festival Chandigarh',
        'Chandigarh Carnival Chrysanthemum Show',
        'Baisakhi Sukhna Lake Chandigarh celebration',
        'Mango Festival Pinjore Chandigarh',
      ],
      Food: [
        'Chandigarh Amritsari Kulcha Chole Bhature',
        'Chandigarh street food Chaat Lassi Paneer Tikka',
        'Tandoori Chicken Dal Makhani Sector 17 Chandigarh',
        'Sarson da Saag Butter Naan Chandigarh',
      ],
      'Natural Beauty': [
        'Sukhna Lake Chandigarh',
        'Zakir Hussain Rose Garden Chandigarh',
        'Terraced Garden Leisure Valley Bougainvillea Chandigarh',
        'Shivalik range backdrop Chandigarh Lake',
      ],
    },
  },
  {
    stateId: 'PY',
    stateName: 'Puducherry',
    excludeKeywords: ['goa', 'chennai', 'madurai', 'thanjavur', 'kerala'],
    queries: {
      'Historical Heritage': [
        'Matrimandir Auroville Puducherry',
        'White Town French Quarter Pondicherry architecture',
        'Sri Aurobindo Ashram Pondicherry',
        'Basilica of the Sacred Heart of Jesus Pondicherry',
      ],
      Culture: [
        'Promenade Beach Gandhi Statue Pondicherry',
        'Pondicherry French colonial mustard yellow streets',
        'Arikamedu archaeological site Pondicherry terracotta',
        'Auroville handmade paper pottery craft',
      ],
      'Traditional Dresses': [
        'Pondicherry French Tamil silk cotton attire',
        'Auroville organic cotton clothing',
        'Karaikal Pondicherry traditional handloom saree',
        'Yanam Puducherry festival traditional attire',
      ],
      Festivals: [
        'Bastille Day Pondicherry celebration',
        'Masi Magam festival Pondicherry',
        'International Yoga Festival Puducherry',
        'Fete de Pondicherry Veerampattinam Car Festival',
      ],
      Food: [
        'Pondicherry French cafe croissant crepe coffee',
        'Pondicherry Franco Tamil seafood curry Bouillabaisse',
        'Karaikal Prawn Balchao Filter Coffee Pondicherry',
        'Wood-fired pizza bakery White Town Pondicherry',
      ],
      'Natural Beauty': [
        'Rock Beach Promenade Pondicherry Bay of Bengal',
        'Paradise Beach Chunnambar Backwaters Pondicherry',
        'Ousteri Lake Pitchavaram mangrove Puducherry',
        'Serenity Beach Auroville Beach sunrise Pondicherry',
      ],
    },
  },
  {
    stateId: 'AN',
    stateName: 'Andaman and Nicobar Islands',
    excludeKeywords: ['lakshadweep', 'goa', 'kerala', 'puducherry', 'maldives'],
    queries: {
      'Historical Heritage': [
        'Cellular Jail Port Blair Andaman',
        'Ross Island Netaji Subhas Chandra Bose Island ruins Andaman',
        'Chatham Saw Mill Viper Island Andaman',
        'Anthropological Museum Port Blair Andaman',
      ],
      Culture: [
        'Nicobarese tribal canoe outrigger Andaman Nicobar',
        'Andaman seashell craft pearl wood carving',
        'Nicobar coconut palm hut traditional',
        'Port Blair Samudrika Naval Marine heritage',
      ],
      'Traditional Dresses': [
        'Andaman island floral cotton coastal attire',
        'Nicobarese traditional sarong shell ornament',
        'Port Blair cultural festival traditional dance dress',
        'Andaman handmade shell jewelry craft',
      ],
      Festivals: [
        'Island Tourism Festival Port Blair Andaman',
        'Beach Festival Subhash Mela Andaman',
        'Block Mela Diglipur Andaman',
        'Mariamman Festival Port Blair Andaman',
      ],
      Food: [
        'Andaman lobster crab grilled seafood Port Blair',
        'Andaman coconut prawn curry fish fry',
        'Port Blair grilled red snapper mango',
        'Tropical coconut water banana Andaman cuisine',
      ],
      'Natural Beauty': [
        'Radhanagar Beach Havelock Swaraj Dweep Andaman',
        'Neil Island Laxmanpur Natural Bridge Andaman',
        'Baratang Limestone Caves Mangrove Andaman',
        'Elephant Beach Baratang Jolly Buoy coral reef Andaman',
      ],
    },
  },
  {
    stateId: 'LD',
    stateName: 'Lakshadweep',
    excludeKeywords: ['andaman', 'port blair', 'havelock', 'goa', 'maldives'],
    queries: {
      'Historical Heritage': [
        'Minicoy Lighthouse Lakshadweep',
        'Ujra Mosque Kavaratti Lakshadweep',
        'Minicoy Island Jahadhoni traditional boat Lakshadweep',
        'Andrott Kalpeni Lakshadweep heritage mosque',
      ],
      Culture: [
        'Kolkali Parichakali folk dance Lakshadweep',
        'Lava Dance Minicoy Island Lakshadweep',
        'Coir rope weaving coconut craft Lakshadweep',
        'Odams traditional wooden boat Minicoy Lakshadweep',
      ],
      'Traditional Dresses': [
        'Minicoy traditional dress Libaas Lakshadweep',
        'Kachi Thattam traditional coastal dress Lakshadweep',
        'Lungi headwear fishermen Kavaratti Lakshadweep',
        'Minicoy dance costume colorful Lakshadweep',
      ],
      Festivals: [
        'Lakshadweep cultural festival boat race Minicoy',
        'Eid Milad-un-Nabi Kavaratti Lakshadweep',
        'Lakshadweep water sports kayaking festival Agatti',
        'Minicoy Island Day cultural celebration',
      ],
      Food: [
        'Mas Min dried smoked tuna Lakshadweep',
        'Lakshadweep tuna curry coconut rice',
        'Mus Kavaab octopus fry Kavaratti seafood',
        'Fresh coconut jaggery Batla Appam Lakshadweep',
      ],
      'Natural Beauty': [
        'Agatti Island coral lagoon Lakshadweep',
        'Bangaram Atoll Island Lakshadweep turquoise water',
        'Kavaratti Kadmat Island coral reef Lakshadweep',
        'Minicoy Atoll Kalpeni Island beach Lakshadweep',
      ],
    },
  },
  {
    stateId: 'DNHDD',
    stateName: 'Dadra and Nagar Haveli and Daman and Diu',
    excludeKeywords: ['goa', 'mumbai', 'surat', 'rajasthan', 'kerala'],
    queries: {
      'Historical Heritage': [
        'Diu Fort St Paul Church Diu',
        'Naida Caves Diu INS Khukri Memorial',
        'Moti Daman Fort Portuguese Daman',
        'Silvassa Tribal Cultural Museum Dadra Nagar Haveli',
      ],
      Culture: [
        'Tarpa Warli folk dance Dadra Nagar Haveli',
        'Dhol Daman coastal fishermen culture',
        'Warli bamboo painting Silvassa Khanvel',
        'Portuguese colonial houses Daman Diu',
      ],
      'Traditional Dresses': [
        'Warli Kukna tribal traditional attire Dadra Nagar Haveli',
        'Daman Macchi fisherfolk traditional dress',
        'Diu Gujarati coastal embroidered attire',
        'Silvassa tribal bead ornament handloom',
      ],
      Festivals: [
        'Nariyal Poornima Daman Diu festival',
        'Festa de Diu Tarpa festival Silvassa',
        'Diwasa Dhol festival Dadra Nagar Haveli',
        'Ganga Dashahara Diu coastal celebration',
      ],
      Food: [
        'Daman Diu Prawn Balchao seafood curry',
        'Silvassa Ubadiyu bamboo shoot Gujarati coastal food',
        'Diu grilled pomfret coastal Portuguese stew',
        'Portuguese sweet Jetty Daman Diu cuisine',
      ],
      'Natural Beauty': [
        'Nagoa Beach Ghoghla Beach Diu',
        'Dudhni Lake Khanvel Silvassa Dadra Nagar Haveli',
        'Devka Jampore Beach Daman',
        'Vanganga Lake Garden Madhuban Dam Silvassa',
      ],
    },
  },
];

// Dedicated high-precision iconic entity queries (for DestinationsDatabase, HeroSlides, GalleryItems, MapMarkers)
const ENTITY_QUERIES: Record<string, { stateId: string; category: WikimediaCategory; exclude: string[]; queries: string[] }> = {
  'taj-mahal': {
    stateId: 'UP', category: 'Historical Heritage', exclude: ['delhi', 'jaipur'],
    queries: ['Taj Mahal sunrise reflection Agra', 'Taj Mahal marble inlay pietra dura', 'Taj Mahal Yamuna River view', 'Taj Mahal mosque Jawab'],
  },
  'hampi': {
    stateId: 'KA', category: 'Historical Heritage', exclude: ['kerala', 'tamil'],
    queries: ['Hampi Vittala Temple Stone Chariot', 'Virupaksha Temple Hampi', 'Lotus Mahal Hampi Elephant Stables', 'Hampi boulders Tungabhadra sunset'],
  },
  'mysore-palace': {
    stateId: 'KA', category: 'Historical Heritage', exclude: ['kerala', 'tamil'],
    queries: ['Mysore Palace illuminated night', 'Mysore Palace Durbar Hall interior', 'Mysore Palace facade courtyard', 'Chamundeshwari Temple Mysore hill'],
  },
  'meenakshi-temple': {
    stateId: 'TN', category: 'Historical Heritage', exclude: ['kerala', 'karnataka'],
    queries: ['Meenakshi Amman Temple Madurai Gopuram', 'Meenakshi Temple Golden Lotus Tank', 'Meenakshi Temple Thousand Pillar Hall', 'Madurai Meenakshi sculptures'],
  },
  'brihadeeswarar-temple': {
    stateId: 'TN', category: 'Historical Heritage', exclude: ['kerala', 'karnataka'],
    queries: ['Brihadeeswarar Temple Thanjavur Vimana', 'Brihadeeswarar Temple Nandi statue', 'Brihadeeswarar courtyard Chola carvings', 'Gangaikonda Cholapuram Temple'],
  },
  'charminar': {
    stateId: 'TG', category: 'Historical Heritage', exclude: ['andhra', 'tirupati'],
    queries: ['Charminar Hyderabad', 'Charminar illuminated evening', 'Mecca Masjid Hyderabad', 'Golconda Fort Hyderabad'],
  },
  'city-palace-jaipur': {
    stateId: 'RJ', category: 'Historical Heritage', exclude: ['gujarat', 'delhi'],
    queries: ['Hawa Mahal Jaipur', 'City Palace Jaipur Chandra Mahal', 'Peacock Gate City Palace Jaipur', 'Amber Fort Jaipur Amer'],
  },
  'varanasi-ghats': {
    stateId: 'UP', category: 'Historical Heritage', exclude: ['uttarakhand', 'delhi'],
    queries: ['Dashashwamedh Ghat Ganga Aarti Varanasi', 'Varanasi Ghats sunrise boat Ganges', 'Manikarnika Assi Ghat Varanasi', 'Kashi Vishwanath Corridor Varanasi'],
  },
  'konark-sun-temple': {
    stateId: 'OD', category: 'Historical Heritage', exclude: ['west bengal', 'kolkata'],
    queries: ['Konark Sun Temple chariot wheel', 'Konark Sun Temple Jagamohana ruins', 'Konark Sun Temple stone horses', 'Konark Natamandira carved sculptures'],
  },
  'jagannath-temple': {
    stateId: 'OD', category: 'Historical Heritage', exclude: ['west bengal', 'kolkata'],
    queries: ['Jagannath Temple Puri', 'Puri Rath Yatra chariot', 'Jagannath Temple Singhadwara Puri'],
  },
  'dal-lake': {
    stateId: 'JK', category: 'Natural Beauty', exclude: ['ladakh', 'leh', 'pangong'],
    queries: ['Dal Lake Shikara Srinagar Kashmir', 'Dal Lake houseboats mountains Kashmir', 'Shalimar Bagh Srinagar Kashmir', 'Floating vegetable market Dal Lake'],
  },
  'golden-temple': {
    stateId: 'PB', category: 'Historical Heritage', exclude: ['haryana', 'delhi'],
    queries: ['Golden Temple Harmandir Sahib Amritsar', 'Golden Temple night reflection Amrit Sarovar', 'Akal Takht Golden Temple Amritsar', 'Golden Temple Langar Hall'],
  },
  'rani-ki-vav': {
    stateId: 'GJ', category: 'Historical Heritage', exclude: ['rajasthan', 'jaipur'],
    queries: ['Rani ki Vav Patan Gujarat', 'Rani ki Vav Vishnu sculptures pillars', 'Sun Temple Modhera Gujarat', 'Surya Kund Modhera stepwell'],
  },
  'red-fort': {
    stateId: 'DL', category: 'Historical Heritage', exclude: ['agra', 'taj mahal'],
    queries: ['Red Fort Lal Qila Delhi Lahori Gate', 'Diwan-i-Khas Red Fort Delhi', 'Diwan-i-Am Red Fort Delhi', 'Moti Masjid Red Fort Delhi'],
  },
  'rann-of-kutch': {
    stateId: 'GJ', category: 'Natural Beauty', exclude: ['rajasthan', 'jaisalmer'],
    queries: ['Great Rann of Kutch white salt desert', 'Rann Utsav Kutch sunset camel', 'Kutch Bhunga mud houses'],
  },
  'pongal-festival': {
    stateId: 'TN', category: 'Festivals', exclude: ['kerala', 'karnataka'],
    queries: ['Pongal pot boiling Tamil Nadu', 'Jallikattu Pongal Madurai', 'Kolam Pongal decoration Tamil Nadu'],
  },
  'kathakali-dance': {
    stateId: 'KL', category: 'Culture', exclude: ['tamil nadu', 'karnataka'],
    queries: ['Kathakali dancer Kerala makeup', 'Kathakali performance Kerala stage'],
  },
  'sadya-feast': {
    stateId: 'KL', category: 'Food', exclude: ['tamil nadu', 'karnataka'],
    queries: ['Kerala Sadya Onam banana leaf', 'Kerala Sadya dishes'],
  },
};

const CACHE_FILE = '/tmp/wikimedia_raw_cache.json';
const OUTPUT_FILE = '/app/applet/src/data/wikimediaCatalogData.ts';

const REJECT_TITLE_PATTERNS = [
  /\bmap\b/i, /\blocator\b/i, /\bdiagram\b/i, /\bchart\b/i, /\bgraph\b/i,
  /\bflag of\b/i, /\bemblem\b/i, /\bcoat of arms\b/i, /\bseal of\b/i,
  /\blogo\b/i, /\bicon\b/i, /\bsymbol\b/i, /\bstamp\b/i, /\bcoin\b/i,
  /\bbanknote\b/i, /\bcurrency\b/i, /\bposter\b/i, /\bflyer\b/i,
  /\bcollage\b/i, /\bmontage\b/i, /\bnewspaper\b/i, /\bsignature\b/i,
  /\bmanuscript\b/i, /\bplan of\b/i, /\bfloor plan\b/i, /\bsatellite\b/i,
  /\badministrative\b/i, /\bdistricts? of\b/i, /\bcensus\b/i, /\bgrave\b/i,
  /\bportrait of\b/i, /\bstreet sign\b/i, /\bwiki/i, /\bpage \d+/i,
  /ai[- ]generated/i, /midjourney/i, /stable diffusion/i, /dall-?e/i,
  /\.svg$/i, /\.pdf$/i, /\.djvu$/i, /\.tif+$/i,
];

function stripHtml(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanPhotographer(rawArtist?: string): string {
  const cleaned = stripHtml(rawArtist || '');
  if (!cleaned || /^unknown$/i.test(cleaned)) return 'Wikimedia Commons Contributor';
  // Remove verbose camera/license boilerplates
  const firstSentence = cleaned.split(/\.\s+(?:This|The|I,|You|Permission)/i)[0].trim();
  const compact = firstSentence.replace(/^Photo(?:graph)?(?: taken)? by\s+/i, '').trim();
  if (compact.length > 64) {
    return compact.slice(0, 61).trim() + '...';
  }
  return compact || 'Wikimedia Commons Contributor';
}

function cleanTitle(pageTitle: string): string {
  return pageTitle
    .replace(/^File:/i, '')
    .replace(/\.[a-zA-Z0-9]{2,5}$/, '')
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanUrl(rawUrl: string): string {
  return rawUrl.split('?')[0];
}

let rawCache: Record<string, any> = {};
if (fs.existsSync(CACHE_FILE)) {
  try {
    rawCache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
  } catch {
    rawCache = {};
  }
}

function saveCache() {
  fs.writeFileSync(CACHE_FILE, JSON.stringify(rawCache));
}

async function queryWikimedia(searchTerm: string): Promise<any[]> {
  if (rawCache[searchTerm]) {
    return rawCache[searchTerm];
  }
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrnamespace: '6',
    gsrsearch: `${searchTerm} filetype:bitmap`,
    gsrlimit: '8',
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    iiurlwidth: '1000',
    format: 'json',
    origin: '*',
  });
  const url = `https://commons.wikimedia.org/w/api.php?${params.toString()}`;

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'BharatDarshanCulturalAtlas/1.0 (https://commons.wikimedia.org; educational)',
          Accept: 'application/json',
        },
      });
      if (res.status === 429 || res.status === 503) {
        await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
        continue;
      }
      if (!res.ok) {
        await new Promise((r) => setTimeout(r, 500));
        continue;
      }
      const data: any = await res.json();
      const pagesObj = data?.query?.pages;
      const pages = pagesObj ? Object.values(pagesObj) : [];
      // Sort by search index so most relevant comes first
      pages.sort((a: any, b: any) => (a.index ?? 999) - (b.index ?? 999));
      rawCache[searchTerm] = pages;
      return pages;
    } catch {
      await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
    }
  }
  return [];
}

function isCandidateValid(
  page: any,
  stateName: string,
  excludeKeywords: string[],
  category: WikimediaCategory,
  usedFiles: Set<string>,
  usedUrls: Set<string>
): WikimediaPhotoRecord | null {
  if (!page?.title || !page?.imageinfo?.[0]) return null;
  const ii = page.imageinfo[0];
  const mime = String(ii.mime || '');
  if (!/^image\/(jpeg|jpg|png|webp)$/i.test(mime)) return null;

  const width = Number(ii.thumbwidth || ii.width || 0);
  const height = Number(ii.thumbheight || ii.height || 0);
  if (width < 600 || height < 350) return null;
  const ratio = width / height;
  const maxRatio = category === 'Natural Beauty' ? 3.1 : 2.6;
  if (ratio < 0.45 || ratio > maxRatio) return null;

  const rawThumb = ii.thumburl || ii.url;
  if (!rawThumb) return null;
  const url = cleanUrl(String(rawThumb));
  if (!url.startsWith('https://')) return null;

  const normalizedFileKey = page.title.toLowerCase();
  if (usedFiles.has(normalizedFileKey) || usedUrls.has(url)) return null;

  const readableTitle = cleanTitle(page.title);
  const meta = ii.extmetadata || {};
  const desc = stripHtml(meta.ImageDescription?.value || '');
  const cats = stripHtml(meta.Categories?.value || '');
  const artistRaw = meta.Artist?.value || '';
  const license = stripHtml(meta.LicenseShortName?.value || meta.UsageTerms?.value || 'Creative Commons');
  const combinedText = `${readableTitle} ${desc} ${cats}`.toLowerCase();

  if (REJECT_TITLE_PATTERNS.some((rx) => rx.test(page.title) || rx.test(combinedText))) {
    return null;
  }

  // Anti-cross-state guard: reject if another excluded state/landmark is named and target state isn't primary
  const targetTokens = stateName.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
  const mentionsTarget = targetTokens.some((t) => readableTitle.toLowerCase().includes(t));
  if (!mentionsTarget) {
    for (const ex of excludeKeywords) {
      if (combinedText.includes(ex.toLowerCase())) {
        return null;
      }
    }
  }

  const photographer = cleanPhotographer(artistRaw);
  const sourcePageUrl = `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`;
  const attribution = `${photographer} · ${license} · Wikimedia Commons`;

  return {
    id: `${normalizedFileKey.replace(/[^a-z0-9]/g, '_').slice(0, 48)}`,
    url,
    title: readableTitle,
    stateId: '',
    stateName,
    category,
    originalSource: 'Wikimedia Commons',
    sourcePageUrl,
    photographer,
    license,
    attribution,
    width,
    height,
  };
}

async function runBatch<T, R>(items: T[], concurrency: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += concurrency) {
    const chunk = items.slice(i, i + concurrency);
    const chunkRes = await Promise.all(chunk.map(fn));
    results.push(...chunkRes);
    if (i + concurrency < items.length) {
      await new Promise((r) => setTimeout(r, 90));
    }
  }
  return results;
}

async function verifyUrlHttp(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      headers: { 'User-Agent': 'BharatDarshanCulturalAtlas/1.0 (educational)' },
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function main() {
  console.log('Collecting Wikimedia Commons API queries for all 36 States/UTs + iconic entities...');
  const allSearchTerms = new Set<string>();
  for (const sc of STATE_CONFIGS) {
    for (const cat of ALL_CATEGORIES) {
      for (const q of sc.queries[cat]) {
        allSearchTerms.add(q);
      }
    }
  }
  for (const eq of Object.values(ENTITY_QUERIES)) {
    for (const q of eq.queries) {
      allSearchTerms.add(q);
    }
  }

  const termsArray = Array.from(allSearchTerms);
  const uncached = termsArray.filter((t) => !rawCache[t]);
  console.log(`Total queries: ${termsArray.length} (uncached: ${uncached.length})`);

  let fetched = 0;
  await runBatch(uncached, 6, async (term) => {
    await queryWikimedia(term);
    fetched++;
    if (fetched % 50 === 0) {
      saveCache();
      console.log(`Fetched ${fetched}/${uncached.length} queries...`);
    }
  });
  saveCache();
  console.log('All Wikimedia API queries cached. Selecting verified unique images...');

  const usedFiles = new Set<string>();
  const usedUrls = new Set<string>();
  const stateCatalog: Record<string, Record<WikimediaCategory, WikimediaPhotoRecord[]>> = {};

  for (const sc of STATE_CONFIGS) {
    stateCatalog[sc.stateId] = {
      Culture: [],
      'Traditional Dresses': [],
      'Historical Heritage': [],
      Festivals: [],
      Food: [],
      'Natural Beauty': [],
    };

    for (const cat of ALL_CATEGORIES) {
      const queries = sc.queries[cat];
      const bucket = stateCatalog[sc.stateId][cat];
      const targetMax = 8;

      // Round-robin across the 4 queries for diversity (1st pick from each query, then 2nd pick)
      for (let round = 0; round < 4 && bucket.length < targetMax; round++) {
        for (const q of queries) {
          if (bucket.length >= targetMax) break;
          const pages = rawCache[q] || [];
          for (const page of pages) {
            const rec = isCandidateValid(page, sc.stateName, sc.excludeKeywords, cat, usedFiles, usedUrls);
            if (rec) {
              rec.stateId = sc.stateId;
              rec.id = `${sc.stateId}-${cat.toLowerCase().replace(/[^a-z]/g, '')}-${bucket.length + 1}`;
              usedFiles.add(page.title.toLowerCase());
              usedUrls.add(rec.url);
              bucket.push(rec);
              break;
            }
          }
        }
      }
    }
  }

  // Collect dedicated iconic entity photos (each entity picks fresh unique photos OR falls back to same state)
  const entityPhotos: Record<string, WikimediaPhotoRecord[]> = {};
  for (const [entityKey, cfg] of Object.entries(ENTITY_QUERIES)) {
    const stName = STATE_CONFIGS.find((s) => s.stateId === cfg.stateId)?.stateName || cfg.stateId;
    const list: WikimediaPhotoRecord[] = [];
    for (let round = 0; round < 3 && list.length < 6; round++) {
      for (const q of cfg.queries) {
        if (list.length >= 6) break;
        const pages = rawCache[q] || [];
        for (const page of pages) {
          const rec = isCandidateValid(page, stName, cfg.exclude, cfg.category, usedFiles, usedUrls);
          if (rec) {
            rec.stateId = cfg.stateId;
            rec.id = `entity-${entityKey}-${list.length + 1}`;
            usedFiles.add(page.title.toLowerCase());
            usedUrls.add(rec.url);
            list.push(rec);
            break;
          }
        }
      }
    }
    entityPhotos[entityKey] = list;
  }

  // Audit coverage across all 36 states x 6 categories
  const sparseBuckets: string[] = [];
  let totalStatePhotos = 0;
  for (const sc of STATE_CONFIGS) {
    for (const cat of ALL_CATEGORIES) {
      const count = stateCatalog[sc.stateId][cat].length;
      totalStatePhotos += count;
      if (count < 2) {
        sparseBuckets.push(`${sc.stateId} (${sc.stateName}) :: ${cat} = ${count}`);
      }
    }
  }

  console.log(`\nCoverage Audit: ${STATE_CONFIGS.length} states, ${totalStatePhotos} state catalog photos.`);
  if (sparseBuckets.length > 0) {
    console.log('Sparse buckets (<2 photos):');
    sparseBuckets.forEach((s) => console.log('  -', s));
  } else {
    console.log('ALL 36 states x 6 categories have >= 2 distinct verified photos!');
  }

  // Sample-verify 36 URLs (one per state) via HTTP HEAD to confirm live reachability
  const sampleRecords: WikimediaPhotoRecord[] = [];
  for (const sc of STATE_CONFIGS) {
    const first = stateCatalog[sc.stateId]['Historical Heritage'][0] || stateCatalog[sc.stateId]['Natural Beauty'][0];
    if (first) sampleRecords.push(first);
  }
  const headResults = await runBatch(sampleRecords, 8, async (rec) => ({
    stateId: rec.stateId,
    ok: await verifyUrlHttp(rec.url),
  }));
  const failedHeads = headResults.filter((r) => !r.ok);
  console.log(`Live HTTP HEAD check (${sampleRecords.length} states): ${sampleRecords.length - failedHeads.length}/${sampleRecords.length} passed (200 OK).`);
  if (failedHeads.length > 0) {
    console.warn('Failed HEAD checks:', failedHeads);
  }

  // Build metadata index by URL
  const metadataByUrl: Record<string, WikimediaPhotoRecord> = {};
  for (const sc of STATE_CONFIGS) {
    for (const cat of ALL_CATEGORIES) {
      for (const rec of stateCatalog[sc.stateId][cat]) {
        metadataByUrl[rec.url] = rec;
      }
    }
  }
  for (const list of Object.values(entityPhotos)) {
    for (const rec of list) {
      metadataByUrl[rec.url] = rec;
    }
  }

  const fileContent = `/**
 * ============================================================================
 * BHARAT DARSHAN — WIKIMEDIA COMMONS VERIFIED IMAGE CATALOG
 * ============================================================================
 * Auto-generated from Wikimedia Commons API (commons.wikimedia.org/w/api.php).
 * Covers all 28 Indian States and 8 Union Territories (36 total) across all
 * 6 mandatory heritage categories with zero cross-state duplicate URLs.
 * Every record preserves title, photographer, license, source page & attribution.
 */

export type WikimediaCategory =
  | 'Culture'
  | 'Traditional Dresses'
  | 'Historical Heritage'
  | 'Festivals'
  | 'Food'
  | 'Natural Beauty';

export interface WikimediaPhotoRecord {
  id: string;
  url: string;
  title: string;
  stateId: string;
  stateName: string;
  category: WikimediaCategory;
  originalSource: 'Wikimedia Commons';
  sourcePageUrl: string;
  photographer: string;
  license: string;
  attribution: string;
  width: number;
  height: number;
}

export const WIKIMEDIA_STATE_CATALOG: Record<string, Record<WikimediaCategory, WikimediaPhotoRecord[]>> = ${JSON.stringify(stateCatalog, null, 2)};

export const WIKIMEDIA_ENTITY_PHOTOS: Record<string, WikimediaPhotoRecord[]> = ${JSON.stringify(entityPhotos, null, 2)};

export const PHOTO_METADATA_BY_URL: Record<string, WikimediaPhotoRecord> = ${JSON.stringify(metadataByUrl, null, 2)};
`;

  fs.writeFileSync(OUTPUT_FILE, fileContent, 'utf8');
  console.log(`Wrote ${OUTPUT_FILE} (${(fileContent.length / 1024).toFixed(1)} KB).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
