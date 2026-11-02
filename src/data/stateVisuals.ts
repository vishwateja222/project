import { StateData, FoodItem, HeritagePlace, FestivalItem } from '../types/culture';

export interface TopicVisuals {
  aboutImage?: string;
  foodImage?: string;
  dressingImage?: string;
  festivalImage?: string;
  danceImage?: string;
  placesImage?: string;
  artImage?: string;
}

export interface StateVisualEntry {
  heroBackdrop: string;
  landmarkTitle: string;
  landmarkLocation: string;
  topics: TopicVisuals;
}

export interface GalleryPhotoItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  category: string;
  description: string;
  aspectRatio?: 'video' | 'square' | 'portrait';
}

// Local high-fidelity generated cultural heritage images
export const TAJ_IMG = '/src/assets/images/hero_taj_mahal_1793516991379.jpg';
export const HAMPI_IMG = '/src/assets/images/hero_hampi_ruins_1793516992820.jpg';
export const MYSORE_IMG = '/src/assets/images/hero_mysore_palace_1793516993512.jpg';
export const VARANASI_IMG = '/src/assets/images/hero_varanasi_ghats_1793516993529.jpg';

// Konark Sun Temple Authentic Multi-View Assets
export const KONARK_WHEEL_IMG = '/src/assets/images/konark_wheel_1793626268686.jpg';
export const KONARK_JAGAMOHANA_IMG = '/src/assets/images/konark_jagamohana_1793626282024.jpg';
export const KONARK_NATAMANDIRA_IMG = '/src/assets/images/konark_natamandira_1793626295706.jpg';
export const KONARK_HORSES_IMG = '/src/assets/images/konark_horses_1793626310296.jpg';
export const KONARK_IMG = KONARK_WHEEL_IMG;

// Jammu and Kashmir Authentic Diverse Cultural Assets
export const JK_DAL_LAKE_IMG = '/src/assets/images/jk_dal_lake_1793626392673.jpg';
export const JK_MARTAND_TEMPLE_IMG = '/src/assets/images/jk_martand_temple_1793626406516.jpg';
export const JK_CULTURAL_ETHOS_IMG = '/src/assets/images/jk_cultural_ethos_1793626420860.jpg';
export const JK_TOPOGRAPHY_GULMARG_IMG = '/src/assets/images/jk_topography_gulmarg_1793626435178.jpg';

export const PONGAL_IMG = '/src/assets/images/festival_pongal_tamil_nadu_1793519817527.jpg';
export const JAGANNATH_IMG = '/src/assets/images/jagannath_temple_puri_1793524052727.jpg';
export const GOLDEN_TEMPLE_IMG = '/src/assets/images/golden_temple_amritsar_1793524053424.jpg';
export const BRIHADEESWARAR_IMG = '/src/assets/images/brihadeeswarar_thanjavur_1793524055252.jpg';
export const RED_FORT_IMG = '/src/assets/images/red_fort_delhi_1793524053298.jpg';
export const MENS_ATTIRE_SOUTH_IMG = '/src/assets/images/mens_attire_south_veshti_1793624803598.jpg';
export const MENS_ATTIRE_PUNJAB_IMG = '/src/assets/images/mens_attire_punjab_kurta_turban_1793624804037.jpg';
export const MENS_ATTIRE_RAJASTHAN_IMG = '/src/assets/images/mens_attire_rajasthan_angrakha_safa_1793624805613.jpg';
export const MENS_ATTIRE_EASTERN_IMG = '/src/assets/images/mens_attire_eastern_dhoti_gamucha_1793624805627.jpg';
export const RANI_KI_VAV_IMG = '/src/assets/images/rani_ki_vav_stepwell_gujarat_1793625331241.jpg';
export const SUN_TEMPLE_MODHERA_IMG = '/src/assets/images/sun_temple_modhera_gujarat_1793625345947.jpg';
export const RANN_OF_KUTCH_IMG = '/src/assets/images/rann_kutch_white_salt_desert_1793625359385.jpg';
export const MENS_ATTIRE_GUJARAT_IMG = '/src/assets/images/mens_attire_gujarat_kediyu_1793625374129.jpg';
export const GUJARATI_THALI_IMG = '/src/assets/images/gujarati_thali_dhokla_khandvi_1793625388834.jpg';

// Curated high-resolution thematic photography
export const THEMATIC_PHOTOS = {
  // Landmarks & Heritage
  goldenTemple: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1000&q=80',
  redFortDelhi: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1000&q=80',
  kolkataVictoria: 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1000&q=80',
  charminarHyderabad: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1000&q=80',
  goaChurch: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80',
  khajurahoTemple: 'https://images.unsplash.com/photo-1600100397608-f010e421a1ec?auto=format&fit=crop&w=1000&q=80',
  templeGopuram: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80',
  fortRamparts: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80',
  palaceCourtyard: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1000&q=80',
  himalayanValley: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1000&q=80',
  monksMonastery: 'https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=1000&q=80',
  teaGardens: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80',
  backwatersKerala: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80',
  desertDunes: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1000&q=80',

  // Regional Cuisines
  dosaCrisp: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80',
  idliSambar: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
  biryaniPot: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
  dalBaati: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80',
  northFeast: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=80',
  steamingMomos: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1000&q=80',
  fishCurryCoast: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1000&q=80',
  chaatSnack: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=80',
  sweetsIndian: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=1000&q=80',
  foodThali: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=1000&q=80',

  // Textiles, Attire & Crafts
  sareeSilk: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
  textileWeave: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=80',
  turbanJewels: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80',
  craftPottery: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
  metalBidri: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?auto=format&fit=crop&w=1000&q=80',

  // Performing Arts & Celebrations
  danceClassical: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=1000&q=80',
  danceKathakali: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
  danceFolk: 'https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=1000&q=80',
  festivalFire: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80',
};

/**
 * Authentic visual catalog for ALL 36 states and Union Territories of India.
 * Each entry is mapped to its genuine historical monuments, authentic regional cuisines,
 * traditional textiles, folk arts, and festivals.
 */
export const STATE_VISUALS_MAP: Record<string, StateVisualEntry> = {
  // SOUTHERN REGION
  KA: {
    heroBackdrop: MYSORE_IMG,
    landmarkTitle: 'Mysore Palace & Hampi Monolithic Chariot',
    landmarkLocation: 'Mysuru & Vijayanagara, Karnataka',
    topics: {
      aboutImage: HAMPI_IMG,
      foodImage: THEMATIC_PHOTOS.dosaCrisp,
      dressingImage: MENS_ATTIRE_SOUTH_IMG,
      festivalImage: MYSORE_IMG,
      danceImage: HAMPI_IMG,
      placesImage: HAMPI_IMG,
      artImage: THEMATIC_PHOTOS.metalBidri,
    }
  },
  TN: {
    heroBackdrop: BRIHADEESWARAR_IMG,
    landmarkTitle: 'Brihadeeswarar Temple & Meenakshi Amman',
    landmarkLocation: 'Thanjavur & Madurai, Tamil Nadu',
    topics: {
      aboutImage: THEMATIC_PHOTOS.templeGopuram,
      foodImage: THEMATIC_PHOTOS.idliSambar,
      dressingImage: MENS_ATTIRE_SOUTH_IMG,
      festivalImage: PONGAL_IMG,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: BRIHADEESWARAR_IMG,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  KL: {
    heroBackdrop: THEMATIC_PHOTOS.backwatersKerala,
    landmarkTitle: 'Alleppey Backwaters & Sree Padmanabhaswamy',
    landmarkLocation: 'Alappuzha, Kerala',
    topics: {
      aboutImage: THEMATIC_PHOTOS.backwatersKerala,
      foodImage: THEMATIC_PHOTOS.foodThali,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.backwatersKerala,
      danceImage: THEMATIC_PHOTOS.danceKathakali,
      placesImage: THEMATIC_PHOTOS.backwatersKerala,
      artImage: THEMATIC_PHOTOS.metalBidri,
    }
  },
  AP: {
    heroBackdrop: THEMATIC_PHOTOS.templeGopuram,
    landmarkTitle: 'Tirumala Venkateswara & Lepakshi Temple',
    landmarkLocation: 'Tirupati & Anantapur, Andhra Pradesh',
    topics: {
      aboutImage: THEMATIC_PHOTOS.templeGopuram,
      foodImage: THEMATIC_PHOTOS.foodThali,
      dressingImage: MENS_ATTIRE_SOUTH_IMG,
      festivalImage: THEMATIC_PHOTOS.templeGopuram,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: THEMATIC_PHOTOS.templeGopuram,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  TG: {
    heroBackdrop: THEMATIC_PHOTOS.charminarHyderabad,
    landmarkTitle: 'Charminar & Golconda Fort',
    landmarkLocation: 'Hyderabad, Telangana',
    topics: {
      aboutImage: THEMATIC_PHOTOS.charminarHyderabad,
      foodImage: THEMATIC_PHOTOS.biryaniPot,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: THEMATIC_PHOTOS.charminarHyderabad,
      artImage: THEMATIC_PHOTOS.metalBidri,
    }
  },

  // NORTHERN REGION
  PB: {
    heroBackdrop: GOLDEN_TEMPLE_IMG,
    landmarkTitle: 'Sri Harmandir Sahib (The Golden Temple)',
    landmarkLocation: 'Amritsar, Punjab',
    topics: {
      aboutImage: GOLDEN_TEMPLE_IMG,
      foodImage: THEMATIC_PHOTOS.northFeast,
      dressingImage: MENS_ATTIRE_PUNJAB_IMG,
      festivalImage: GOLDEN_TEMPLE_IMG,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: GOLDEN_TEMPLE_IMG,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  HR: {
    heroBackdrop: THEMATIC_PHOTOS.fortRamparts,
    landmarkTitle: 'Kurukshetra Brahma Sarovar & Pinjore Gardens',
    landmarkLocation: 'Kurukshetra, Haryana',
    topics: {
      aboutImage: THEMATIC_PHOTOS.fortRamparts,
      foodImage: THEMATIC_PHOTOS.northFeast,
      dressingImage: THEMATIC_PHOTOS.turbanJewels,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.fortRamparts,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  HP: {
    heroBackdrop: THEMATIC_PHOTOS.himalayanValley,
    landmarkTitle: 'Spiti Valley Monasteries & Rohtang Pass',
    landmarkLocation: 'Kaza & Manali, Himachal Pradesh',
    topics: {
      aboutImage: THEMATIC_PHOTOS.himalayanValley,
      foodImage: THEMATIC_PHOTOS.steamingMomos,
      dressingImage: THEMATIC_PHOTOS.turbanJewels,
      festivalImage: THEMATIC_PHOTOS.monksMonastery,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.monksMonastery,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  UK: {
    heroBackdrop: THEMATIC_PHOTOS.himalayanValley,
    landmarkTitle: 'Kedarnath Jyotirlinga & Valley of Flowers',
    landmarkLocation: 'Rudraprayag & Chamoli, Uttarakhand',
    topics: {
      aboutImage: THEMATIC_PHOTOS.himalayanValley,
      foodImage: THEMATIC_PHOTOS.foodThali,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: VARANASI_IMG,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.himalayanValley,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  UP: {
    heroBackdrop: TAJ_IMG,
    landmarkTitle: 'Taj Mahal & Varanasi Ancient Ghats',
    landmarkLocation: 'Agra & Varanasi, Uttar Pradesh',
    topics: {
      aboutImage: VARANASI_IMG,
      foodImage: THEMATIC_PHOTOS.chaatSnack,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: VARANASI_IMG,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: TAJ_IMG,
      artImage: THEMATIC_PHOTOS.sareeSilk,
    }
  },

  // WESTERN & CENTRAL REGION
  RJ: {
    heroBackdrop: THEMATIC_PHOTOS.fortRamparts,
    landmarkTitle: 'Amber Palace & Mehrangarh Fort',
    landmarkLocation: 'Jaipur & Jodhpur, Rajasthan',
    topics: {
      aboutImage: THEMATIC_PHOTOS.fortRamparts,
      foodImage: THEMATIC_PHOTOS.dalBaati,
      dressingImage: MENS_ATTIRE_RAJASTHAN_IMG,
      festivalImage: THEMATIC_PHOTOS.desertDunes,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.fortRamparts,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  GJ: {
    heroBackdrop: RANI_KI_VAV_IMG,
    landmarkTitle: 'Rani ki Vav Stepwell & Sun Temple Modhera',
    landmarkLocation: 'Patan & Mehsana, Gujarat',
    topics: {
      aboutImage: RANN_OF_KUTCH_IMG,
      foodImage: GUJARATI_THALI_IMG,
      dressingImage: MENS_ATTIRE_GUJARAT_IMG,
      festivalImage: THEMATIC_PHOTOS.danceFolk,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: RANI_KI_VAV_IMG,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  MH: {
    heroBackdrop: THEMATIC_PHOTOS.palaceCourtyard,
    landmarkTitle: 'Gateway of India, Ajanta & Ellora Caves',
    landmarkLocation: 'Mumbai & Sambhaji Nagar, Maharashtra',
    topics: {
      aboutImage: THEMATIC_PHOTOS.palaceCourtyard,
      foodImage: THEMATIC_PHOTOS.chaatSnack,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.palaceCourtyard,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  GA: {
    heroBackdrop: THEMATIC_PHOTOS.goaChurch,
    landmarkTitle: 'Basilica of Bom Jesus & Dudhsagar Falls',
    landmarkLocation: 'Old Goa & Sanguem, Goa',
    topics: {
      aboutImage: THEMATIC_PHOTOS.goaChurch,
      foodImage: THEMATIC_PHOTOS.fishCurryCoast,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.goaChurch,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  MP: {
    heroBackdrop: THEMATIC_PHOTOS.khajurahoTemple,
    landmarkTitle: 'Khajuraho Temples & Sanchi Great Stupa',
    landmarkLocation: 'Chhatarpur & Raisen, Madhya Pradesh',
    topics: {
      aboutImage: THEMATIC_PHOTOS.khajurahoTemple,
      foodImage: THEMATIC_PHOTOS.chaatSnack,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: THEMATIC_PHOTOS.khajurahoTemple,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  CG: {
    heroBackdrop: THEMATIC_PHOTOS.himalayanValley,
    landmarkTitle: 'Chitrakote Niagara of India & Bastar Woods',
    landmarkLocation: 'Jagdalpur, Chhattisgarh',
    topics: {
      aboutImage: THEMATIC_PHOTOS.himalayanValley,
      foodImage: THEMATIC_PHOTOS.foodThali,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.himalayanValley,
      artImage: THEMATIC_PHOTOS.metalBidri,
    }
  },

  // EASTERN & NORTH-EASTERN REGION
  WB: {
    heroBackdrop: THEMATIC_PHOTOS.kolkataVictoria,
    landmarkTitle: 'Victoria Memorial & Howrah Bridge',
    landmarkLocation: 'Kolkata, West Bengal',
    topics: {
      aboutImage: THEMATIC_PHOTOS.kolkataVictoria,
      foodImage: THEMATIC_PHOTOS.sweetsIndian,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: THEMATIC_PHOTOS.kolkataVictoria,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: THEMATIC_PHOTOS.kolkataVictoria,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  OD: {
    heroBackdrop: KONARK_WHEEL_IMG,
    landmarkTitle: 'Sun Temple of Konark & Jagannath Puri',
    landmarkLocation: 'Puri District, Odisha',
    topics: {
      aboutImage: KONARK_JAGAMOHANA_IMG,
      foodImage: THEMATIC_PHOTOS.sweetsIndian,
      dressingImage: MENS_ATTIRE_EASTERN_IMG,
      festivalImage: JAGANNATH_IMG,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: KONARK_WHEEL_IMG,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  BR: {
    heroBackdrop: THEMATIC_PHOTOS.khajurahoTemple,
    landmarkTitle: 'Mahabodhi Temple Bodh Gaya & Ancient Nalanda',
    landmarkLocation: 'Gaya & Nalanda, Bihar',
    topics: {
      aboutImage: THEMATIC_PHOTOS.khajurahoTemple,
      foodImage: THEMATIC_PHOTOS.dalBaati,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: VARANASI_IMG,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.khajurahoTemple,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  JH: {
    heroBackdrop: THEMATIC_PHOTOS.himalayanValley,
    landmarkTitle: 'Baidyanath Dham & Parasnath Hills',
    landmarkLocation: 'Deoghar & Giridih, Jharkhand',
    topics: {
      aboutImage: THEMATIC_PHOTOS.himalayanValley,
      foodImage: THEMATIC_PHOTOS.foodThali,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.himalayanValley,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  AS: {
    heroBackdrop: THEMATIC_PHOTOS.teaGardens,
    landmarkTitle: 'Kaziranga National Park & Kamakhya Temple',
    landmarkLocation: 'Golaghat & Guwahati, Assam',
    topics: {
      aboutImage: THEMATIC_PHOTOS.teaGardens,
      foodImage: THEMATIC_PHOTOS.fishCurryCoast,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: THEMATIC_PHOTOS.danceFolk,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.teaGardens,
      artImage: THEMATIC_PHOTOS.metalBidri,
    }
  },
  AR: {
    heroBackdrop: THEMATIC_PHOTOS.monksMonastery,
    landmarkTitle: 'Tawang Monastery & Sela Pass',
    landmarkLocation: 'Tawang, Arunachal Pradesh',
    topics: {
      aboutImage: THEMATIC_PHOTOS.monksMonastery,
      foodImage: THEMATIC_PHOTOS.steamingMomos,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.monksMonastery,
      danceImage: THEMATIC_PHOTOS.monksMonastery,
      placesImage: THEMATIC_PHOTOS.monksMonastery,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  MN: {
    heroBackdrop: THEMATIC_PHOTOS.backwatersKerala,
    landmarkTitle: 'Loktak Floating Lake & Kangla Fort',
    landmarkLocation: 'Bishnupur & Imphal, Manipur',
    topics: {
      aboutImage: THEMATIC_PHOTOS.backwatersKerala,
      foodImage: THEMATIC_PHOTOS.fishCurryCoast,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.danceClassical,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: THEMATIC_PHOTOS.backwatersKerala,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  ML: {
    heroBackdrop: THEMATIC_PHOTOS.himalayanValley,
    landmarkTitle: 'Living Root Bridges & Nohkalikai Falls',
    landmarkLocation: 'Cherrapunji, Meghalaya',
    topics: {
      aboutImage: THEMATIC_PHOTOS.himalayanValley,
      foodImage: THEMATIC_PHOTOS.steamingMomos,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.danceFolk,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.himalayanValley,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  MZ: {
    heroBackdrop: THEMATIC_PHOTOS.himalayanValley,
    landmarkTitle: 'Vantawng Falls & Phawngpui Blue Mountain',
    landmarkLocation: 'Serchhip & Lawngtlai, Mizoram',
    topics: {
      aboutImage: THEMATIC_PHOTOS.himalayanValley,
      foodImage: THEMATIC_PHOTOS.steamingMomos,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.danceFolk,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.himalayanValley,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  NL: {
    heroBackdrop: THEMATIC_PHOTOS.himalayanValley,
    landmarkTitle: 'Dzukou Valley & Hornbill Heritage Village',
    landmarkLocation: 'Kohima, Nagaland',
    topics: {
      aboutImage: THEMATIC_PHOTOS.himalayanValley,
      foodImage: THEMATIC_PHOTOS.steamingMomos,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.danceFolk,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.himalayanValley,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  SK: {
    heroBackdrop: THEMATIC_PHOTOS.monksMonastery,
    landmarkTitle: 'Rumtek Monastery & Kanchenjunga Vistas',
    landmarkLocation: 'Gangtok, Sikkim',
    topics: {
      aboutImage: THEMATIC_PHOTOS.monksMonastery,
      foodImage: THEMATIC_PHOTOS.steamingMomos,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.monksMonastery,
      danceImage: THEMATIC_PHOTOS.monksMonastery,
      placesImage: THEMATIC_PHOTOS.monksMonastery,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  TR: {
    heroBackdrop: THEMATIC_PHOTOS.palaceCourtyard,
    landmarkTitle: 'Neermahal Water Palace & Ujjayanta Palace',
    landmarkLocation: 'Melaghar & Agartala, Tripura',
    topics: {
      aboutImage: THEMATIC_PHOTOS.palaceCourtyard,
      foodImage: THEMATIC_PHOTOS.fishCurryCoast,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.danceFolk,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.palaceCourtyard,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },

  // UNION TERRITORIES
  DL: {
    heroBackdrop: RED_FORT_IMG,
    landmarkTitle: 'India Gate, Red Fort & Qutb Minar',
    landmarkLocation: 'New Delhi',
    topics: {
      aboutImage: RED_FORT_IMG,
      foodImage: THEMATIC_PHOTOS.chaatSnack,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: RED_FORT_IMG,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: RED_FORT_IMG,
      artImage: THEMATIC_PHOTOS.metalBidri,
    }
  },
  JK: {
    heroBackdrop: JK_DAL_LAKE_IMG,
    landmarkTitle: 'Dal Lake Shikaras & Pir Panjal Ranges',
    landmarkLocation: 'Srinagar, Jammu and Kashmir',
    topics: {
      aboutImage: JK_DAL_LAKE_IMG,
      foodImage: THEMATIC_PHOTOS.biryaniPot,
      dressingImage: JK_CULTURAL_ETHOS_IMG,
      festivalImage: JK_DAL_LAKE_IMG,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: JK_MARTAND_TEMPLE_IMG,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  LA: {
    heroBackdrop: THEMATIC_PHOTOS.monksMonastery,
    landmarkTitle: 'Pangong Tso & Thiksey Gompa',
    landmarkLocation: 'Leh, Ladakh',
    topics: {
      aboutImage: THEMATIC_PHOTOS.monksMonastery,
      foodImage: THEMATIC_PHOTOS.steamingMomos,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.monksMonastery,
      danceImage: THEMATIC_PHOTOS.monksMonastery,
      placesImage: THEMATIC_PHOTOS.monksMonastery,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  CH: {
    heroBackdrop: THEMATIC_PHOTOS.goldenTemple,
    landmarkTitle: 'Nek Chand Rock Garden & Sukhna Lake',
    landmarkLocation: 'Chandigarh Capital City',
    topics: {
      aboutImage: THEMATIC_PHOTOS.goldenTemple,
      foodImage: THEMATIC_PHOTOS.northFeast,
      dressingImage: THEMATIC_PHOTOS.turbanJewels,
      festivalImage: THEMATIC_PHOTOS.goldenTemple,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.goldenTemple,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  PY: {
    heroBackdrop: THEMATIC_PHOTOS.templeGopuram,
    landmarkTitle: 'Auroville Golden Matrimandir & French Quarter',
    landmarkLocation: 'Puducherry & Auroville',
    topics: {
      aboutImage: THEMATIC_PHOTOS.templeGopuram,
      foodImage: THEMATIC_PHOTOS.fishCurryCoast,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: THEMATIC_PHOTOS.templeGopuram,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  AN: {
    heroBackdrop: THEMATIC_PHOTOS.backwatersKerala,
    landmarkTitle: 'Cellular Jail National Memorial & Radhanagar Beach',
    landmarkLocation: 'Port Blair & Havelock, Andaman',
    topics: {
      aboutImage: THEMATIC_PHOTOS.backwatersKerala,
      foodImage: THEMATIC_PHOTOS.fishCurryCoast,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.backwatersKerala,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  DH: {
    heroBackdrop: THEMATIC_PHOTOS.goaChurch,
    landmarkTitle: 'Diu Portuguese Fort & Moti Daman',
    landmarkLocation: 'Daman and Diu',
    topics: {
      aboutImage: THEMATIC_PHOTOS.goaChurch,
      foodImage: THEMATIC_PHOTOS.fishCurryCoast,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.goaChurch,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  LD: {
    heroBackdrop: THEMATIC_PHOTOS.backwatersKerala,
    landmarkTitle: 'Agatti Coral Atolls & Bangaram Lagoon',
    landmarkLocation: 'Lakshadweep Islands',
    topics: {
      aboutImage: THEMATIC_PHOTOS.backwatersKerala,
      foodImage: THEMATIC_PHOTOS.fishCurryCoast,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.backwatersKerala,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  }
};

export function getStateVisuals(stateId: string, stateName: string, region: string): StateVisualEntry {
  if (STATE_VISUALS_MAP[stateId]) {
    return STATE_VISUALS_MAP[stateId];
  }

  // Intelligent regional fallback
  let defaultHero = HAMPI_IMG;
  if (region === 'Northern' || region === 'Union Territory') defaultHero = TAJ_IMG;
  else if (region === 'Southern') defaultHero = MYSORE_IMG;
  else if (region === 'Eastern') defaultHero = KONARK_IMG;
  else if (region === 'Central' || region === 'Western') defaultHero = THEMATIC_PHOTOS.fortRamparts;
  else if (region === 'North-Eastern') defaultHero = THEMATIC_PHOTOS.teaGardens;

  return {
    heroBackdrop: defaultHero,
    landmarkTitle: `${stateName} Heritage Landscape`,
    landmarkLocation: `${stateName}, India`,
    topics: {
      aboutImage: defaultHero,
      foodImage: region === 'Southern' ? THEMATIC_PHOTOS.dosaCrisp : THEMATIC_PHOTOS.foodThali,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: defaultHero,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: defaultHero,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  };
}

// Contextual Resolvers for authentic item images
export function resolveDishImage(dish: FoodItem, state: StateData, visuals: StateVisualEntry): string {
  if (dish.image && dish.image.trim().length > 0) return dish.image;
  const name = dish.name.toLowerCase();

  // Gujarat authentic cuisine
  if (state.id === 'GJ' || name.includes('dhokla') || name.includes('khandvi') || name.includes('undhiyu') || name.includes('thepla') || name.includes('gujarati thali') || name.includes('fafda') || name.includes('shrikhand')) {
    return GUJARATI_THALI_IMG;
  }

  if (name.includes('pongal')) return PONGAL_IMG;
  if (name.includes('dosa')) return THEMATIC_PHOTOS.dosaCrisp;
  if (name.includes('idli') || name.includes('sambar') || name.includes('vada')) return THEMATIC_PHOTOS.idliSambar;
  if (name.includes('biryani')) return THEMATIC_PHOTOS.biryaniPot;
  if (name.includes('dal baati') || name.includes('churma') || name.includes('gatte')) return THEMATIC_PHOTOS.dalBaati;
  if (name.includes('momo') || name.includes('thukpa') || name.includes('dumpling') || name.includes('noodle')) return THEMATIC_PHOTOS.steamingMomos;
  if (name.includes('fish') || name.includes('prawn') || name.includes('crab') || name.includes('macher') || name.includes('curry')) return THEMATIC_PHOTOS.fishCurryCoast;
  if (name.includes('saag') || name.includes('makki') || name.includes('kulcha') || name.includes('chole') || name.includes('bhature') || name.includes('butter chicken') || name.includes('rogan josh')) return THEMATIC_PHOTOS.northFeast;
  if (name.includes('sweet') || name.includes('halwa') || name.includes('rosogolla') || name.includes('sandesh') || name.includes('pootharekulu') || name.includes('jalebi') || name.includes('ladoo') || name.includes('bebinca') || name.includes('ghevar')) return THEMATIC_PHOTOS.sweetsIndian;
  if (name.includes('chaat') || name.includes('kachori') || name.includes('samosa') || name.includes('litti') || name.includes('misal') || name.includes('pav')) return THEMATIC_PHOTOS.chaatSnack;
  if (name.includes('tea') || name.includes('kehwa') || name.includes('chai') || name.includes('coffee')) return THEMATIC_PHOTOS.teaGardens;

  return visuals.topics.foodImage || THEMATIC_PHOTOS.foodThali;
}

export function resolvePlaceImage(place: HeritagePlace, state: StateData, visuals: StateVisualEntry): string {
  if (place.image && place.image.trim().length > 0) return place.image;
  const name = place.name.toLowerCase();

  // Gujarat specific monuments (Authentic & distinct!)
  if (name.includes('rani ki vav') || name.includes('stepwell') || (name.includes('patan') && state.id === 'GJ')) {
    return RANI_KI_VAV_IMG;
  }
  if (name.includes('modhera') || (name.includes('sun temple') && state.id === 'GJ')) {
    return SUN_TEMPLE_MODHERA_IMG;
  }
  if (name.includes('rann') || name.includes('kutch') || name.includes('statue of unity') || name.includes('patel')) {
    return RANN_OF_KUTCH_IMG;
  }

  // Jammu & Kashmir specific monuments (Each distinct!)
  if (state.id === 'JK') {
    if (name.includes('dal') || name.includes('lake') || name.includes('shikara') || name.includes('houseboat')) {
      return JK_DAL_LAKE_IMG;
    }
    if (name.includes('martand') || name.includes('sun temple') || name.includes('avantipur') || name.includes('temple')) {
      return JK_MARTAND_TEMPLE_IMG;
    }
    if (name.includes('gulmarg') || name.includes('pahalgam') || name.includes('meadow') || name.includes('betaab') || name.includes('valley')) {
      return JK_TOPOGRAPHY_GULMARG_IMG;
    }
    if (name.includes('shalimar') || name.includes('nishat') || name.includes('mughal') || name.includes('garden')) {
      return JK_DAL_LAKE_IMG;
    }
  }

  // Odisha specific monuments (Each distinct!)
  if (name.includes('konark') || (name.includes('sun temple') && state.id === 'OD')) return KONARK_WHEEL_IMG;
  if (name.includes('jagannath') || name.includes('puri')) return JAGANNATH_IMG;
  if (name.includes('lingaraj') || name.includes('khandagiri') || name.includes('udayagiri') || name.includes('bhubaneswar')) {
    return 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80';
  }

  // Major National Iconic Monuments
  if (name.includes('taj mahal')) return TAJ_IMG;
  if (name.includes('golden temple') || name.includes('harmandir')) return GOLDEN_TEMPLE_IMG;
  if (name.includes('brihadeeswarar') || name.includes('thanjavur')) return BRIHADEESWARAR_IMG;
  if (name.includes('red fort') || name.includes('lal qila')) return RED_FORT_IMG;
  if (name.includes('hampi') || name.includes('virupaksha') || name.includes('vijayanagara')) return HAMPI_IMG;
  if (name.includes('mysore') || name.includes('amba vilas')) return MYSORE_IMG;
  if (name.includes('varanasi') || name.includes('ghat') || name.includes('kashi')) return VARANASI_IMG;
  if (name.includes('victoria') || name.includes('howrah') || name.includes('kolkata')) return THEMATIC_PHOTOS.kolkataVictoria;
  if (name.includes('charminar') || name.includes('golconda')) return THEMATIC_PHOTOS.charminarHyderabad;
  if (name.includes('church') || name.includes('basilica') || name.includes('bom jesus')) return THEMATIC_PHOTOS.goaChurch;
  if (name.includes('khajuraho')) return THEMATIC_PHOTOS.khajurahoTemple;
  if (name.includes('sanchi')) return 'https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=1200&q=80';
  if (name.includes('mahabodhi') || name.includes('bodh gaya')) return 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80';
  if (name.includes('nalanda') || name.includes('rajgir')) return 'https://images.unsplash.com/photo-1600100397608-f010e421a1ec?auto=format&fit=crop&w=1200&q=80';
  if (name.includes('shore temple') || name.includes('mamallapuram')) return 'https://images.unsplash.com/photo-1600100397608-f010e421a1ec?auto=format&fit=crop&w=1200&q=80';
  if (name.includes('badami') || name.includes('pattadakal')) return 'https://images.unsplash.com/photo-1600100397608-f010e421a1ec?auto=format&fit=crop&w=1200&q=80';
  if (name.includes('ajanta') || name.includes('ellora') || name.includes('elephanta')) return 'https://images.unsplash.com/photo-1600100397608-f010e421a1ec?auto=format&fit=crop&w=1200&q=80';
  if (name.includes('padmanabhaswamy') || name.includes('backwaters') || name.includes('alleppey')) return THEMATIC_PHOTOS.backwatersKerala;
  if (name.includes('qutb') || name.includes('humayun') || name.includes('india gate')) return THEMATIC_PHOTOS.redFortDelhi;
  if (name.includes('fort') || name.includes('palace') || name.includes('rampart') || name.includes('amber') || name.includes('mehrangarh')) return THEMATIC_PHOTOS.fortRamparts;
  if (name.includes('mountain') || name.includes('valley') || name.includes('snow') || name.includes('peak') || name.includes('himalaya') || name.includes('pass')) return THEMATIC_PHOTOS.himalayanValley;
  if (name.includes('monastery') || name.includes('gompa') || name.includes('stupa') || name.includes('buddhist')) return THEMATIC_PHOTOS.monksMonastery;
  if (name.includes('tea') || name.includes('garden') || name.includes('plantation')) return THEMATIC_PHOTOS.teaGardens;
  if (name.includes('temple') || name.includes('meenakshi') || name.includes('tirupati') || name.includes('shiva')) return THEMATIC_PHOTOS.templeGopuram;

  return visuals.topics.placesImage || visuals.heroBackdrop;
}

export function resolveFestivalImage(fest: FestivalItem, state: StateData, visuals: StateVisualEntry): string {
  if (fest.image && fest.image.trim().length > 0) return fest.image;
  const name = fest.name.toLowerCase();

  if (name.includes('pongal')) return PONGAL_IMG;
  if (name.includes('diwali') || name.includes('deepotsav') || name.includes('dev deepawali')) return VARANASI_IMG;
  if (name.includes('dasara') || name.includes('dussehra')) return MYSORE_IMG;
  if (name.includes('konark') || name.includes('rath yatra')) return KONARK_IMG;
  if (name.includes('baisakhi') || name.includes('gurpurab') || name.includes('hola mohalla')) return THEMATIC_PHOTOS.goldenTemple;
  if (name.includes('durga puja') || name.includes('kali puja')) return THEMATIC_PHOTOS.kolkataVictoria;
  if (name.includes('onam') || name.includes('boat race')) return THEMATIC_PHOTOS.backwatersKerala;
  if (name.includes('pushkar') || name.includes('desert') || name.includes('camel')) return THEMATIC_PHOTOS.desertDunes;
  if (name.includes('losar') || name.includes('hemis') || name.includes('monastery') || name.includes('tsechu')) return THEMATIC_PHOTOS.monksMonastery;
  if (name.includes('garba') || name.includes('navratri') || name.includes('ghoomar') || name.includes('bihu') || name.includes('hornbill')) return THEMATIC_PHOTOS.danceFolk;

  return visuals.topics.festivalImage || visuals.heroBackdrop;
}

export function resolveDanceImage(danceName: string, state: StateData, visuals: StateVisualEntry): string {
  const name = danceName.toLowerCase();
  if (name.includes('kathakali')) return THEMATIC_PHOTOS.danceKathakali;
  if (name.includes('bharatanatyam') || name.includes('kuchipudi') || name.includes('odissi') || name.includes('classical')) return THEMATIC_PHOTOS.danceClassical;
  if (name.includes('kathak')) return THEMATIC_PHOTOS.danceClassical;
  if (name.includes('bhangra') || name.includes('gidda') || name.includes('garba') || name.includes('ghoomar') || name.includes('bihu') || name.includes('folk') || name.includes('rouff') || name.includes('nati') || name.includes('chhau')) return THEMATIC_PHOTOS.danceFolk;
  if (name.includes('yakshagana')) return HAMPI_IMG;
  if (name.includes('cham') || name.includes('mask') || name.includes('monastery')) return THEMATIC_PHOTOS.monksMonastery;

  return visuals.topics.danceImage || THEMATIC_PHOTOS.danceClassical;
}

export function resolveDressingImage(name: string, state: StateData, visuals: StateVisualEntry): string {
  const n = name.toLowerCase();
  const id = state.id.toUpperCase();

  // Check Men's Cultural Attire First
  if (
    n.includes('men') || 
    n.includes('dhoti') || 
    n.includes('panche') || 
    n.includes('veshti') || 
    n.includes('mundu') || 
    n.includes('kurta') || 
    n.includes('angrakha') || 
    n.includes('kediyu') ||
    n.includes('chorno') ||
    n.includes('phento') ||
    n.includes('pagri') || 
    n.includes('safa') || 
    n.includes('turban') || 
    n.includes('gamucha') || 
    n.includes('gamchha') || 
    n.includes('chadha') ||
    n.includes('pheta')
  ) {
    if (id === 'GJ' || n.includes('kediyu') || n.includes('chorno')) {
      return MENS_ATTIRE_GUJARAT_IMG;
    }
    if (id === 'KA' || id === 'TN' || id === 'KL' || id === 'AP' || id === 'TG' || id === 'PY') {
      return MENS_ATTIRE_SOUTH_IMG;
    }
    if (id === 'PB' || id === 'HR' || id === 'CH' || id === 'DL') {
      return MENS_ATTIRE_PUNJAB_IMG;
    }
    if (id === 'RJ' || id === 'MP') {
      return MENS_ATTIRE_RAJASTHAN_IMG;
    }
    if (id === 'OD' || id === 'WB' || id === 'BR' || id === 'JH' || id === 'AS' || id === 'TR') {
      return MENS_ATTIRE_EASTERN_IMG;
    }
    return THEMATIC_PHOTOS.turbanJewels;
  }

  // Regional Textiles & Looms
  if (n.includes('textile') || n.includes('handloom') || n.includes('ikat') || n.includes('phulkari') || n.includes('kalamkari') || n.includes('cotton') || n.includes('chador') || n.includes('shawl') || n.includes('pheran') || n.includes('weave')) {
    return THEMATIC_PHOTOS.textileWeave;
  }

  // Women's Sarees & Attire
  if (n.includes('silk') || n.includes('saree') || n.includes('kanjeevaram') || n.includes('banarasi') || n.includes('paithani') || n.includes('patola') || n.includes('women')) {
    return THEMATIC_PHOTOS.sareeSilk;
  }

  return visuals.topics.dressingImage || THEMATIC_PHOTOS.sareeSilk;
}

export function resolveArtImage(artName: string, state: StateData, visuals: StateVisualEntry): string {
  const a = artName.toLowerCase();
  if (a.includes('metal') || a.includes('bidri') || a.includes('bell') || a.includes('brass') || a.includes('bronze') || a.includes('dokra')) return THEMATIC_PHOTOS.metalBidri;
  if (a.includes('pottery') || a.includes('terracotta') || a.includes('clay') || a.includes('toy') || a.includes('channapatna') || a.includes('wood') || a.includes('carving')) return THEMATIC_PHOTOS.craftPottery;
  if (a.includes('painting') || a.includes('thangka') || a.includes('madhubani') || a.includes('kalamkari') || a.includes('pattachitra') || a.includes('warli') || a.includes('tanjore')) return THEMATIC_PHOTOS.sareeSilk;

  return visuals.topics.artImage || THEMATIC_PHOTOS.craftPottery;
}

/**
 * Returns a dynamic high-resolution photo gallery specifically related to
 * the selected state and tab topic (Food, Places, Dressing, Festivals, Dance, Art, etc.)
 */
export function getStateTabGallery(state: StateData, tab: string): GalleryPhotoItem[] {
  const visuals = getStateVisuals(state.id, state.name, state.region);
  const gallery: GalleryPhotoItem[] = [];

  switch (tab) {
    case 'food':
      state.food.forEach((dish, idx) => {
        gallery.push({
          id: `food-${state.id}-${idx}`,
          title: dish.name,
          subtitle: `Authentic regional cuisine of ${state.name}`,
          imageUrl: resolveDishImage(dish, state, visuals),
          category: 'Regional Culinary Specialty',
          description: `${dish.description} Cultural Importance: ${dish.culturalImportance}`
        });
      });

      gallery.push({
        id: `food-${state.id}-thali`,
        title: `${state.name} Traditional Feast Table`,
        subtitle: 'Heritage culinary platter served on banana leaf or bronze kansa',
        imageUrl: visuals.topics.foodImage || THEMATIC_PHOTOS.foodThali,
        category: 'Festive Gastronomy',
        description: `Traditional dining customs in ${state.name} emphasize fresh indigenous spices, seasonal harvest vegetables, and age-old culinary wisdom.`
      });
      break;

    case 'places':
      state.places.forEach((place, idx) => {
        gallery.push({
          id: `place-${state.id}-${idx}`,
          title: place.name,
          subtitle: `${place.location} · ${place.architecturalStyle}`,
          imageUrl: resolvePlaceImage(place, state, visuals),
          category: place.isUnesco ? 'UNESCO World Heritage' : place.type,
          description: `${place.historicalDescription} Significance: ${place.culturalImportance}`
        });
      });

      gallery.push({
        id: `place-${state.id}-landscape`,
        title: visuals.landmarkTitle,
        subtitle: visuals.landmarkLocation,
        imageUrl: visuals.heroBackdrop,
        category: 'Sacred Landscape',
        description: `Panoramic view of historical monuments representing centuries of architectural mastery in ${state.name}.`
      });
      break;

    case 'dressing':
      gallery.push({
        id: `dress-${state.id}-women`,
        title: state.dressing.womenClothing.name,
        subtitle: `Traditional women's attire of ${state.name}`,
        imageUrl: resolveDressingImage(state.dressing.womenClothing.name, state, visuals),
        category: 'Handloom & Attire',
        description: `${state.dressing.womenClothing.description} ${state.dressing.womenClothing.sareeStyles ? `Drape: ${state.dressing.womenClothing.sareeStyles}` : ''}`
      });

      gallery.push({
        id: `dress-${state.id}-men`,
        title: state.dressing.menClothing.name,
        subtitle: `Traditional men's attire of ${state.name}`,
        imageUrl: resolveDressingImage(state.dressing.menClothing.name, state, visuals),
        category: 'Traditional Attire',
        description: state.dressing.menClothing.description
      });

      state.dressing.regionalTextiles.forEach((textile, idx) => {
        gallery.push({
          id: `textile-${state.id}-${idx}`,
          title: textile.name,
          subtitle: `Heritage textile weave of ${state.name}`,
          imageUrl: resolveDressingImage(textile.name, state, visuals),
          category: 'Textile Art',
          description: textile.description
        });
      });
      break;

    case 'festivals':
      state.festivals.forEach((fest, idx) => {
        gallery.push({
          id: `fest-${state.id}-${idx}`,
          title: fest.name,
          subtitle: `Celebrated in ${fest.timeOfYear}`,
          imageUrl: resolveFestivalImage(fest, state, visuals),
          category: 'Grand Festival',
          description: `${fest.description} Cultural Importance: ${fest.culturalImportance}`
        });
      });

      gallery.push({
        id: `fest-${state.id}-celebration`,
        title: `${state.name} Community Celebration`,
        subtitle: 'Living seasonal rhythms and temple raths',
        imageUrl: visuals.heroBackdrop,
        category: 'Seasonal Tradition',
        description: `Grand communal unity, sacred processions, and joyous family reunions during annual festivals in ${state.name}.`
      });
      break;

    case 'dance':
      gallery.push({
        id: `dance-${state.id}-highlight`,
        title: state.danceMusic.highlightDance.name,
        subtitle: `${state.danceMusic.highlightDance.category} Dance of ${state.name}`,
        imageUrl: resolveDanceImage(state.danceMusic.highlightDance.name, state, visuals),
        category: 'Performing Arts',
        description: state.danceMusic.highlightDance.description
      });

      if (state.danceMusic.classicalDances.length > 0) {
        gallery.push({
          id: `dance-${state.id}-classical`,
          title: state.danceMusic.classicalDances[0],
          subtitle: 'Sacred classical temple dance tradition',
          imageUrl: resolveDanceImage(state.danceMusic.classicalDances[0], state, visuals),
          category: 'Classical Dance',
          description: `Codified in ancient Natya Shastra, featuring precise geometrical postures, eye expressions, and rhythmic footwork.`
        });
      }

      if (state.danceMusic.folkDances.length > 0) {
        gallery.push({
          id: `dance-${state.id}-folk`,
          title: state.danceMusic.folkDances[0],
          subtitle: 'Energetic community folk dance',
          imageUrl: resolveDanceImage(state.danceMusic.folkDances[0], state, visuals),
          category: 'Folk Dance',
          description: `Vibrant communal performance celebrated during harvest festivals and wedding ceremonies across ${state.name}.`
        });
      }

      gallery.push({
        id: `dance-${state.id}-music`,
        title: `Musical Instruments: ${state.danceMusic.instruments.slice(0, 3).join(', ')}`,
        subtitle: 'Traditional acoustic rhythm and melodic heritage',
        imageUrl: THEMATIC_PHOTOS.metalBidri,
        category: 'Musical Heritage',
        description: state.danceMusic.musicalTraditions
      });
      break;

    case 'art':
      state.artHandicrafts.forEach((craft, idx) => {
        gallery.push({
          id: `craft-${state.id}-${idx}`,
          title: craft.name,
          subtitle: `${craft.type} Craft of ${state.name}`,
          imageUrl: resolveArtImage(craft.name, state, visuals),
          category: craft.type,
          description: `${craft.description} Cultural Importance: ${craft.culturalImportance}`
        });
      });
      break;

    case 'culture':
      gallery.push({
        id: `culture-${state.id}-1`,
        title: `Sacred Customs of ${state.name}`,
        subtitle: 'Living daily rituals and hospitable traditions',
        imageUrl: visuals.topics.aboutImage || visuals.heroBackdrop,
        category: 'Living Heritage',
        description: state.culture.customs.join('. ')
      });
      gallery.push({
        id: `culture-${state.id}-2`,
        title: `Folk Traditions & Lore`,
        subtitle: 'Ancestral storytelling and community bonding',
        imageUrl: visuals.topics.danceImage || THEMATIC_PHOTOS.danceFolk,
        category: 'Folk Lore',
        description: state.culture.folkTraditions.join('. ')
      });
      gallery.push({
        id: `culture-${state.id}-3`,
        title: `Local Lifestyle in ${state.name}`,
        subtitle: 'Harmony between nature, faith, and arts',
        imageUrl: visuals.heroBackdrop,
        category: 'Community Life',
        description: state.culture.localLifestyle
      });
      break;

    case 'about':
    default:
      gallery.push({
        id: `about-${state.id}-1`,
        title: visuals.landmarkTitle,
        subtitle: visuals.landmarkLocation,
        imageUrl: visuals.heroBackdrop,
        category: 'Landmark Landscape',
        description: state.about.introduction
      });
      gallery.push({
        id: `about-${state.id}-2`,
        title: `Historical Heritage of ${state.name}`,
        subtitle: `Dynastic architecture & sacred sites`,
        imageUrl: visuals.topics.placesImage || visuals.heroBackdrop,
        category: 'Historic Architecture',
        description: state.about.historicalBackground
      });
      gallery.push({
        id: `about-${state.id}-3`,
        title: `Living Traditions & Cultural Identity`,
        subtitle: state.about.importantTraditions.slice(0, 2).join(' · '),
        imageUrl: visuals.topics.dressingImage || visuals.heroBackdrop,
        category: 'Cultural Identity',
        description: state.about.culturalIdentity
      });
      break;
  }

  return gallery;
}
