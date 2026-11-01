import { StateData } from '../types/culture';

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

// Local high-fidelity generated images
const TAJ_IMG = '/src/assets/images/hero_taj_mahal_1793516991379.jpg';
const HAMPI_IMG = '/src/assets/images/hero_hampi_ruins_1793516992820.jpg';
const MYSORE_IMG = '/src/assets/images/hero_mysore_palace_1793516993512.jpg';
const VARANASI_IMG = '/src/assets/images/hero_varanasi_ghats_1793516993529.jpg';
const KONARK_IMG = '/src/assets/images/hero_konark_temple_1793516993610.jpg';
const PONGAL_IMG = '/src/assets/images/festival_pongal_tamil_nadu_1793519817527.jpg';

// Curated high-resolution thematic photography
const THEMATIC_PHOTOS = {
  foodThali: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=1000&q=80',
  dosaCrisp: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80',
  idliSambar: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80',
  dalBaati: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1000&q=80',
  chaatSnack: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=80',
  biryaniPot: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
  sweetsIndian: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=1000&q=80',

  templeGopuram: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80',
  fortRamparts: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80',
  palaceCourtyard: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1000&q=80',
  mountainPeak: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1000&q=80',
  backwatersKerala: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80',
  desertDunes: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1000&q=80',
  teaGardens: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80',

  sareeSilk: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
  textileWeave: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=80',
  turbanJewels: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80',
  craftPottery: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
  metalBidri: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?auto=format&fit=crop&w=1000&q=80',

  danceClassical: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=1000&q=80',
  danceKathakali: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
  danceFolk: 'https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=1000&q=80',
  festivalFire: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80',
  monksMonastery: 'https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=1000&q=80',
};

export const STATE_VISUALS_MAP: Record<string, StateVisualEntry> = {
  KA: {
    heroBackdrop: MYSORE_IMG,
    landmarkTitle: 'Mysore Palace & Hampi Monolithic Chariot',
    landmarkLocation: 'Mysuru & Vijayanagara, Karnataka',
    topics: {
      aboutImage: HAMPI_IMG,
      foodImage: THEMATIC_PHOTOS.dosaCrisp,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: MYSORE_IMG,
      danceImage: HAMPI_IMG,
      placesImage: HAMPI_IMG,
      artImage: THEMATIC_PHOTOS.metalBidri,
    }
  },
  TN: {
    heroBackdrop: THEMATIC_PHOTOS.templeGopuram,
    landmarkTitle: 'Brihadeeswarar Temple & Meenakshi Amman',
    landmarkLocation: 'Thanjavur & Madurai, Tamil Nadu',
    topics: {
      aboutImage: THEMATIC_PHOTOS.templeGopuram,
      foodImage: THEMATIC_PHOTOS.idliSambar,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: PONGAL_IMG,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: THEMATIC_PHOTOS.templeGopuram,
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
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceKathakali,
      placesImage: THEMATIC_PHOTOS.backwatersKerala,
      artImage: THEMATIC_PHOTOS.metalBidri,
    }
  },
  RJ: {
    heroBackdrop: THEMATIC_PHOTOS.fortRamparts,
    landmarkTitle: 'Amber Palace & Mehrangarh Fort',
    landmarkLocation: 'Jaipur & Jodhpur, Rajasthan',
    topics: {
      aboutImage: THEMATIC_PHOTOS.fortRamparts,
      foodImage: THEMATIC_PHOTOS.dalBaati,
      dressingImage: THEMATIC_PHOTOS.turbanJewels,
      festivalImage: THEMATIC_PHOTOS.desertDunes,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.fortRamparts,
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
  OD: {
    heroBackdrop: KONARK_IMG,
    landmarkTitle: 'Sun Temple of Konark & Jagannath Puri',
    landmarkLocation: 'Puri District, Odisha',
    topics: {
      aboutImage: KONARK_IMG,
      foodImage: THEMATIC_PHOTOS.sweetsIndian,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: KONARK_IMG,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: KONARK_IMG,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  MH: {
    heroBackdrop: THEMATIC_PHOTOS.palaceCourtyard,
    landmarkTitle: 'Gateway of India, Ajanta & Ellora Caves',
    landmarkLocation: 'Mumbai & Sambhaji Nagar, Maharashtra',
    topics: {
      aboutImage: THEMATIC_PHOTOS.palaceCourtyard,
      foodImage: THEMATIC_PHOTOS.chaatSnack,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.palaceCourtyard,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  GJ: {
    heroBackdrop: THEMATIC_PHOTOS.templeGopuram,
    landmarkTitle: 'Rani ki Vav & Great Rann of Kutch',
    landmarkLocation: 'Patan & Kutch, Gujarat',
    topics: {
      aboutImage: THEMATIC_PHOTOS.templeGopuram,
      foodImage: THEMATIC_PHOTOS.chaatSnack,
      dressingImage: THEMATIC_PHOTOS.turbanJewels,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.templeGopuram,
      artImage: THEMATIC_PHOTOS.textileWeave,
    }
  },
  PB: {
    heroBackdrop: THEMATIC_PHOTOS.palaceCourtyard,
    landmarkTitle: 'Harmandir Sahib (Golden Temple)',
    landmarkLocation: 'Amritsar, Punjab',
    topics: {
      aboutImage: THEMATIC_PHOTOS.palaceCourtyard,
      foodImage: THEMATIC_PHOTOS.dalBaati,
      dressingImage: THEMATIC_PHOTOS.turbanJewels,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.palaceCourtyard,
      artImage: THEMATIC_PHOTOS.metalBidri,
    }
  },
  DL: {
    heroBackdrop: TAJ_IMG,
    landmarkTitle: 'India Gate & Qutb Minar',
    landmarkLocation: 'New Delhi',
    topics: {
      aboutImage: TAJ_IMG,
      foodImage: THEMATIC_PHOTOS.chaatSnack,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: TAJ_IMG,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: TAJ_IMG,
      artImage: THEMATIC_PHOTOS.metalBidri,
    }
  },
  JK: {
    heroBackdrop: THEMATIC_PHOTOS.mountainPeak,
    landmarkTitle: 'Dal Lake & Floating Shikaras',
    landmarkLocation: 'Srinagar, Jammu and Kashmir',
    topics: {
      aboutImage: THEMATIC_PHOTOS.mountainPeak,
      foodImage: THEMATIC_PHOTOS.biryaniPot,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.mountainPeak,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.mountainPeak,
      artImage: THEMATIC_PHOTOS.metalBidri,
    }
  },
  LA: {
    heroBackdrop: THEMATIC_PHOTOS.mountainPeak,
    landmarkTitle: 'Pangong Tso & Thiksey Gompa',
    landmarkLocation: 'Leh, Ladakh',
    topics: {
      aboutImage: THEMATIC_PHOTOS.mountainPeak,
      foodImage: THEMATIC_PHOTOS.foodThali,
      dressingImage: THEMATIC_PHOTOS.textileWeave,
      festivalImage: THEMATIC_PHOTOS.monksMonastery,
      danceImage: THEMATIC_PHOTOS.monksMonastery,
      placesImage: THEMATIC_PHOTOS.mountainPeak,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  WB: {
    heroBackdrop: THEMATIC_PHOTOS.palaceCourtyard,
    landmarkTitle: 'Victoria Memorial & Howrah Bridge',
    landmarkLocation: 'Kolkata, West Bengal',
    topics: {
      aboutImage: THEMATIC_PHOTOS.palaceCourtyard,
      foodImage: THEMATIC_PHOTOS.sweetsIndian,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceFolk,
      placesImage: THEMATIC_PHOTOS.palaceCourtyard,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  },
  AS: {
    heroBackdrop: THEMATIC_PHOTOS.teaGardens,
    landmarkTitle: 'Kaziranga & Brahmaputra Green Valleys',
    landmarkLocation: 'Golaghat, Assam',
    topics: {
      aboutImage: THEMATIC_PHOTOS.teaGardens,
      foodImage: THEMATIC_PHOTOS.foodThali,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: THEMATIC_PHOTOS.festivalFire,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: THEMATIC_PHOTOS.teaGardens,
      artImage: THEMATIC_PHOTOS.metalBidri,
    }
  }
};

export function getStateVisuals(stateId: string, stateName: string, region: string): StateVisualEntry {
  if (STATE_VISUALS_MAP[stateId]) {
    return STATE_VISUALS_MAP[stateId];
  }

  let defaultHero = HAMPI_IMG;
  if (region === 'Northern' || region === 'Union Territory') defaultHero = TAJ_IMG;
  else if (region === 'Southern') defaultHero = MYSORE_IMG;
  else if (region === 'Eastern') defaultHero = KONARK_IMG;
  else if (region === 'Central' || region === 'Western') defaultHero = VARANASI_IMG;

  return {
    heroBackdrop: defaultHero,
    landmarkTitle: `${stateName} Heritage Landscape`,
    landmarkLocation: `${stateName}, India`,
    topics: {
      aboutImage: defaultHero,
      foodImage: THEMATIC_PHOTOS.foodThali,
      dressingImage: THEMATIC_PHOTOS.sareeSilk,
      festivalImage: defaultHero,
      danceImage: THEMATIC_PHOTOS.danceClassical,
      placesImage: defaultHero,
      artImage: THEMATIC_PHOTOS.craftPottery,
    }
  };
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
      // 1. Each authentic dish from state data
      state.food.forEach((dish, idx) => {
        const dishImages = [
          THEMATIC_PHOTOS.foodThali,
          THEMATIC_PHOTOS.dosaCrisp,
          THEMATIC_PHOTOS.idliSambar,
          THEMATIC_PHOTOS.dalBaati,
          THEMATIC_PHOTOS.biryaniPot,
          THEMATIC_PHOTOS.sweetsIndian,
        ];
        gallery.push({
          id: `food-${state.id}-${idx}`,
          title: dish.name,
          subtitle: `Authentic regional cuisine of ${state.name}`,
          imageUrl: dish.image || dishImages[idx % dishImages.length],
          category: 'Regional Culinary Specialty',
          description: `${dish.description} Cultural Importance: ${dish.culturalImportance}`
        });
      });

      // 2. Add traditional preparation / feast atmosphere photo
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
      // 1. Each monument & temple from state data
      state.places.forEach((place, idx) => {
        const placeImages = [
          visuals.topics.placesImage || HAMPI_IMG,
          visuals.heroBackdrop,
          TAJ_IMG,
          KONARK_IMG,
          MYSORE_IMG,
          THEMATIC_PHOTOS.templeGopuram,
        ];
        gallery.push({
          id: `place-${state.id}-${idx}`,
          title: place.name,
          subtitle: `${place.location} · ${place.architecturalStyle}`,
          imageUrl: place.image || placeImages[idx % placeImages.length],
          category: place.isUnesco ? 'UNESCO World Heritage' : place.type,
          description: `${place.historicalDescription} Significance: ${place.culturalImportance}`
        });
      });

      // 2. Add panoramic vista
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
      // 1. Men & Women attire
      gallery.push({
        id: `dress-${state.id}-women`,
        title: state.dressing.womenClothing.name,
        subtitle: `Traditional women's attire of ${state.name}`,
        imageUrl: visuals.topics.dressingImage || THEMATIC_PHOTOS.sareeSilk,
        category: 'Handloom & Attire',
        description: `${state.dressing.womenClothing.description} ${state.dressing.womenClothing.sareeStyles ? `Drape: ${state.dressing.womenClothing.sareeStyles}` : ''}`
      });

      gallery.push({
        id: `dress-${state.id}-men`,
        title: state.dressing.menClothing.name,
        subtitle: `Traditional men's attire of ${state.name}`,
        imageUrl: THEMATIC_PHOTOS.turbanJewels,
        category: 'Traditional Attire',
        description: state.dressing.menClothing.description
      });

      // 2. Each regional textile
      state.dressing.regionalTextiles.forEach((textile, idx) => {
        gallery.push({
          id: `textile-${state.id}-${idx}`,
          title: textile.name,
          subtitle: `Heritage textile weave of ${state.name}`,
          imageUrl: idx % 2 === 0 ? THEMATIC_PHOTOS.sareeSilk : THEMATIC_PHOTOS.textileWeave,
          category: 'Textile Art',
          description: textile.description
        });
      });
      break;

    case 'festivals':
      state.festivals.forEach((fest, idx) => {
        const festImages = [
          visuals.topics.festivalImage || MYSORE_IMG,
          THEMATIC_PHOTOS.festivalFire,
          VARANASI_IMG,
          THEMATIC_PHOTOS.desertDunes,
        ];
        gallery.push({
          id: `fest-${state.id}-${idx}`,
          title: fest.name,
          subtitle: `Celebrated in ${fest.timeOfYear}`,
          imageUrl: fest.image || festImages[idx % festImages.length],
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
      // 1. Highlight dance
      gallery.push({
        id: `dance-${state.id}-highlight`,
        title: state.danceMusic.highlightDance.name,
        subtitle: `${state.danceMusic.highlightDance.category} Dance of ${state.name}`,
        imageUrl: visuals.topics.danceImage || THEMATIC_PHOTOS.danceClassical,
        category: 'Performing Arts',
        description: state.danceMusic.highlightDance.description
      });

      // 2. Classical & Folk forms
      if (state.danceMusic.classicalDances.length > 0) {
        gallery.push({
          id: `dance-${state.id}-classical`,
          title: state.danceMusic.classicalDances[0],
          subtitle: 'Sacred classical temple dance tradition',
          imageUrl: THEMATIC_PHOTOS.danceClassical,
          category: 'Classical Dance',
          description: `Codified in ancient Natya Shastra, featuring precise geometrical postures, eye expressions, and rhythmic footwork.`
        });
      }

      if (state.danceMusic.folkDances.length > 0) {
        gallery.push({
          id: `dance-${state.id}-folk`,
          title: state.danceMusic.folkDances[0],
          subtitle: 'Energetic community folk dance',
          imageUrl: THEMATIC_PHOTOS.danceFolk,
          category: 'Folk Dance',
          description: `Vibrant communal performance celebrated during harvest festivals and wedding ceremonies across ${state.name}.`
        });
      }

      // 3. Musical Instruments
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
        const craftImages = [
          THEMATIC_PHOTOS.craftPottery,
          THEMATIC_PHOTOS.metalBidri,
          visuals.topics.artImage || THEMATIC_PHOTOS.sareeSilk,
          THEMATIC_PHOTOS.textileWeave,
        ];
        gallery.push({
          id: `craft-${state.id}-${idx}`,
          title: craft.name,
          subtitle: `${craft.type} Craft of ${state.name}`,
          imageUrl: craft.image || craftImages[idx % craftImages.length],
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
        imageUrl: THEMATIC_PHOTOS.danceFolk,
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
        imageUrl: visuals.topics.aboutImage || HAMPI_IMG,
        category: 'Historic Architecture',
        description: state.about.historicalBackground
      });
      gallery.push({
        id: `about-${state.id}-3`,
        title: `Living Traditions & Cultural Identity`,
        subtitle: state.about.importantTraditions.slice(0, 2).join(' · '),
        imageUrl: THEMATIC_PHOTOS.templeGopuram,
        category: 'Cultural Identity',
        description: state.about.culturalIdentity
      });
      break;
  }

  return gallery;
}
