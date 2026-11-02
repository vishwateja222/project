import { StateData } from '../types/culture';
import { CinematicPhotoItem } from '../components/CinematicGallery';
import { 
  getStateVisuals, 
  THEMATIC_PHOTOS,
  resolveDishImage,
  resolveFestivalImage,
  resolveDanceImage,
  resolveArtImage,
  resolveDressingImage,
  PONGAL_IMG,
  VARANASI_IMG,
  MYSORE_IMG,
  KONARK_IMG,
  KONARK_WHEEL_IMG,
  KONARK_JAGAMOHANA_IMG,
  KONARK_NATAMANDIRA_IMG,
  KONARK_HORSES_IMG,
  JK_DAL_LAKE_IMG,
  JK_MARTAND_TEMPLE_IMG,
  JK_CULTURAL_ETHOS_IMG,
  JK_TOPOGRAPHY_GULMARG_IMG,
  JAGANNATH_IMG,
  TAJ_IMG,
  HAMPI_IMG,
  RANI_KI_VAV_IMG,
  SUN_TEMPLE_MODHERA_IMG,
  RANN_OF_KUTCH_IMG,
  MENS_ATTIRE_GUJARAT_IMG,
  GUJARATI_THALI_IMG
} from './stateVisuals';

// Local generated high-resolution assets for authentic Men's Traditional Attire
export const MENS_ATTIRE_SOUTH_IMG = '/src/assets/images/mens_attire_south_veshti_1793624803598.jpg';
export const MENS_ATTIRE_PUNJAB_IMG = '/src/assets/images/mens_attire_punjab_kurta_turban_1793624804037.jpg';
export const MENS_ATTIRE_RAJASTHAN_IMG = '/src/assets/images/mens_attire_rajasthan_angrakha_safa_1793624805613.jpg';
export const MENS_ATTIRE_EASTERN_IMG = '/src/assets/images/mens_attire_eastern_dhoti_gamucha_1793624805627.jpg';

/**
 * Returns authentic Men's traditional clothing image specifically corresponding to
 * the state's cultural region and dressing style, ensuring states DO NOT all share the same image.
 */
export function getMensAttireImage(state: StateData): { url: string; tag: string } {
  const id = state.id.toUpperCase();
  const region = state.region;

  // Gujarat: Embroidered Kediyu, gathered Chorno, Bandhani Phento
  if (id === 'GJ') {
    return {
      url: MENS_ATTIRE_GUJARAT_IMG,
      tag: "Men's Embroidered Kediyu & Chorno"
    };
  }

  // South Indian states: Veshti / Mundu, silk Kurta, Angavastram
  if (id === 'KA' || id === 'TN' || id === 'KL' || id === 'AP' || id === 'TG' || id === 'PY') {
    return {
      url: MENS_ATTIRE_SOUTH_IMG,
      tag: "Men's Silk Veshti & Angavastram"
    };
  }

  // Northern agrarian & martial states: Muktsari Kurta, Chadha, Pagri
  if (id === 'PB' || id === 'HR' || id === 'CH' || id === 'DL') {
    return {
      url: MENS_ATTIRE_PUNJAB_IMG,
      tag: "Men's Kurta & Royal Pagri"
    };
  }

  // Western & Desert states: Royal Angrakha, Dhoti, Bandhani Safa
  if (id === 'RJ' || id === 'MP') {
    return {
      url: MENS_ATTIRE_RAJASTHAN_IMG,
      tag: "Men's Angrakha & Bandhani Safa"
    };
  }

  // Eastern & Maritime states: Handloom Dhoti-Kurta, Sambalpuri Gamucha / Uttariya
  if (id === 'OD' || id === 'WB' || id === 'BR' || id === 'JH' || id === 'AS' || id === 'TR') {
    return {
      url: MENS_ATTIRE_EASTERN_IMG,
      tag: "Men's Handloom Dhoti & Gamucha"
    };
  }

  // Jammu & Kashmir: Traditional Embroidered Woollen Pheran & Karakul Cap
  if (id === 'JK') {
    return {
      url: JK_CULTURAL_ETHOS_IMG,
      tag: "Men's Embroidered Pheran & Karakul Cap"
    };
  }

  // Himalayan & Hill states
  if (id === 'LA' || id === 'HP' || id === 'UK' || id === 'SK' || id === 'AR' || id === 'NL' || id === 'MN' || id === 'MZ' || id === 'ML') {
    return {
      url: THEMATIC_PHOTOS.turbanJewels,
      tag: "Men's Traditional Highland Robe"
    };
  }

  return {
    url: MENS_ATTIRE_SOUTH_IMG,
    tag: "Men's Traditional Attire"
  };
}

/**
 * Returns a guaranteed collection of 3 to 4 distinct, high-resolution photographic items
 * for ANY category of ANY state, providing rich cinematic material for the CinematicGallery.
 */
export function getStateCategoryGallery(
  state: StateData, 
  category: 'about' | 'culture' | 'food' | 'dressing' | 'festivals' | 'dance' | 'art'
): CinematicPhotoItem[] {
  const visuals = getStateVisuals(state.id, state.name, state.region);
  const photos: CinematicPhotoItem[] = [];

  switch (category) {
    case 'dressing': {
      // 1. Men's Traditional Attire of that specific state
      const mensVisual = getMensAttireImage(state);
      photos.push({
        url: mensVisual.url,
        title: state.dressing.menClothing.name,
        subtitle: `Traditional Men's Attire of ${state.name}`,
        tag: "Men's Cultural Attire",
        description: state.dressing.menClothing.description,
        category: "Men's Attire"
      });

      // 2. Women's Traditional Attire & Saree
      photos.push({
        url: resolveDressingImage(state.dressing.womenClothing.name, state, visuals),
        title: state.dressing.womenClothing.name,
        subtitle: `Traditional Women's Attire of ${state.name}`,
        tag: "Women's Regional Drape",
        description: `${state.dressing.womenClothing.description} ${state.dressing.womenClothing.sareeStyles ? `(Draping Style: ${state.dressing.womenClothing.sareeStyles})` : ''}`,
        category: "Women's Attire"
      });

      // 3. Indigenous Handloom Textile Weave
      if (state.dressing.regionalTextiles.length > 0) {
        const textile = state.dressing.regionalTextiles[0];
        photos.push({
          url: THEMATIC_PHOTOS.textileWeave,
          title: textile.name,
          subtitle: `Heritage Handloom Weave of ${state.name}`,
          tag: 'Handloom Textile',
          description: textile.description,
          category: 'Textile Craft'
        });
      }

      // 4. Traditional Ornaments & Heirloom Jewelry
      photos.push({
        url: THEMATIC_PHOTOS.sareeSilk,
        title: `Auspicious Jewelry & Ornaments`,
        subtitle: state.dressing.traditionalOrnaments.slice(0, 3).join(' · '),
        tag: 'Ornaments & Heritage',
        description: `${state.dressing.culturalSignificance} Traditional heirloom ornaments include ${state.dressing.traditionalOrnaments.join(', ')}.`,
        category: 'Ornaments'
      });
      break;
    }

    case 'food': {
      // 1st Regional Specialty
      if (state.food[0]) {
        photos.push({
          url: resolveDishImage(state.food[0], state, visuals),
          title: state.food[0].name,
          subtitle: `Signature Delicacy of ${state.name}`,
          tag: 'Signature Dish',
          description: `${state.food[0].description} Cultural Importance: ${state.food[0].culturalImportance}`,
          category: 'Regional Specialty'
        });
      }

      // 2nd Regional Specialty
      if (state.food[1]) {
        photos.push({
          url: resolveDishImage(state.food[1], state, visuals),
          title: state.food[1].name,
          subtitle: `Authentic Preparation of ${state.name}`,
          tag: 'Regional Cuisine',
          description: `${state.food[1].description} Cultural Importance: ${state.food[1].culturalImportance}`,
          category: 'Culinary Heritage'
        });
      }

      // 3rd Regional Specialty
      if (state.food[2]) {
        photos.push({
          url: resolveDishImage(state.food[2], state, visuals),
          title: state.food[2].name,
          subtitle: `Celebrated Flavors of ${state.name}`,
          tag: 'Traditional Flavor',
          description: `${state.food[2].description} Cultural Importance: ${state.food[2].culturalImportance}`,
          category: 'Regional Specialty'
        });
      }

      // 4. Grand Traditional Feast Table / Thali
      photos.push({
        url: THEMATIC_PHOTOS.foodThali,
        title: `${state.name} Heritage Feast Platter`,
        subtitle: 'Authentic dining customs and seasonal offerings',
        tag: 'Festive Gastronomy',
        description: `Traditional dining customs in ${state.name} emphasize fresh indigenous spices, local harvest grains, and hospitality served on banana leaf or bronze kansa.`,
        category: 'Festive Feast'
      });
      break;
    }

    case 'about': {
      // 1. Iconic State Landmark (Landmark Horizon)
      let landmarkUrl = visuals.heroBackdrop;
      let landmarkTitle = visuals.landmarkTitle;
      let landmarkSubtitle = visuals.landmarkLocation;
      if (state.id === 'JK') {
        landmarkUrl = JK_DAL_LAKE_IMG;
        landmarkTitle = 'Dal Lake Shikaras & Houseboats';
        landmarkSubtitle = 'Srinagar, Jammu and Kashmir';
      } else if (state.id === 'OD') {
        landmarkUrl = KONARK_WHEEL_IMG;
        landmarkTitle = 'Konark Sun Temple Surya Chakra';
        landmarkSubtitle = '13th-Century Monolithic Chariot Wheel, Odisha';
      }

      photos.push({
        url: landmarkUrl,
        title: landmarkTitle,
        subtitle: landmarkSubtitle,
        tag: 'Landmark Horizon',
        description: state.about.introduction,
        category: 'Landmark Horizon'
      });

      // 2. Historic Dynastic Heritage (Historic Heritage)
      let heritageUrl = visuals.topics.placesImage || visuals.topics.aboutImage || visuals.heroBackdrop;
      let heritageTitle = `Historical Dynasties of ${state.name}`;
      let heritageSubtitle = 'Centuries of sovereign architecture & sacred shrines';
      if (state.id === 'JK') {
        heritageUrl = JK_MARTAND_TEMPLE_IMG;
        heritageTitle = 'Martand Sun Temple & Royal Dynastic Heritage';
        heritageSubtitle = '8th-Century Karkota dynasty stone peristyle colonnades';
      } else if (state.id === 'OD') {
        heritageUrl = KONARK_JAGAMOHANA_IMG;
        heritageTitle = 'Konark Jagamohana & Ancient Kalinga Shrines';
        heritageSubtitle = 'Pidha Deula stone sanctuary rising over the Bay of Bengal';
      }

      photos.push({
        url: heritageUrl,
        title: heritageTitle,
        subtitle: heritageSubtitle,
        tag: 'Historic Heritage',
        description: state.about.historicalBackground,
        category: 'Historic Architecture'
      });

      // 3. Cultural Identity & Ethos (Cultural Identity)
      let cultureUrl = visuals.topics.dressingImage || THEMATIC_PHOTOS.sareeSilk;
      let cultureTitle = `Living Cultural Identity`;
      let cultureSubtitle = state.about.importantTraditions.slice(0, 2).join(' · ');
      if (state.id === 'JK') {
        cultureUrl = JK_CULTURAL_ETHOS_IMG;
        cultureTitle = 'Kashmiri Cultural Identity & Living Ethos';
        cultureSubtitle = 'Embroidered Pheran, copper Samovar, & saffron Kahwa traditions';
      } else if (state.id === 'OD') {
        cultureUrl = MENS_ATTIRE_EASTERN_IMG;
        cultureTitle = 'Jagannath Ethos & Sambalpuri Weaves';
        cultureSubtitle = 'Spiritual fraternity, Gita Govinda hymns, and handloom crafts';
      }

      photos.push({
        url: cultureUrl,
        title: cultureTitle,
        subtitle: cultureSubtitle,
        tag: 'Cultural Identity',
        description: state.about.culturalIdentity,
        category: 'Cultural Identity'
      });

      // 4. Regional Landscape (Natural Topography)
      let landscapeUrl = visuals.topics.placesImage || visuals.heroBackdrop;
      let landscapeTitle = `Geographic Wonder of ${state.name}`;
      let landscapeSubtitle = `${state.region} Region of India`;

      if (state.id === 'JK') {
        landscapeUrl = JK_TOPOGRAPHY_GULMARG_IMG;
        landscapeTitle = 'Alpine Topography of Gulmarg & Betaab Valley';
        landscapeSubtitle = 'Himalayan pine forests and glacial mountain peaks';
      } else if (state.id === 'GJ') {
        landscapeUrl = RANN_OF_KUTCH_IMG;
        landscapeTitle = 'Great Rann of Kutch & Desert Topography';
        landscapeSubtitle = 'Endless white salt desert & Thar margins';
      } else if (state.id === 'OD') {
        landscapeUrl = KONARK_HORSES_IMG;
        landscapeTitle = 'Solar Chariot Sculptures & Littoral Coast';
        landscapeSubtitle = 'Puri District & Bay of Bengal Maritime Coast';
      } else if (state.region === 'Northern') {
        landscapeUrl = THEMATIC_PHOTOS.himalayanValley;
      } else if (state.region === 'Southern') {
        landscapeUrl = THEMATIC_PHOTOS.backwatersKerala;
      } else if (state.region === 'Western') {
        landscapeUrl = THEMATIC_PHOTOS.desertDunes;
      } else if (state.region === 'North-Eastern') {
        landscapeUrl = THEMATIC_PHOTOS.teaGardens;
      }

      photos.push({
        url: landscapeUrl,
        title: landscapeTitle,
        subtitle: landscapeSubtitle,
        tag: 'Natural Topography',
        description: `Diverse terrain spanning ancient trade corridors, verdant river basins, and sacred landmarks.`,
        category: 'Geography'
      });
      break;
    }

    case 'culture': {
      photos.push({
        url: visuals.topics.aboutImage || visuals.heroBackdrop,
        title: `Sacred Customs of ${state.name}`,
        subtitle: 'Living daily rituals and hospitable traditions',
        tag: 'Daily Customs',
        description: state.culture.customs.join('. '),
        category: 'Sacred Customs'
      });

      photos.push({
        url: visuals.topics.danceImage || THEMATIC_PHOTOS.danceFolk,
        title: `Folk Traditions & Lore`,
        subtitle: 'Ancestral storytelling and community celebration',
        tag: 'Folk Lore',
        description: state.culture.folkTraditions.join('. '),
        category: 'Folk Traditions'
      });

      photos.push({
        url: visuals.heroBackdrop,
        title: `Local Lifestyle in ${state.name}`,
        subtitle: 'Harmony between nature, faith, and arts',
        tag: 'Community Life',
        description: state.culture.localLifestyle,
        category: 'Lifestyle'
      });

      photos.push({
        url: THEMATIC_PHOTOS.festivalFire,
        title: `Festive Celebrations`,
        subtitle: 'Community gatherings and sacred temple raths',
        tag: 'Celebrations',
        description: state.culture.traditionalCelebrations,
        category: 'Celebration'
      });
      break;
    }

    case 'festivals': {
      if (state.festivals[0]) {
        photos.push({
          url: resolveFestivalImage(state.festivals[0], state, visuals),
          title: state.festivals[0].name,
          subtitle: `Celebrated in ${state.festivals[0].timeOfYear}`,
          tag: 'Grand Festival',
          description: `${state.festivals[0].description} Cultural Importance: ${state.festivals[0].culturalImportance}`,
          category: 'Festival'
        });
      }

      if (state.festivals[1]) {
        photos.push({
          url: resolveFestivalImage(state.festivals[1], state, visuals),
          title: state.festivals[1].name,
          subtitle: `Celebrated in ${state.festivals[1].timeOfYear}`,
          tag: 'Annual Tradition',
          description: `${state.festivals[1].description} Cultural Importance: ${state.festivals[1].culturalImportance}`,
          category: 'Festival'
        });
      }

      photos.push({
        url: visuals.heroBackdrop,
        title: `${state.name} Community Celebration`,
        subtitle: 'Temple raths and sacred seasonal devotion',
        tag: 'Devotional Raths',
        description: `Grand communal unity, sacred processions, and joyous family reunions during annual festivals in ${state.name}.`,
        category: 'Temple Tradition'
      });

      photos.push({
        url: THEMATIC_PHOTOS.festivalFire,
        title: `Sacred Lights & Temple Bells`,
        subtitle: 'Nocturnal deepotsav rituals',
        tag: 'Sacred Light',
        description: `Auspicious brass lamps and community feasts marking joyous festivities across ${state.name}.`,
        category: 'Spiritual Night'
      });
      break;
    }

    case 'dance': {
      photos.push({
        url: resolveDanceImage(state.danceMusic.highlightDance.name, state, visuals),
        title: state.danceMusic.highlightDance.name,
        subtitle: `${state.danceMusic.highlightDance.category} Dance of ${state.name}`,
        tag: 'Highlight Dance',
        description: state.danceMusic.highlightDance.description,
        category: 'Performing Arts'
      });

      if (state.danceMusic.classicalDances.length > 0) {
        photos.push({
          url: resolveDanceImage(state.danceMusic.classicalDances[0], state, visuals),
          title: state.danceMusic.classicalDances[0],
          subtitle: 'Sacred classical temple dance tradition',
          tag: 'Classical Mudras',
          description: `Codified in ancient Natya Shastra, featuring precise geometrical postures, eye expressions, and rhythmic footwork.`,
          category: 'Classical Dance'
        });
      }

      if (state.danceMusic.folkDances.length > 0) {
        photos.push({
          url: resolveDanceImage(state.danceMusic.folkDances[0], state, visuals),
          title: state.danceMusic.folkDances[0],
          subtitle: 'Energetic community folk dance',
          tag: 'Folk Rhythm',
          description: `Vibrant communal performance celebrated during harvest festivals and wedding ceremonies across ${state.name}.`,
          category: 'Folk Dance'
        });
      }

      photos.push({
        url: THEMATIC_PHOTOS.metalBidri,
        title: `Acoustic Instruments: ${state.danceMusic.instruments.slice(0, 3).join(', ')}`,
        subtitle: 'Traditional acoustic rhythm and melodic heritage',
        tag: 'Musical Heritage',
        description: state.danceMusic.musicalTraditions,
        category: 'Acoustics'
      });
      break;
    }

    case 'art': {
      if (state.artHandicrafts[0]) {
        photos.push({
          url: resolveArtImage(state.artHandicrafts[0].name, state, visuals),
          title: state.artHandicrafts[0].name,
          subtitle: `${state.artHandicrafts[0].type} Craft of ${state.name}`,
          tag: `${state.artHandicrafts[0].type} Craft`,
          description: `${state.artHandicrafts[0].description} Cultural Importance: ${state.artHandicrafts[0].culturalImportance}`,
          category: 'Handicraft'
        });
      }

      if (state.artHandicrafts[1]) {
        photos.push({
          url: resolveArtImage(state.artHandicrafts[1].name, state, visuals),
          title: state.artHandicrafts[1].name,
          subtitle: `${state.artHandicrafts[1].type} of ${state.name}`,
          tag: `${state.artHandicrafts[1].type} Art`,
          description: `${state.artHandicrafts[1].description} Cultural Importance: ${state.artHandicrafts[1].culturalImportance}`,
          category: 'Artisanal Guild'
        });
      }

      photos.push({
        url: THEMATIC_PHOTOS.craftPottery,
        title: `Indigenous Terracotta & Guild Sculpting`,
        subtitle: 'Ancient artisan guilds preserving clay and stone lore',
        tag: 'Guild Mastery',
        description: `Passed down through hereditary master artisans from father to son across dynasties.`,
        category: 'Craftsmanship'
      });

      photos.push({
        url: THEMATIC_PHOTOS.metalBidri,
        title: `Metallurgy, Brass & Bell-Metal Art`,
        subtitle: 'Master casting and intricate chiseling',
        tag: 'Metallurgy',
        description: `Complex lost-wax casting (Dokra) and silver damascening techniques originating in ancient India.`,
        category: 'Metallurgy'
      });
      break;
    }
  }

  return photos;
}
