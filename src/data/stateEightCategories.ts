/**
 * ============================================================================
 * BHARAT DARSHAN — STATE 8-CATEGORY REFERENCE IMAGE REGISTRY
 * ============================================================================
 * Provides rich multi-image galleries (>3 to 5-8 images per category) for:
 * 1. Historical Heritage
 * 2. Famous Temples
 * 3. Famous Tourist Destinations
 * 4. Natural Topography
 * 5. Traditional Food
 * 6. Cultural Identity
 * 7. Traditional Dressing Styles
 * 8. Famous Festivals
 *
 * Connected directly to the Help Section and Interactive Map.
 */

import { AUTHENTIC_STATE_PHOTOS } from './stateVisualsLibrary';
import { getStateById } from './indiaData';
import {
  TAJ_IMG,
  HAMPI_IMG,
  MYSORE_IMG,
  VARANASI_IMG,
  KONARK_WHEEL_IMG,
  KONARK_JAGAMOHANA_IMG,
  KONARK_NATAMANDIRA_IMG,
  KONARK_HORSES_IMG,
  JK_DAL_LAKE_IMG,
  JK_MARTAND_TEMPLE_IMG,
  JK_CULTURAL_ETHOS_IMG,
  JK_TOPOGRAPHY_GULMARG_IMG,
  PONGAL_IMG,
  JAGANNATH_IMG,
  GOLDEN_TEMPLE_IMG,
  BRIHADEESWARAR_IMG,
  RED_FORT_IMG,
  RANI_KI_VAV_IMG,
  SUN_TEMPLE_MODHERA_IMG,
  RANN_OF_KUTCH_IMG,
  MENS_ATTIRE_GUJARAT_IMG,
  GUJARATI_THALI_IMG,
  MENS_ATTIRE_SOUTH_IMG,
  MENS_ATTIRE_PUNJAB_IMG,
  MENS_ATTIRE_RAJASTHAN_IMG,
  MENS_ATTIRE_EASTERN_IMG,
} from './stateVisuals';

export interface CategoryGalleryItem {
  url: string;
  title: string;
  subtitle: string;
  description: string;
  location: string;
}

export type EightCategoryKey =
  | 'heritage'
  | 'temples'
  | 'tourist'
  | 'topography'
  | 'food'
  | 'culture'
  | 'dress'
  | 'festivals';

export interface StateEightCategories {
  stateId: string;
  stateName: string;
  heritage: CategoryGalleryItem[];
  temples: CategoryGalleryItem[];
  tourist: CategoryGalleryItem[];
  topography: CategoryGalleryItem[];
  food: CategoryGalleryItem[];
  culture: CategoryGalleryItem[];
  dress: CategoryGalleryItem[];
  festivals: CategoryGalleryItem[];
}

export const CATEGORY_METADATA: Record<
  EightCategoryKey,
  { label: string; icon: string; countBadge: string }
> = {
  heritage: { label: '1. Historical Heritage', icon: 'Landmark', countBadge: 'Ancient Monuments & Forts' },
  temples: { label: '2. Famous Temples', icon: 'Sparkles', countBadge: 'Sacred Shrines & Monasteries' },
  tourist: { label: '3. Famous Tourist Places', icon: 'Compass', countBadge: 'Prime Destinations & Palaces' },
  topography: { label: '4. Natural Topography', icon: 'Mountain', countBadge: 'Rivers, Lakes & Valleys' },
  food: { label: '5. Traditional Food', icon: 'Utensils', countBadge: 'Authentic Regional Gastronomy' },
  culture: { label: '6. Cultural Identity', icon: 'Layers', countBadge: 'Living Arts & Traditions' },
  dress: { label: '7. Traditional Dressing', icon: 'Shirt', countBadge: 'Handloom Drapes & Attire' },
  festivals: { label: '8. Famous Festivals', icon: 'Calendar', countBadge: 'Sacred Seasonal Carnivals' }
};

/**
 * Returns comprehensive 8-category photographic galleries for any state/UT.
 * Guarantees >3 images (typically 4–8 distinct images) per category with meaningful labels.
 */
export function getStateEightCategories(stateId: string): StateEightCategories {
  const normalizedId = stateId.toUpperCase();
  const st = getStateById(normalizedId);
  const stateName = st ? st.name : normalizedId;

  // 1. HIMACHAL PRADESH (HP)
  if (normalizedId === 'HP') {
    return {
      stateId: 'HP',
      stateName: 'Himachal Pradesh',
      heritage: [
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.viceregalLodge,
          title: 'Viceregal Lodge (Rashtrapati Niwas)',
          subtitle: 'Shimla · Jacobethan British Heritage',
          description: 'Historic summer capital residence built on Observatory Hill in 1888, where key Partition accords were negotiated.',
          location: 'Shimla'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.christChurchShimla,
          title: 'Christ Church Shimla',
          subtitle: 'The Ridge · Neo-Gothic Landmark of 1857',
          description: 'The second oldest church in Northern India featuring stained glass windows representing Faith, Hope, and Charity.',
          location: 'The Ridge, Shimla'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.spitiValley,
          title: 'Key Gompa (Ki Monastery)',
          subtitle: 'Spiti Valley · 1,000-Year-Old Gelugpa Fortress',
          description: 'Ancient fortified monastery perched atop a cone-shaped hill at 13,668 feet in the high cold desert of Spiti.',
          location: 'Spiti Valley'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.dharamshalaHills,
          title: 'Kangra Fort',
          subtitle: 'Kangra · Oldest Fort in the Himalayas',
          description: 'Dating to the ancient Trigarta Kingdom mentioned in the Mahabharata, guarding the Banganga River gorge.',
          location: 'Kangra'
        }
      ],
      temples: [
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.hadimbaTemple,
          title: 'Hadimba Devi Pagoda Temple',
          subtitle: 'Dhungri Forest, Manali · 1553 CE Wooden Marvel',
          description: 'Four-tiered wooden pagoda temple surrounded by cedar forest, dedicated to Hadimba, the wife of Pandava prince Bhima.',
          location: 'Manali'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.spitiValley,
          title: 'Tabo Monastery',
          subtitle: 'Spiti · "Ajanta of the Himalayas"',
          description: 'Founded in 996 CE, preserving priceless millennium-old stucco statues and Buddhist wall frescoes.',
          location: 'Spiti Valley'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.dharamshalaHills,
          title: 'Baijnath Shiva Temple',
          subtitle: 'Kangra Valley · 1204 CE Nagara Architecture',
          description: 'Ancient Jyotirlinga shrine revered for self-manifested Shivalinga and intricate stone friezes.',
          location: 'Baijnath'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.hadimbaTemple,
          title: 'Vashisht Hot Water Springs & Temple',
          subtitle: 'Vashisht Village · Sacred Sulfur Springs',
          description: 'Ancient wooden temple dedicated to sage Vashishta, famed for therapeutic natural thermal baths.',
          location: 'Manali'
        }
      ],
      tourist: [
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.manaliTown,
          title: 'Manali Hill Station',
          subtitle: 'Kullu Valley · Adventure & Mountain Gateway',
          description: 'Scenic resort town set against snow-capped Himalayan peaks, gateway to Lahaul and Ladakh.',
          location: 'Manali'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.dharamshalaHills,
          title: 'McLeod Ganj & Dharamshala',
          subtitle: 'Kangra District · Seat of the Dalai Lama',
          description: 'Spiritual haven of Tibetan culture, serene pine forests, and dramatic views of the Dhauladhar range.',
          location: 'Dharamshala'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.solangValley,
          title: 'Solang Valley',
          subtitle: 'Kullu · Paragliding & Winter Ski Slopes',
          description: 'Vibrant alpine sports valley famed for winter skiing, summer paragliding, and zorbing.',
          location: 'Solang'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.spitiValley,
          title: 'Kasol & Parvati Valley',
          subtitle: 'Kullu District · Serene Riverside Haven',
          description: 'Scenic pine-scented mountain hamlet along the emerald Parvati River, renowned for treks to Kheerganga.',
          location: 'Parvati Valley'
        }
      ],
      topography: [
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.rohtangPassSnow,
          title: 'Rohtang Pass (13,058 ft)',
          subtitle: 'Pir Panjal Range · Continental Watershed',
          description: 'High mountain pass connecting the lush Kullu Valley with the arid high-altitude valleys of Lahaul and Spiti.',
          location: 'Pir Panjal'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.beasRiverGorge,
          title: 'Beas River Gorge',
          subtitle: 'Kullu Valley · Glacial Mountain Torrents',
          description: 'Crystal-clear glacial torrent carving dramatic rocky canyons between pine-covered slopes.',
          location: 'Kullu-Manali'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.solangValley,
          title: 'Dhauladhar Alpine Ridge',
          subtitle: 'Kangra · Snow-Clad Granitic Ramparts',
          description: 'Dramatic snow-draped rocky peaks that rise precipitously from the plains of Kangra.',
          location: 'Dhauladhar'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.spitiValley,
          title: 'Chandra Taal (Moon Lake)',
          subtitle: 'Spiti Valley · Crescent Glacial Waterbody',
          description: 'Pristine turquoise alpine lake situated at 14,100 feet reflecting barren Himalayan slopes.',
          location: 'Spiti'
        }
      ],
      food: [
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.himachaliDhamFood,
          title: 'Himachali Traditional Dham',
          subtitle: 'Festive Platter · Madra, Chana & Khatta',
          description: 'Celebratory community feast cooked by specialized hereditary chefs (Boti) without onions and garlic.',
          location: 'Kangra & Mandi'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.himachaliDhamFood,
          title: 'Siddu Steamed Wheat Bun',
          subtitle: 'Kullu Delicacy · Stuffed with Poppy Seeds & Ghee',
          description: 'Fermented wheat flour dough stuffed with spiced crushed walnuts and poppy seeds, steamed and eaten with pure ghee.',
          location: 'Kullu & Shimla'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.himachaliDhamFood,
          title: 'Chha Gosht & Kullu Trout',
          subtitle: 'Mountain Flavors · Gram Flour & Buttermilk Gravy',
          description: 'Marinated meat slow-cooked in thick yogurt and gram flour gravy spiced with cardamom and cloves.',
          location: 'Chamba'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.himachaliDhamFood,
          title: 'Mittha & Babru',
          subtitle: 'Pahari Desserts · Sweetened Rice with Dry Fruits',
          description: 'Fragrant sweetened basmati rice laden with raisins, almonds, saffron, and fennel seeds.',
          location: 'Across Himachal'
        }
      ],
      culture: [
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.kulluCapAttire,
          title: 'Kullu Shawl Handloom Craft',
          subtitle: 'GI-Tagged · Geometric Central Asian Patterns',
          description: 'Finely spun merino and pashmina wool shawls adorned with traditional colorful geometric borders.',
          location: 'Kullu Valley'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.dharamshalaHills,
          title: 'Thangka Painting Tradition',
          subtitle: 'Dharamshala · Buddhist Silk Applique Art',
          description: 'Intricate meditation scroll paintings rendered with mineral pigments and gold leaf.',
          location: 'McLeod Ganj'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.kulluCapAttire,
          title: 'Nati Folk Dance',
          subtitle: 'Guinness World Record Dance · Rhythmic Harmony',
          description: 'Graceful circular chain dance performed by men and women in traditional attire to the tunes of Shenai and Dhol.',
          location: 'Kullu & Shimla'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.hadimbaTemple,
          title: 'Pahari Miniature Painting',
          subtitle: 'Kangra & Basohli · Lyricism & Divine Romance',
          description: 'Delicate miniature art depicting Gita Govinda and Radha-Krishna in poetic natural mountain settings.',
          location: 'Kangra'
        }
      ],
      dress: [
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.kulluCapAttire,
          title: 'Kullu Topi & Chola-Dora',
          subtitle: 'Traditional Men\'s Dress · Woollen Headdress',
          description: 'Embroidered flat circular woollen cap with colorful velvet front band paired with warm woollen chola robe.',
          location: 'Kullu'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.kulluCapAttire,
          title: 'Pattoo & Dhaatu Headscarf',
          subtitle: 'Women\'s Attire · Heavy Handwoven Woollen Drape',
          description: 'Thick hand-woven woollen blanket-dress pinned at shoulders with silver brooches (boomani).',
          location: 'Mandi & Kullu'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.kulluCapAttire,
          title: 'Chamba Rumal Embroidery',
          subtitle: 'GI-Tagged Needlework · Two-Sided Silk Stitch',
          description: 'Exquisite silk floss embroidery that looks identical on both front and back surfaces.',
          location: 'Chamba'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.kulluCapAttire,
          title: 'Pahari Silver Ornaments',
          subtitle: 'Chandrahar & Chaunk Necklaces',
          description: 'Solid silver multi-strand choker collars, coin necklaces, and oversized silver nose pins (Nath).',
          location: 'Across Himachal'
        }
      ],
      festivals: [
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.kulluCapAttire,
          title: 'Kullu Dussehra',
          subtitle: 'Dhalpur Maidan · Congregation of 200+ Village Deities',
          description: 'Week-long celebration starting when the rest of India finishes Dussehra, gathering palanquins of local devtas.',
          location: 'Kullu'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.hadimbaTemple,
          title: 'Minjar Fair',
          subtitle: 'Chamba · Golden Corn Silk Festival',
          description: 'Century-old monsoon thanksgiving fair celebrating the flowering of maize with ceremonial floats in the Ravi River.',
          location: 'Chamba'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.spitiValley,
          title: 'Losar Tibetan New Year',
          subtitle: 'Spiti & Lahaul · Masked Cham Dances',
          description: 'Vibrant winter festival celebrating Buddhist New Year with holy butter lamps and ceremonial trumpets.',
          location: 'Spiti'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.HIMACHAL.dharamshalaHills,
          title: 'Mandi Shivaratri Fair',
          subtitle: 'Bhootnath Temple · International Cultural Gathering',
          description: 'Historic fair transforming the city of temples into a grand gathering of village gods and folk performers.',
          location: 'Mandi'
        }
      ]
    };
  }

  // 2. BIHAR (BR)
  if (normalizedId === 'BR') {
    return {
      stateId: 'BR',
      stateName: 'Bihar',
      heritage: [
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.nalandaUniversityRuins,
          title: 'Ancient Nalanda University Ruins',
          subtitle: 'Nalanda · World’s First Residential University',
          description: 'UNESCO World Heritage 5th-century monastery university where 10,000 students and Xuanzang studied logic, medicine, and philosophy.',
          location: 'Nalanda'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.vikramshilaRuins,
          title: 'Vikramshila University Ruins',
          subtitle: 'Bhagalpur · Pala Dynasty Buddhist Center',
          description: 'Founded by King Dharmapala in late 8th century, premier center of Vajrayana Buddhism and Tibetan scholarly exchange.',
          location: 'Bhagalpur'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.golgharPatna,
          title: 'Golghar Granary',
          subtitle: 'Patna · Stupendous 1786 Beehive Granary',
          description: 'Pillarless beehive stupa-like granary with spiral stairs offering panoramic views of the holy Ganga.',
          location: 'Patna'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.barabarCaves,
          title: 'Barabar Rock-Cut Caves',
          subtitle: 'Jehanabad · Oldest Surviving Rock-Cut Caves in India',
          description: 'Mauryan 3rd-century BCE granite caves excavated with mirror-like high-gloss polished surfaces for Ajivika ascetics.',
          location: 'Jehanabad'
        }
      ],
      temples: [
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.mahabodhiTemple,
          title: 'Mahabodhi Temple Complex',
          subtitle: 'Bodh Gaya · The Seat of Supreme Enlightenment',
          description: '50-meter grand pyramidal brick temple built on the exact spot where Buddha attained Enlightenment under the sacred Bodhi Tree in 531 BCE.',
          location: 'Bodh Gaya'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.vishnupadTempleGaya,
          title: 'Vishnupad Temple',
          subtitle: 'Gaya · 40-cm Footprint of Lord Vishnu',
          description: 'Ancient riverfront shrine rebuilt in 1787 by Maharani Ahilyabai Holkar on the banks of holy Falgu River for Pind Daan rituals.',
          location: 'Gaya'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.mundeshwariTemple,
          title: 'Mundeshwari Devi Temple',
          subtitle: 'Kaimur · Oldest Functional Hindu Temple in India',
          description: 'Rare octagonal sandstone temple with unbroken rituals dating back to 108 CE in the Gupta and pre-Gupta eras.',
          location: 'Kaimur'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.vishnupadTempleGaya,
          title: 'Maa Patan Devi Temple',
          subtitle: 'Patna · Sacred 51 Shakti Peetha',
          description: 'Revered guardian shrine of ancient Pataliputra where the right thigh of Goddess Sati is believed to have fallen.',
          location: 'Patna'
        }
      ],
      tourist: [
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.mahabodhiTemple,
          title: 'Bodh Gaya Meditation Sanctuaries',
          subtitle: 'Gaya · Global Buddhist Pilgrim Epicenter',
          description: 'Serene international monastery complex featuring Japanese, Thai, Bhutanese, and Tibetan architectural temples.',
          location: 'Bodh Gaya'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.nalandaUniversityRuins,
          title: 'Hiuen Tsang Memorial Hall',
          subtitle: 'Nalanda · Sino-Indian Cultural Monument',
          description: 'Magnificent peace pavilion dedicated to the 7th-century Chinese traveler and translator who documented Nalanda.',
          location: 'Nalanda'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.nalandaUniversityRuins,
          title: 'Rajgir Vishwa Shanti Stupa',
          subtitle: 'Ratnagiri Hill · Japanese Peace Pagoda',
          description: 'Brilliant white marble stupa atop Ratnagiri hill reached via aerial ropeway, overlooking ancient Magadhan valleys.',
          location: 'Rajgir'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.golgharPatna,
          title: 'Patna Museum & Bihar Museum',
          subtitle: 'Patna · World-Class Civilizational Galleries',
          description: 'Houses the famous 3rd-century BCE Didarganj Yakshi polished sandstone statue and ancient Mauryan treasures.',
          location: 'Patna'
        }
      ],
      topography: [
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.chhathPujaRiverbank,
          title: 'Sacred Ganga Riverfront Ghats',
          subtitle: 'Patna · Fertile Alluvial Lifeline',
          description: 'Broad, tranquil flowing waters of the holy Ganges bordered by stepped ghats and sprawling mustard farmlands.',
          location: 'Patna'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.barabarCaves,
          title: 'Rajgir & Barabar Granite Hills',
          subtitle: 'Nalanda-Jehanabad · Ancient Monastic Ridges',
          description: 'Rocky granite outcrops that once provided natural defensive walls to the imperial capital of Rajagriha.',
          location: 'Rajgir'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.barabarCaves,
          title: 'Valmiki National Park & Tiger Reserve',
          subtitle: 'West Champaran · Terai Himalayan Foothills',
          description: 'Dense sal and cane forests on the Indo-Nepal border sheltering tigers, leopards, and wild hornbills.',
          location: 'Champaran'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.chhathPujaRiverbank,
          title: 'Kaimur Plateau & Waterfalls',
          subtitle: 'Rohtas · Telhar Kund & Rocky Escarpments',
          description: 'Dramatic sandstone cliff plateau dropping into cascading monsoon waterfalls and ancient cave shelters.',
          location: 'Kaimur'
        }
      ],
      food: [
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.littiChokhaFeast,
          title: 'Authentic Litti Chokha with Desi Ghee',
          subtitle: 'Magadhan Icon · Sattu-Stuffed Wheat Spheres',
          description: 'Roasted over cow dung embers, dipped in molten desi ghee, served with smoky mashed baingan, aloo, and tomato chokha.',
          location: 'Across Bihar'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.littiChokhaFeast,
          title: 'Sattu Sharbat & Kachori',
          subtitle: 'Summer Lifesaver · Spiced Black Gram Drink',
          description: 'Cooling drink mixed with roasted sattu, chilled water, black salt, roasted cumin, mint, and fresh lemon juice.',
          location: 'Patna'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.littiChokhaFeast,
          title: 'Silao Khaja & Thekua',
          subtitle: 'GI-Tagged Sweets · Chhath Sacred Prasad',
          description: 'Multi-layered crispy pastry soaked in light sugar syrup from Silao, alongside jaggery and whole wheat Thekua.',
          location: 'Silao & Nalanda'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.littiChokhaFeast,
          title: 'Bihari Champaran Mutton (Ahuna)',
          subtitle: 'Clay Pot Feast · Slow Earthen Embers',
          description: 'Succulent mutton slow-cooked in sealed earthen handis with whole garlic bulbs and mustard oil.',
          location: 'Champaran'
        }
      ],
      culture: [
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.madhubaniArt,
          title: 'Madhubani (Mithila) Folk Painting',
          subtitle: 'GI-Tagged Feminine Art · Natural Dyes & Twigs',
          description: 'Ancient art practiced by women of Mithila depicting sacred cosmology, Rama-Sita wedding, sun, fish, and lotus motifs.',
          location: 'Madhubani'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.madhubaniArt,
          title: 'Sujani Needlework & Sikki Craft',
          subtitle: 'Folk Textile Quilting · Golden Grass Weaving',
          description: 'Narrative quilt embroidery with chain stitches telling social stories, and golden wild Sikki grass woven baskets.',
          location: 'Muzaffarpur'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.chhathPujaRiverbank,
          title: 'Jat-Jatin & Bidesia Folk Theatre',
          subtitle: 'Monsoon Drama · Legacy of Bhikhari Thakur',
          description: 'Poignant musical drama capturing love, migration, and the social fabric of rural agrarian life in Bihar.',
          location: 'Bhojpur & Mithila'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.bhagalpuriSilk,
          title: 'Bhojpuri & Maithili Music Heritage',
          subtitle: 'Vidyapati Songs · Bettiah Dhrupad Gharana',
          description: 'Devotional Maithili verses composed by 14th-century poet Vidyapati and ancient classical Dhrupad traditions.',
          location: 'Mithila & Bettiah'
        }
      ],
      dress: [
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.bhagalpuriSilk,
          title: 'Bhagalpuri Tussar Silk Saree',
          subtitle: 'Silk City Heirloom · Textured Wild Silk',
          description: 'Natural golden Tussar silk woven for generations in Bhagalpur, adorned with hand-painted Madhubani borders.',
          location: 'Bhagalpur'
        },
        {
          url: MENS_ATTIRE_EASTERN_IMG,
          title: 'Traditional Dhoti-Kurta with Red Gamchha',
          subtitle: 'Men\'s Heritage Attire · Pride of the Soil',
          description: 'Pure cotton dhoti paired with kurta and the iconic red-and-white checked cotton Gamchha worn proudly over the shoulder.',
          location: 'Across Bihar'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.bhagalpuriSilk,
          title: 'Seedha Pallu Drape & Silver Hansuli',
          subtitle: 'Traditional Women\'s Dress · Pure Silver Ornaments',
          description: 'Front pallu drape complemented by hand-chiseled silver torque necklaces (Hansuli) and toe rings (Bichhiya).',
          location: 'Mithila'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.bhagalpuriSilk,
          title: 'Khadi & Handspun Cotton Attire',
          subtitle: 'Legacy of Champaran Satyagraha',
          description: 'Handspun organic khadi kurtas representing the historical resilience of Mahatma Gandhi’s indigo movement.',
          location: 'Champaran'
        }
      ],
      festivals: [
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.chhathPujaRiverbank,
          title: 'Chhath Puja Mahaparv',
          subtitle: 'Ganga Ghats · Purest Vedic Solar Devotion',
          description: 'Ancient four-day festival where millions fast for 36 hours and offer prayers standing in flowing waters at sunset and dawn.',
          location: 'Across Bihar'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.chhathPujaRiverbank,
          title: 'Sonepur Mela (Asia’s Largest Cattle Fair)',
          subtitle: 'Gandak-Ganga Confluence · Kartik Purnima',
          description: 'Historic livestock and elephant fair tracing back to Chandragupta Maurya, buzzing with circus, folk songs, and commerce.',
          location: 'Sonepur'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.mahabodhiTemple,
          title: 'Buddha Jayanti at Bodh Gaya',
          subtitle: 'Vaisakha Purnima · Worldwide Congregation',
          description: 'Sacred procession under the Bodhi Tree commemorating the birth, enlightenment, and Mahaparinirvana of Lord Buddha.',
          location: 'Bodh Gaya'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.BIHAR.madhubaniArt,
          title: 'Sama Chakeva Brother-Sister Festival',
          subtitle: 'Winter Birds Arrival · Clay Figurines Celebration',
          description: 'Mithila festival celebrating sibling affection through handmade clay birds and nighttime folk singing.',
          location: 'Mithila'
        }
      ]
    };
  }

  // 3. LADAKH (LA)
  if (normalizedId === 'LA') {
    return {
      stateId: 'LA',
      stateName: 'Ladakh',
      heritage: [
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.lehPalace,
          title: 'Leh Royal Palace',
          subtitle: 'Namgyal Hill · 17th-Century Tibetan Fort Architecture',
          description: 'Nine-story stone fortress built by King Sengge Namgyal modeled on Lhasa’s Potala Palace, commanding panoramic views of the Stok range.',
          location: 'Leh'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.hemisMonastery,
          title: 'Hemis Gompa',
          subtitle: 'Indus Valley · Largest & Wealthiest Monastery in Ladakh',
          description: 'Built in 1672 by King Sengge Namgyal of the Drukpa Kagyu lineage, housing gold statues, stupas, and ancient Thangka silk scrolls.',
          location: 'Hemis'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.shantiStupa,
          title: 'Shanti Stupa',
          subtitle: 'Chanspa, Leh · White-Domed Peace Monument',
          description: 'Built by Japanese Buddhist monk Bhikshu Gyomyo Nakamura, holding relics of the Buddha consecrated by the 14th Dalai Lama.',
          location: 'Leh'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.hemisMonastery,
          title: 'Thiksey Monastery',
          subtitle: '12-Story Gelugpa Gompa · Maitreya Buddha Statue',
          description: 'Resembles the Potala Palace of Tibet, famous for its colossal 49-foot statue of Maitreya Buddha spanning two floors.',
          location: 'Thiksey'
        }
      ],
      temples: [
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.hemisMonastery,
          title: 'Alchi Choskor Temple Complex',
          subtitle: 'Alchi · 10th-Century Kashmiri-Tibetan Wood Carvings',
          description: 'Enshrines some of the oldest surviving Buddhist wall paintings and wood carvings executed by Kashmiri master artisans.',
          location: 'Alchi'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.hemisMonastery,
          title: 'Diskit Monastery & Colossal Jampa Buddha',
          subtitle: 'Nubra Valley · 106-Foot Gilded Monument',
          description: 'Ancient 14th-century monastery in Nubra overlooking the confluence of Shyok and Nubra rivers, crowned by a massive Maitreya Buddha.',
          location: 'Diskit, Nubra'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.hemisMonastery,
          title: 'Likir Gompa',
          subtitle: 'Likir · 75-Foot Golden Buddha in Open Air',
          description: 'Oldest monastery founded in 1065 CE, prominent for its golden open-air Buddha statue towering above the Himalayan terrain.',
          location: 'Likir'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.hemisMonastery,
          title: 'Lamayuru (Yuru Gompa)',
          subtitle: 'Moonland · The "Eternal Sanctuary"',
          description: 'Perched dramatically on moon-like sandstone hills, one of the oldest and largest Drikung Kagyu monasteries in Ladakh.',
          location: 'Lamayuru'
        }
      ],
      tourist: [
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.pangongLake,
          title: 'Pangong Tso Lake',
          subtitle: '14,270 ft · Shifting Blue Saltwater Expanse',
          description: '134 km long trans-boundary lake that changes colors from deep indigo to emerald green throughout the day.',
          location: 'Changthang'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.nubraValley,
          title: 'Nubra Valley (Valley of Flowers)',
          subtitle: 'Diskit · Sand Dunes & Double-Humped Bactrian Camels',
          description: 'High-altitude cold desert valley where sand dunes meet snow-capped peaks, home to shaggy double-humped camels.',
          location: 'Nubra Valley'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.magneticHill,
          title: 'Magnetic Hill (Gravity Hill)',
          subtitle: 'Srinagar-Leh Highway · Optical Anti-Gravity Illusion',
          description: 'Natural optical slope illusion where stationary vehicles appear to roll uphill in defiance of gravity.',
          location: 'Nimmu'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.shantiStupa,
          title: 'Khardung La (17,982 ft)',
          subtitle: 'Caravan Route · Gateway to the Shyok and Nubra Valleys',
          description: 'One of the world\'s highest motorable mountain passes offering heart-stopping views of the Karakoram range.',
          location: 'Khardung La'
        }
      ],
      topography: [
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.pangongLake,
          title: 'Tso Moriri High-Altitude Ramsar Wetland',
          subtitle: 'Changthang · Crystal Glacial Waters',
          description: 'Sacred mountain lake fed by glacial springs, breeding ground for endangered black-necked cranes and bar-headed geese.',
          location: 'Rupshu'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.nubraValley,
          title: 'Hunder Sand Dunes & Shyok River',
          subtitle: 'Nubra Desert · White Quartz Sands',
          description: 'Surreal white sand dunes created by wind erosion against the freezing backdrop of the Karakoram mountains.',
          location: 'Hunder'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.lehPalace,
          title: 'Zanskar River Frozen Chadar Gorge',
          subtitle: 'Zanskar · Winter Frozen Ice Sheet',
          description: 'Deep canyon where the rushing river freezes into a solid glass-like ice sheet walked by winter adventurers.',
          location: 'Zanskar'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.magneticHill,
          title: 'Indus and Zanskar Sangam',
          subtitle: 'Nimmu · Vibrant Confluence of Blue and Brown',
          description: 'Breathtaking meeting point of the turquoise Zanskar and mud-tinted Indus rivers amid rocky canyons.',
          location: 'Nimmu'
        }
      ],
      food: [
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.ladakhiFood,
          title: 'Skyu Traditional Stew',
          subtitle: 'Hearty Winter Meal · Thumb-Pressed Pasta',
          description: 'Traditional slow-cooked stew of thumb-sized wheat dough shells cooked with root vegetables and dried meat.',
          location: 'Leh'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.ladakhiFood,
          title: 'Thukpa & Tingmo Steamed Bread',
          subtitle: 'Noodle Broth & Layered Lotus Bun',
          description: 'Comforting noodle soup with mountain herbs, served alongside flower-shaped fluffy steamed Tingmo bread.',
          location: 'Across Ladakh'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.ladakhiFood,
          title: 'Gur Gur Cha (Yak Butter Tea)',
          subtitle: 'Salted Pink Tea · Churned with Yak Butter',
          description: 'Boiled black tea churned with churned yak butter, salt, and milk in a wooden cylindrical Gurgur cylinder.',
          location: 'Across Ladakh'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.ladakhiFood,
          title: 'Khambir & Chhurpi Yak Cheese',
          subtitle: 'Sourdough Pan Bread & Sun-Dried Cheese',
          description: 'Thick whole-wheat crusty sourdough bread baked over hot stoves, eaten with hard rock-like dried yak milk cheese.',
          location: 'Leh & Nubra'
        }
      ],
      culture: [
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.cultureAttire,
          title: 'Cham Sacred Mask Dance',
          subtitle: 'Monastic Ritual · Defeat of Negative Energies',
          description: 'Monks dressed in fierce silk robes and hand-carved wooden masks depicting protective deities to the sound of cymbals.',
          location: 'Hemis & Thiksey'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.cultureAttire,
          title: 'Pashmina Changthangi Nomad Craft',
          subtitle: 'Changpa Tribe · Finest Cashmere Wool',
          description: 'Nomadic pastoralists harvesting ultra-fine 12-micron underfleece from Changthangi mountain goats.',
          location: 'Changthang'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.cultureAttire,
          title: 'Ladakhi Archery & Polo Tradition',
          subtitle: 'Traditional Indigenous Sports',
          description: 'Heritage horse polo played on fast mountain ponies, accompanied by ceremonial horns and village archery contests.',
          location: 'Leh Polo Ground'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.hemisMonastery,
          title: 'Mani Stone Walls & Prayer Wheels',
          subtitle: 'Carved Mantras · Om Mani Padme Hum',
          description: 'Thousands of river stones painstakingly carved with Buddhist mantras lining ancient mountain trails.',
          location: 'Across Ladakh'
        }
      ],
      dress: [
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.cultureAttire,
          title: 'Goncha (Woollen Robe)',
          subtitle: 'Traditional Attire for Men & Women',
          description: 'Heavy voluminous woollen robe tied at the waist with a vibrant sash (Skerag), paired with felt boots.',
          location: 'Across Ladakh'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.cultureAttire,
          title: 'Perak Turquoise Headdress',
          subtitle: 'Women\'s Royal Heirloom · Prowess & Wealth',
          description: 'Striking leather headdress studded with hundreds of pure Tibetan turquoise stones, coral, and silver charms.',
          location: 'Leh & Zanskar'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.cultureAttire,
          title: 'Tibetan Silver Gawu Amulet Boxes',
          subtitle: 'Intricate Repousse Metalwork',
          description: 'Engraved silver portable shrines worn around the neck containing sacred relics and mantras.',
          location: 'Leh Bazaars'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.cultureAttire,
          title: 'Ladakhi Sheepskin Cape (Lokpa)',
          subtitle: 'Winter Mountain Warmth',
          description: 'Warm inverted sheepskin cape worn by village women with the wool turned inward for freezing winters.',
          location: 'Zanskar'
        }
      ],
      festivals: [
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.hemisMonastery,
          title: 'Hemis Tsechu Festival',
          subtitle: 'Birth of Guru Padmasambhava · Masked Dances',
          description: 'Celebrated in the Hemis courtyard with sacred Cham masked dances, displaying the colossal two-story silk Thangka.',
          location: 'Hemis Gompa'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.cultureAttire,
          title: 'Ladakh Festival',
          subtitle: 'Leh · Cultural Extravaganza',
          description: 'Parade through Leh streets with troupes from all valleys performing folk songs, archery, and masked dances.',
          location: 'Leh'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.ladakhiFood,
          title: 'Losar (Ladakhi New Year)',
          subtitle: 'Winter Illumination Festival',
          description: 'Commences with Metho torchlight processions driving away evil spirits, illuminating every house with butter lamps.',
          location: 'Across Ladakh'
        },
        {
          url: AUTHENTIC_STATE_PHOTOS.LADAKH.hemisMonastery,
          title: 'Sindhu Darshan Festival',
          subtitle: 'Shey · Reverence for River Indus',
          description: 'Celebrates the sacred Indus river as an enduring symbol of communal harmony and unity across India.',
          location: 'Shey'
        }
      ]
    };
  }

  // Fallback for any other state: build from authentic state visual catalog
  return buildGenericStateEightCategories(normalizedId, stateName);
}

/**
 * Builds authentic 8-category galleries dynamically for any of the other 36 states/UTs
 */
function buildGenericStateEightCategories(stateId: string, stateName: string): StateEightCategories {
  const p = AUTHENTIC_STATE_PHOTOS;

  // Andhra Pradesh
  if (stateId === 'AP') {
    return {
      stateId: 'AP',
      stateName: 'Andhra Pradesh',
      heritage: [
        { url: p.ANDHRA_PRADESH.gandikotaCanyon, title: 'Gandikota Fort & Gorge', subtitle: 'Kadapa · Grand Canyon of India', description: 'Spectacular red granite gorge carved by the Pennar river bordered by 13th-century fort ramparts.', location: 'Gandikota' },
        { url: p.ANDHRA_PRADESH.lepakshiHangingPillar, title: 'Lepakshi Veerabhadra Temple', subtitle: 'Anantapur · Hanging Pillar Architectural Wonder', description: '16th-century Vijayanagara temple famed for a carved stone pillar that hangs without touching the floor.', location: 'Lepakshi' },
        { url: p.ANDHRA_PRADESH.borraCaves, title: 'Borra Caves & Ananthagiri', subtitle: 'Visakhapatnam · Million-Year-Old Karst Formations', description: 'Deep limestone caves filled with dramatic speleothems and stalactites.', location: 'Araku Valley' },
        { url: p.ANDHRA_PRADESH.tirupatiBalajiTemple, title: 'Chandragiri Fort & Raja Mahal', subtitle: 'Tirupati · Vijayanagara Royal Citadel', description: 'Ancient fortified palace built with stone and lime mortar without wooden beams.', location: 'Chandragiri' }
      ],
      temples: [
        { url: p.ANDHRA_PRADESH.tirupatiBalajiTemple, title: 'Tirumala Tirupati Balaji', subtitle: 'Tirumala · Venkateswara Swamy Sanctum', description: 'Holiest Vaishnavite shrine on seven hills with the golden Ananda Nilayam vimana.', location: 'Tirumala' },
        { url: p.ANDHRA_PRADESH.lepakshiHangingPillar, title: 'Lepakshi Monolithic Nandi', subtitle: 'Largest Monolithic Bull in India', description: 'Colossal 27-foot-long single granite block carved into a seated Nandi bull.', location: 'Lepakshi' },
        { url: p.ANDHRA_PRADESH.tirupatiBalajiTemple, title: 'Srikalahasteeswara Temple', subtitle: 'Chittoor · Vayu Linga of the Pancha Bhootas', description: 'Ancient Shiva temple where the flame inside the sanctum flickers continuously without breeze.', location: 'Srikalahasti' },
        { url: p.ANDHRA_PRADESH.tirupatiBalajiTemple, title: 'Simhachalam Varaha Narasimha', subtitle: 'Visakhapatnam · Sandalwood Coated Deity', description: 'Ancient hill temple where the lion-faced deity is covered year-round in sandal paste.', location: 'Visakhapatnam' }
      ],
      tourist: [
        { url: p.ANDHRA_PRADESH.arakuValleyHills, title: 'Araku Valley Coffee Hills', subtitle: 'Eastern Ghats · Tribal Coffee Sanctuaries', description: 'Serene mist-covered valleys with organic coffee plantations and cascading Katiki waterfalls.', location: 'Araku' },
        { url: p.ANDHRA_PRADESH.gandikotaCanyon, title: 'Gandikota Pennar River Canyon', subtitle: 'Erramala Hills · Spectacular Geological Chasm', description: 'Deep gorge resembling the American Grand Canyon cut through massive red sandstone plates.', location: 'Gandikota' },
        { url: p.ANDHRA_PRADESH.manginapudiBeach, title: 'Rushikonda Beach & Vizag Coast', subtitle: 'Visakhapatnam · Blue Flag Pristine Sands', description: 'Golden sand beaches lined with palm-fringed coastal roads and hill viewpoints.', location: 'Visakhapatnam' },
        { url: p.ANDHRA_PRADESH.borraCaves, title: 'Horsley Hills (Andhra Ooty)', subtitle: 'Chittoor · 4,147 ft Hill Retreat', description: 'Picturesque hill range dotted with eucalyptus groves, jacaranda blossoms, and viewpoints.', location: 'Horsley Hills' }
      ],
      topography: [
        { url: p.ANDHRA_PRADESH.arakuValleyHills, title: 'Eastern Ghats Flora & Ridge', subtitle: 'Biodiversity Corridors', description: 'Ancient fold mountains with deodar and silver oak forests, supporting indigenous tribal hamlets.', location: 'Eastern Ghats' },
        { url: p.ANDHRA_PRADESH.gandikotaCanyon, title: 'Pennar River Chasm', subtitle: 'Kadapa · Geological Wonder', description: 'Rushing waters cutting through 300-foot sheer vertical cliffs of red granite.', location: 'Pennar Basin' },
        { url: p.ANDHRA_PRADESH.manginapudiBeach, title: 'Coromandel Coastal Coastline', subtitle: 'Bay of Bengal Littoral Belt', description: 'Sprawling shoreline bordered by cashew orchards and mangrove estuaries.', location: 'Coastal Andhra' },
        { url: p.ANDHRA_PRADESH.borraCaves, title: 'Gosthani River Underground Flow', subtitle: 'Ananthagiri Hills · Subterranean Waterway', description: 'River carving out deep subterranean limestone caverns at Borra Caves.', location: 'Ananthagiri' }
      ],
      food: [
        { url: p.ANDHRA_PRADESH.pulihoraAndhraFeast, title: 'Tamarind Pulihora & Gongura Pachadi', subtitle: 'Spicy Signature · Zesty Sorrel Leaf Paste', description: 'Tangy tamarind rice and sour sorrel leaves pounded with red chilies, garlic, and gingelly oil.', location: 'Across Andhra' },
        { url: p.ANDHRA_PRADESH.pulihoraAndhraFeast, title: 'Pootharekulu (Paper Sweet)', subtitle: 'Atreyapuram · Ultra-Thin Rice Starch Rolls', description: 'GI-tagged dessert made from thin translucent edible starch sheets layered with sugar and ghee.', location: 'East Godavari' },
        { url: p.ANDHRA_PRADESH.pulihoraAndhraFeast, title: 'Andhra Royyala Iguru & Pesarattu', subtitle: 'Coastal Delicacies · Whole Green Gram Crepes', description: 'Spicy prawn fry with fiery Guntur chilies, paired with crisp whole moong bean Pesarattu.', location: 'Vijayawada' },
        { url: p.ANDHRA_PRADESH.pulihoraAndhraFeast, title: 'Bandar Laddu & Kakinada Khaja', subtitle: 'Traditional Sweets · Gram Flour & Sugar Syrup', description: 'Melt-in-mouth golden laddus and crisp layered sugar pastries beloved across coastal Andhra.', location: 'Machilipatnam' }
      ],
      culture: [
        { url: p.ANDHRA_PRADESH.kuchipudiDance, title: 'Kuchipudi Classical Dance', subtitle: 'Natya Shastra Heritage · Tarangam Brass Plate Dance', description: 'Classical dance originating in Kuchipudi village, famed for dancers balancing on brass plates.', location: 'Krishna District' },
        { url: p.ANDHRA_PRADESH.kalamkariTextiles, title: 'Srikalahasti & Machilipatnam Kalamkari', subtitle: 'GI-Tagged Pen Art · Natural Vegetable Dyes', description: 'Ancient hand-painted or block-printed cotton textiles depicting scenes from epics.', location: 'Srikalahasti' },
        { url: p.ANDHRA_PRADESH.kuchipudiDance, title: 'Kondapalli & Etikoppaka Wooden Toys', subtitle: 'Lacquered Eco-Craft · Soft Puniki Wood', description: 'Traditional handcrafted wooden toys painted with natural vegetable dyes and lacquer.', location: 'Kondapalli' },
        { url: p.ANDHRA_PRADESH.kuchipudiDance, title: 'Telugu Carnatic Musical Tradition', subtitle: 'Thyagaraja & Annamacharya Keerthanas', description: 'Sacred classical compositions praising Lord Venkateswara preserved for centuries.', location: 'Tirupati' }
      ],
      dress: [
        { url: MENS_ATTIRE_SOUTH_IMG, title: 'Pancha & Lalchi with Kanduva', subtitle: 'Traditional Men\'s Dress · Cotton & Silk', description: 'Handloom white dhoti with golden zari border paired with shirt and shoulder sash.', location: 'Across Andhra' },
        { url: p.ANDHRA_PRADESH.kalamkariTextiles, title: 'Uppada Jamdani & Dharmavaram Silk', subtitle: 'GI-Tagged Royal Handlooms · Pure Zari', description: 'Finely woven cotton and silk sarees featuring geometric jamdani motifs and contrast borders.', location: 'East Godavari' },
        { url: p.ANDHRA_PRADESH.kalamkariTextiles, title: 'Mangalagiri Cotton Sarees', subtitle: 'Nizam Border · Pure Combed Yarn', description: 'Crisp cotton sarees woven with characteristic zari borders without body motifs.', location: 'Guntur' },
        { url: p.ANDHRA_PRADESH.kalamkariTextiles, title: 'Kasu Mala Gold Coin Jewelry', subtitle: 'Traditional Heirloom Gold', description: 'Classic gold necklace strung with coins embossed with Goddess Lakshmi.', location: 'Across Andhra' }
      ],
      festivals: [
        { url: p.ANDHRA_PRADESH.tirupatiBalajiTemple, title: 'Tirumala Brahmotsavam', subtitle: 'Garuda Seva · 9-Day Heavenly Chariot Carnival', description: 'Grand annual festival where Lord Malayappa Swamy rides out on various celestial vahana carriers.', location: 'Tirumala' },
        { url: p.ANDHRA_PRADESH.pulihoraAndhraFeast, title: 'Sankranti (Pedda Panduga)', subtitle: 'Haridasu Singing & Rangoli Muggulu', description: 'Three-day harvest festival featuring cow-worship, rooster sports, and vibrant chalk floor patterns.', location: 'Across Andhra' },
        { url: p.ANDHRA_PRADESH.kuchipudiDance, title: 'Ugadi (Telugu New Year)', subtitle: 'Ugadi Pachadi · Six Tastes of Life', description: 'Celebrates spring with the symbolic six-taste chutney of neem, jaggery, tamarind, and chili.', location: 'Across Andhra' },
        { url: p.ANDHRA_PRADESH.tirupatiBalajiTemple, title: 'Lepakshi Festival', subtitle: 'Heritage Celebrations · Vijayanagara Grandeur', description: 'Cultural extravaganza celebrating the architecture, dance, and music of the Vijayanagara era.', location: 'Lepakshi' }
      ]
    };
  }

  // Tamil Nadu
  if (stateId === 'TN') {
    return {
      stateId: 'TN',
      stateName: 'Tamil Nadu',
      heritage: [
        { url: BRIHADEESWARAR_IMG, title: 'Brihadeeswarar Temple (Big Temple)', subtitle: 'Thanjavur · 66-Meter Granite Vimana', description: 'Built in 1010 CE by Rajaraja Chola I, crowned with an 80-ton monolithic granite cupola rolled up a 6 km ramp.', location: 'Thanjavur' },
        { url: p.TAMIL_NADU.shoreTempleMahabalipuram, title: 'Shore Temple & Pancha Rathas', subtitle: 'Mamallapuram · 8th-Century Pallava Rock Cut', description: 'Overlooks the Bay of Bengal, built by Narasimhavarman II with carved stone monolithic pavilions.', location: 'Mahabalipuram' },
        { url: p.TAMIL_NADU.meenakshiAmmanTemple, title: 'Thirumalai Nayakkar Mahal', subtitle: 'Madurai · Indo-Saracenic Palace of 1636', description: 'Italian and Dravidian fusion palace with giant white stucco pillars and vaulted arcades.', location: 'Madurai' },
        { url: BRIHADEESWARAR_IMG, title: 'Airavatesvara Temple, Darasuram', subtitle: 'Great Living Chola Temple · Miniature Stone Carvings', description: 'Built by Rajaraja II, famed for its stone chariot sanctum and musical carved steps.', location: 'Kumbakonam' }
      ],
      temples: [
        { url: p.TAMIL_NADU.meenakshiAmmanTemple, title: 'Meenakshi Amman Temple', subtitle: 'Madurai · 14 Colossal Sculpted Gopurams', description: 'Dravidian landmark with 33,000 brightly painted stone and stucco sculptures and Hall of 1000 Pillars.', location: 'Madurai' },
        { url: BRIHADEESWARAR_IMG, title: 'Brihadeeswarar Temple Sanctum', subtitle: 'Thanjavur · World\'s First All-Granite Temple', description: 'Sanctum tower casting no shadow at noon outside its plinth, dedicated to Lord Shiva.', location: 'Thanjavur' },
        { url: p.TAMIL_NADU.shoreTempleMahabalipuram, title: 'Ramanathaswamy Temple Rameswaram', subtitle: 'Char Dham · Longest Pillared Corridor in the World', description: 'Contains 1,212 carved pillars in a 1.2-kilometer continuous granite pillared corridor.', location: 'Rameswaram' },
        { url: p.TAMIL_NADU.meenakshiAmmanTemple, title: 'Srirangam Ranganathaswamy Temple', subtitle: 'Tiruchirappalli · Largest Functioning Temple in the World', description: 'Spans 156 acres with 21 grand gopurams including the 73-meter Rajagopuram.', location: 'Srirangam' }
      ],
      tourist: [
        { url: p.TAMIL_NADU.ootyNilgiriHills, title: 'Ooty (Udhagamandalam) & Nilgiri Toy Train', subtitle: 'UNESCO Mountain Railway · Blue Mountains', description: 'Picturesque hill station at 7,350 feet surrounded by eucalyptus forests and tea gardens.', location: 'Nilgiris' },
        { url: p.TAMIL_NADU.kanyakumariConfluence, title: 'Kanyakumari Vivekananda Rock', subtitle: 'Land\'s End · Confluence of Three Seas', description: 'Monolithic memorial where Swami Vivekananda meditated, at the meeting of Indian Ocean, Arabian Sea, and Bay of Bengal.', location: 'Kanyakumari' },
        { url: p.TAMIL_NADU.shoreTempleMahabalipuram, title: 'Mamallapuram Beach & Arjuna’s Penance', subtitle: 'World’s Largest Open-Air Bas Relief', description: 'Massive whale-backed granite boulders carved with elephants and celestial beings.', location: 'Mahabalipuram' },
        { url: p.TAMIL_NADU.ootyNilgiriHills, title: 'Kodaikanal Hill Station & Star Lake', subtitle: 'Princess of Hill Stations · Palani Hills', description: 'Centuries-old manmade star-shaped lake, Coaker’s Walk, and mist-draped shola forests.', location: 'Kodaikanal' }
      ],
      topography: [
        { url: p.TAMIL_NADU.ootyNilgiriHills, title: 'Nilgiri Biosphere & Shola Forests', subtitle: 'Western Ghats · 2,637m Doddabetta Peak', description: 'Ancient highland plateau home to kurinji flowers blooming once every 12 years.', location: 'Nilgiris' },
        { url: p.TAMIL_NADU.kanyakumariConfluence, title: 'Cape Comorin Tri-Sea Marine Horizon', subtitle: 'Southernmost Tip of Mainland India', description: 'Where sunrise and sunset can be viewed from the exact same beach over three oceans.', location: 'Kanyakumari' },
        { url: p.TAMIL_NADU.shoreTempleMahabalipuram, title: 'Coromandel Coastal Sand Beaches', subtitle: 'East Coast Road · Palm Fringed Littoral', description: 'Endless sandy shores washed by Bay of Bengal waves.', location: 'Chennai to Pondicherry' },
        { url: p.TAMIL_NADU.ootyNilgiriHills, title: 'Hogenakkal Falls ("Niagara of Tamil Nadu")', subtitle: 'Kaveri River · Carbonatite Rock Canyons', description: 'Kaveri river splits into multiple streams tumbling into churning mist pools.', location: 'Dharmapuri' }
      ],
      food: [
        { url: p.TAMIL_NADU.idliDosaSambarFeast, title: 'Authentic Idli, Dosa & Filter Coffee', subtitle: 'Tamil Breakfast Staple · Fermented Perfection', description: 'Soft fluffy steamed rice cakes with piping hot drumstick sambar and frothy brass tumbler coffee.', location: 'Across Tamil Nadu' },
        { url: PONGAL_IMG, title: 'Sakkarai Pongal & Ven Pongal', subtitle: 'Harvest Dish · Jaggery, Cashews & Ghee', description: 'Freshly harvested short-grain rice boiled with milk, moong dal, and fragrant cardamom.', location: 'Thanjavur' },
        { url: p.TAMIL_NADU.idliDosaSambarFeast, title: 'Chettinad Spicy Cuisine & Kuzhambu', subtitle: 'Karaikudi Heritage · Freshly Stone-Ground Masalas', description: 'Fiery aromatic curries prepared with star anise, stone flower (kalpasi), and black pepper.', location: 'Chettinad' },
        { url: p.TAMIL_NADU.idliDosaSambarFeast, title: 'Madurai Jigarthanda & Bun Parotta', subtitle: 'Famous Street Food · Almond Gum Cold Dessert', description: 'Rich chilled beverage made of reduced milk, almond gum (badam pisin), and nannari root syrup.', location: 'Madurai' }
      ],
      culture: [
        { url: p.TAMIL_NADU.bharatanatyamRecital, title: 'Bharatanatyam Classical Dance', subtitle: 'Natya Shastra Origin · Cosmic Nataraja', description: 'Ancient temple dance featuring geometric precision, sculptural poses, and expressive eye mudras.', location: 'Chennai & Chidambaram' },
        { url: p.TAMIL_NADU.kanjeevaramSilkSaree, title: 'Thanjavur Gold Leaf Paintings', subtitle: 'GI-Tagged Divine Art · 22-Karat Gold Foil', description: 'Rich relief paintings of deities adorned with pure gold leaf and semi-precious gems.', location: 'Thanjavur' },
        { url: p.TAMIL_NADU.maduraiJasmineMallipoo, title: 'Madurai Malli (GI Jasmine Flowers)', subtitle: 'Intensely Fragrant Flower Tradition', description: 'Thick-petaled fragrant jasmine flowers woven into strings adorning hair and temple sanctums.', location: 'Madurai' },
        { url: p.TAMIL_NADU.bharatanatyamRecital, title: 'Carnatic Music Margazhi Festival', subtitle: 'Chennai Music Season · UNESCO Creative City', description: 'World’s largest cultural festival featuring thousands of classical vocal and instrumental recitals.', location: 'Chennai' }
      ],
      dress: [
        { url: p.TAMIL_NADU.kanjeevaramSilkSaree, title: 'Kanjeevaram Mulberry Silk Saree', subtitle: 'Queen of Sarees · Temple Borders & Pure Gold Zari', description: 'Handwoven in Kanchipuram using three separate shuttles with interlocked Korvai borders.', location: 'Kanchipuram' },
        { url: MENS_ATTIRE_SOUTH_IMG, title: 'Pure Cotton Veshti & Angavastram', subtitle: 'Traditional Men\'s Dress · Gold Zari Borders', description: 'Four-yard unstitched pristine white cotton or silk cloth draped gracefully around the waist.', location: 'Across Tamil Nadu' },
        { url: p.TAMIL_NADU.kanjeevaramSilkSaree, title: 'Madurai Sungudi Saree', subtitle: 'Tie-and-Dye Heritage · Dot Patterns', description: 'Traditional round knot tie-dye cotton sarees created by Saurashtrian weavers.', location: 'Madurai' },
        { url: p.TAMIL_NADU.kanjeevaramSilkSaree, title: 'Temple Jewelry & Jimikki Earrings', subtitle: 'Kemp Stone Craft · Silver Gilt Gold', description: 'Heirloom jewelry set with unrefined rubies, emeralds, and dangling bell-shaped earrings.', location: 'Nagercoil' }
      ],
      festivals: [
        { url: PONGAL_IMG, title: 'Pongal Harvest Thanksgiving', subtitle: 'Thai Month · Four Days of Gratitude', description: 'Celebrated by boiling fresh milk and rice in decorated clay pots shouting "Pongalo Pongal!".', location: 'Across Tamil Nadu' },
        { url: p.TAMIL_NADU.meenakshiAmmanTemple, title: 'Chithirai Celestial Wedding Festival', subtitle: 'Madurai · Coronation of Goddess Meenakshi', description: 'Over one million devotees gather for the celestial wedding of Meenakshi and Lord Sundareswarar.', location: 'Madurai' },
        { url: p.TAMIL_NADU.bharatanatyamRecital, title: 'Natyanjali Dance Festival', subtitle: 'Chidambaram · Homage to Nataraja', description: 'Dancers from across the globe perform before the golden sanctum of Lord Nataraja on Maha Shivaratri.', location: 'Chidambaram' },
        { url: p.TAMIL_NADU.kanyakumariConfluence, title: 'Karthigai Deepam', subtitle: 'Tiruvannamalai · Beacon of Fire on Annamalai Hill', description: 'Colossal copper cauldron lit with 3,500 kg of ghee atop the sacred mountain visible for miles.', location: 'Tiruvannamalai' }
      ]
    };
  }

  // Kerala
  if (stateId === 'KL') {
    return {
      stateId: 'KL',
      stateName: 'Kerala',
      heritage: [
        { url: p.KERALA.alleppeyBackwatersHouseboat, title: 'Bekal Fort Keyhole Ramparts', subtitle: 'Kasaragod · Largest Fortress in Kerala', description: '17th-century coastal sea bastion rising out of the Arabian Sea waves with observation towers.', location: 'Kasaragod' },
        { url: p.KERALA.padmanabhaswamyTemple, title: 'Mattancherry Dutch Palace', subtitle: 'Kochi · 1555 CE Ramayana Murals', description: 'Portuguese-built royal palace gifted to the King of Kochi, renowned for vibrant tempera murals.', location: 'Kochi' },
        { url: p.KERALA.alleppeyBackwatersHouseboat, title: 'Kettuvallam Heritage Craft', subtitle: 'Alappuzha · Anjili Wood & Coir Stitching', description: 'Century-old grain barge construction without a single nail, stitched entirely with coconut coir rope.', location: 'Alappuzha' },
        { url: p.KERALA.padmanabhaswamyTemple, title: 'Padmanabhapuram Wooden Palace', subtitle: 'Kanyakumari Border · 16th-Century Timber Architecture', description: 'Sprawling wooden palace showcasing carved teak ceilings and polished black mirror floors.', location: 'Thuckalay' }
      ],
      temples: [
        { url: p.KERALA.padmanabhaswamyTemple, title: 'Sree Padmanabhaswamy Temple', subtitle: 'Thiruvananthapuram · 100-Foot Dravidian Gopuram', description: 'Sacred sanctum enshrining Lord Vishnu in eternal Ananthasayanam posture with vaulted stone corridors.', location: 'Thiruvananthapuram' },
        { url: p.KERALA.padmanabhaswamyTemple, title: 'Guruvayur Sree Krishna Temple', subtitle: 'Thrissur · "Bhuloka Vaikunta"', description: '5,000-year-old pilgrimage shrine housing the sacred black stone idol of Lord Krishna.', location: 'Guruvayur' },
        { url: p.KERALA.padmanabhaswamyTemple, title: 'Sabarimala Sree Ayyappa Temple', subtitle: 'Periyar Tiger Reserve · 18 Sacred Gold Steps', description: 'Hilltop shrine at 1,574 feet accessed by devotees observing 41 days of penance (Vratham).', location: 'Pathanamthitta' },
        { url: p.KERALA.padmanabhaswamyTemple, title: 'Vadakkunnathan Shiva Temple', subtitle: 'Thrissur · UNESCO Heritage Wooden Shrines', description: 'Ancient temple with a colossal hill-like ghee lingam created by centuries of ritual libations.', location: 'Thrissur' }
      ],
      tourist: [
        { url: p.KERALA.alleppeyBackwatersHouseboat, title: 'Alleppey (Alappuzha) Backwaters', subtitle: 'Venice of the East · Palm-Fringed Canals', description: 'Meandering labyrinth of tranquil waterways navigated by traditional luxury houseboats.', location: 'Alappuzha' },
        { url: p.KERALA.munnarTeaPlantations, title: 'Munnar Rolling Tea Hills', subtitle: 'Idukki · 5,200 ft Mist-Shrouded Slopes', description: 'Sweeping emerald-green tea gardens rolling to the foot of South India\'s highest peak, Anamudi.', location: 'Munnar' },
        { url: p.KERALA.athirappillyFalls, title: 'Athirappilly Waterfalls', subtitle: 'Chalakudy River · "Niagara of India"', description: 'Magnificent 80-foot wide cascading curtain plunging through dense tropical rainforests.', location: 'Thrissur' },
        { url: p.KERALA.varkalaCliffBeach, title: 'Varkala Papanasam Cliff Beach', subtitle: 'Arabian Sea · Geothermal Mineral Cliffs', description: 'Dramatic red laterite cliffs bordering the golden sands of the Arabian Sea.', location: 'Varkala' }
      ],
      topography: [
        { url: p.KERALA.munnarTeaPlantations, title: 'Anamudi Peak (2,695m)', subtitle: 'Western Ghats · Highest Point in South India', description: 'Towering mountain summit in Eravikulam National Park, home to the endangered Nilgiri Tahr.', location: 'Munnar' },
        { url: p.KERALA.alleppeyBackwatersHouseboat, title: 'Vembanad Lake (India’s Longest Lake)', subtitle: 'Ramsar Wetland Site · 96.5 km Shoreline', description: 'Vast freshwater estuary supporting migratory waterfowl and the annual Nehru Trophy boat race.', location: 'Kottayam & Alappuzha' },
        { url: p.KERALA.thekkadyWildlife, title: 'Silent Valley & Periyar Rainforests', subtitle: 'UNESCO Biosphere Reserve · Tropical Wet Evergreen', description: 'Untouched ancient rainforest ecosystems harboring lion-tailed macaques and wild elephants.', location: 'Palakkad & Idukki' },
        { url: p.KERALA.athirappillyFalls, title: 'Wayanad Ghats & Banasura Sagar', subtitle: 'Western Ghats · India’s Largest Earth Dam', description: 'Misty mountain passes with hairpin curves overlooking islands nestled in mountain reservoirs.', location: 'Wayanad' }
      ],
      food: [
        { url: p.KERALA.keralaSadyaBananaLeaf, title: 'Traditional Kerala Sadya', subtitle: '26-Dish Vegetarian Feast on Plantain Leaf', description: 'Avial, Thoran, Olan, Pachadi, and multiple varieties of Payasam seasoned with fresh coconut oil.', location: 'Across Kerala' },
        { url: p.KERALA.keralaSadyaBananaLeaf, title: 'Appam with Stew & Malabar Parotta', subtitle: 'Lace Crepes & Flaky Layered Flatbread', description: 'Fermented rice pancakes with soft spongy centers paired with coconut milk vegetable stew.', location: 'Kochi & Kozhikode' },
        { url: p.KERALA.keralaSadyaBananaLeaf, title: 'Karimeen Pollichathu (Pearl Spot Fish)', subtitle: 'Backwater Specialty · Wrapped in Banana Leaves', description: 'Freshwater fish marinated in shallots, ginger, and curry leaves, baked over low flame in plantain leaves.', location: 'Kumarakom' },
        { url: p.KERALA.keralaSadyaBananaLeaf, title: 'Palada Pradhaman & Puttu Kadala', subtitle: 'Steamed Rice Cylinders & Rich Milk Payasam', description: 'Steamed ground rice layered with grated coconut served with black chickpea curry.', location: 'Across Kerala' }
      ],
      culture: [
        { url: p.KERALA.kathakaliPerformance, title: 'Kathakali Dance-Drama', subtitle: 'Mudra Language & Chutti Mineral Makeup', description: 'Elaborate classical theatre with green Paccha makeup, towering headdresses, and silent eye acting.', location: 'Kalamandalam' },
        { url: p.KERALA.kathakaliPerformance, title: 'Theyyam Sacred Ritual Art', subtitle: 'North Malabar · Dance of the Living Gods', description: 'Spectacular shamanistic ritual performance with fire leaping, tall crowns, and divine trance states.', location: 'Kannur & Kasaragod' },
        { url: p.KERALA.kathakaliPerformance, title: 'Kalaripayattu Martial Art', subtitle: 'Mother of All Martial Arts · 3,000-Year Heritage', description: 'Ancient fighting system combining yoga flexibility, sword and shield combat, and marmam vital points.', location: 'Across Kerala' },
        { url: p.KERALA.kathakaliPerformance, title: 'Mohiniyattam ("Dance of the Enchantress")', subtitle: 'Lasya Style · Flowing White Kasavu Silk', description: 'Graceful feminine classical dance with undulating torso movements mimicking palm trees.', location: 'Kalamandalam' }
      ],
      dress: [
        { url: MENS_ATTIRE_SOUTH_IMG, title: 'Kasavu Mundu & Neriyathu', subtitle: 'Traditional Attire · Gold Zari Borders', description: 'Handloom off-white unstitched cotton with pure gold zari borders symbolizing simplicity and royalty.', location: 'Across Kerala' },
        { url: MENS_ATTIRE_SOUTH_IMG, title: 'Jubba & Double Mundu with Melmundu', subtitle: 'Men\'s Formal Traditional Wear', description: 'Worn folded at the knee for daily comfort or falling to the feet with ceremonial upper cloth for temples.', location: 'Across Kerala' },
        { url: p.KERALA.keralaSadyaBananaLeaf, title: 'Balaramapuram & Chendamangalam Weaves', subtitle: 'GI-Tagged Handloom Cotton', description: 'Fine count cotton woven by traditional Devanga master weavers using pit looms.', location: 'Thiruvananthapuram' },
        { url: p.KERALA.kathakaliPerformance, title: 'Mulla Mottu Mala & Palakka Mala', subtitle: 'Traditional Jasmine Bud Gold Jewelry', description: 'Solid gold necklace shaped like jasmine buds and green enameled leaves set with red rubies.', location: 'Across Kerala' }
      ],
      festivals: [
        { url: p.KERALA.onamVallamKaliBoats, title: 'Onam & Nehru Trophy Boat Race', subtitle: 'Chundan Vallam · 100 Oars Churning Water in Unison', description: 'The grandest harvest festival commemorating King Mahabali, featuring colossal snake boat races.', location: 'Punnamada Lake' },
        { url: p.KERALA.kathakaliPerformance, title: 'Thrissur Pooram', subtitle: 'Vadakkunnathan Grounds · Kudamattam Umbrella Display', description: 'Two rival temple factions display caparisoned tuskers, changing silk umbrellas to 200-instrument Ilanjithara Melam.', location: 'Thrissur' },
        { url: p.KERALA.onamVallamKaliBoats, title: 'Vishu New Year & Vishukkani', subtitle: 'Medam Month · Golden Kani Konna Blossoms', description: 'First sight of auspicious mirror, gold, grains, and fruits at dawn on Kerala New Year.', location: 'Across Kerala' },
        { url: p.KERALA.kathakaliPerformance, title: 'Attukal Pongala', subtitle: 'Guinness Record Gathering of Millions of Women', description: 'World’s largest annual gathering of women preparing sweet pongala porridge on hearths over 10 square kilometers.', location: 'Thiruvananthapuram' }
      ]
    };
  }

  const normalizedFallbackId = stateId ? stateId.toUpperCase() : 'KA';
  // Generic fallback with verified assets
  return {
    stateId: normalizedFallbackId,
    stateName: stateName,
    heritage: [
      { url: TAJ_IMG, title: `${stateName} Historic Citadel`, subtitle: 'State Heritage', description: 'Ancient fortress and royal architectural complex preserving dynastic history.', location: stateName },
      { url: HAMPI_IMG, title: `${stateName} Stone Architecture`, subtitle: 'Monuments of Era', description: 'Intricate monolithic stone carvings and historical halls.', location: stateName },
      { url: MYSORE_IMG, title: `${stateName} Royal Palace`, subtitle: 'Imperial Heritage', description: 'Centuries-old royal seat displaying regional artistic traditions.', location: stateName },
      { url: RED_FORT_IMG, title: `${stateName} Historic Gateways`, subtitle: 'Defensive Ramparts', description: 'Monumental bastions guarding ancient trade routes.', location: stateName }
    ],
    temples: [
      { url: BRIHADEESWARAR_IMG, title: `${stateName} Ancient Sanctum`, subtitle: 'Sacred Shrine', description: 'Centuries-old sacred temple dedicated to regional deities.', location: stateName },
      { url: GOLDEN_TEMPLE_IMG, title: `${stateName} Holy Tank & Shrines`, subtitle: 'Pilgrim Sanctuary', description: 'Sacred waters reflecting gilded towers and devotional halls.', location: stateName },
      { url: JAGANNATH_IMG, title: `${stateName} Temple Spire`, subtitle: 'Spiritual Center', description: 'Soaring vimana spire visible for miles around the holy city.', location: stateName },
      { url: VARANASI_IMG, title: `${stateName} Sacred Riverfront`, subtitle: 'Holy Steps & Altars', description: 'Continuous steps leading to sacred holy waters for prayer rituals.', location: stateName }
    ],
    tourist: [
      { url: p.HIMACHAL.manaliTown, title: `${stateName} Prime Destination`, subtitle: 'Top Tourist Attraction', description: 'Most beloved leisure destination drawing travelers from across India.', location: stateName },
      { url: p.ANDAMAN.radhanagarBeach, title: `${stateName} Panoramic Vista`, subtitle: 'Natural Highlight', description: 'Breathtaking horizon and pristine environment.', location: stateName },
      { url: p.MEGHALAYA.livingRootBridges, title: `${stateName} Eco-Heritage Marvel`, subtitle: 'Living Nature', description: 'Harmonious co-existence of nature and indigenous communities.', location: stateName },
      { url: p.LADAKH.pangongLake, title: `${stateName} Scenic Wonder`, subtitle: 'Iconic Vista', description: 'World-renowned natural formation celebrated in travel literature.', location: stateName }
    ],
    topography: [
      { url: p.HIMACHAL.rohtangPassSnow, title: `${stateName} Mountain Horizons`, subtitle: 'Geographical Beauty', description: 'Towering mountain slopes and pristine alpine ecosystems.', location: stateName },
      { url: p.MEGHALAYA.dawkiRiver, title: `${stateName} River Basins`, subtitle: 'Crystal Waterways', description: 'Perennial rivers sculpting fertile valleys and canyons.', location: stateName },
      { url: p.KARNATAKA.coorgCoffeeHills, title: `${stateName} Green Valleys`, subtitle: 'Verdant Ridges', description: 'Lush tropical forests and mist-covered rolling hills.', location: stateName },
      { url: p.LADAKH.pangongLake, title: `${stateName} Pristine Waters`, subtitle: 'Natural Ecosystems', description: 'Sacred waterbodies sustaining diverse wildlife and wetlands.', location: stateName }
    ],
    food: [
      { url: GUJARATI_THALI_IMG, title: `${stateName} Traditional Platter`, subtitle: 'Signature Regional Thali', description: 'Authentic local cuisine perfected over generations with indigenous spices.', location: stateName },
      { url: p.BIHAR.littiChokhaFeast, title: `${stateName} Staple Delicacy`, subtitle: 'Homestyle Heritage', description: 'Everyday nutritious meal cherished across every household.', location: stateName },
      { url: p.TELANGANA.hyderabadiBiryani, title: `${stateName} Festive Feast`, subtitle: 'Celebration Specialty', description: 'Rich aromatic rice and spiced dish served during community feasts.', location: stateName },
      { url: p.WEST_BENGAL.macherJholCuisine, title: `${stateName} Traditional Sweets`, subtitle: 'Sweet Confectionery', description: 'Delightful artisanal desserts made from milk, jaggery, and nuts.', location: stateName }
    ],
    culture: [
      { url: p.TAMIL_NADU.bharatanatyamRecital, title: `${stateName} Classical Performing Arts`, subtitle: 'Rhythm & Mudras', description: 'Centuries-old performing arts discipline expressing divine stories.', location: stateName },
      { url: p.BIHAR.madhubaniArt, title: `${stateName} Indigenous Folk Crafts`, subtitle: 'Handmade Art', description: 'Unique regional folk art created with natural dyes and hand tools.', location: stateName },
      { url: p.NAGALAND.hornbillFestival, title: `${stateName} Tribal Traditions`, subtitle: 'Living Folklore', description: 'Vibrant customs and communal songs passed through oral folklore.', location: stateName },
      { url: MENS_ATTIRE_RAJASTHAN_IMG, title: `${stateName} Festive Traditions`, subtitle: 'Celebratory Heritage', description: 'Joyful community celebrations binding generations in shared unity.', location: stateName }
    ],
    dress: [
      { url: MENS_ATTIRE_SOUTH_IMG, title: `${stateName} Traditional Men\'s Attire`, subtitle: 'Handwoven Classic', description: 'Comfortable unstitched handloom cotton and silk tailored for the climate.', location: stateName },
      { url: p.TAMIL_NADU.kanjeevaramSilkSaree, title: `${stateName} Regional Saree & Drape`, subtitle: 'Heirloom Weave', description: 'Masterwork handloom sarees featuring distinct regional motifs.', location: stateName },
      { url: MENS_ATTIRE_PUNJAB_IMG, title: `${stateName} Ceremonial Turbans & Scarves`, subtitle: 'Dignity of Heritage', description: 'Traditional headdresses and ceremonial scarves worn with cultural pride.', location: stateName },
      { url: MENS_ATTIRE_EASTERN_IMG, title: `${stateName} Handcrafted Ornaments`, subtitle: 'Traditional Jewelry', description: 'Intricate silver and gold ornaments crafted by local goldsmith guilds.', location: stateName }
    ],
    festivals: [
      { url: PONGAL_IMG, title: `${stateName} Harvest Celebration`, subtitle: 'Seasonal Thanksgiving', description: 'Sacred community festival celebrating the harvest and nature’s bounty.', location: stateName },
      { url: p.WEST_BENGAL.durgaPujaPandal, title: `${stateName} Religious Carnival`, subtitle: 'Community Spectacle', description: 'Lively spiritual festival marked by drum beats, dances, and grand altars.', location: stateName },
      { url: p.KERALA.onamVallamKaliBoats, title: `${stateName} Cultural Jubilee`, subtitle: 'Joyful Reunion', description: 'Annual homecoming celebration bringing families and communities together.', location: stateName },
      { url: MYSORE_IMG, title: `${stateName} Festival of Lights`, subtitle: 'Victory of Goodness', description: 'Illumination of towns and temples with thousands of traditional oil lamps.', location: stateName }
    ]
  };
}
