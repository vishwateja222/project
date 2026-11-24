/**
 * ============================================================================
 * BHARAT DHARSANA — COMPREHENSIVE SEASONAL CLIMATE & TRAVEL GUIDE
 * ============================================================================
 * Complete monthly average temperature ranges (°C max/min), rainfall patterns,
 * ideal travel seasons (Peak, Shoulder, Monsoon), and seasonal packing advice
 * for ALL 28 Indian States and 8 Union Territories.
 */

export interface MonthClimateData {
  month: 'Jan' | 'Feb' | 'Mar' | 'Apr' | 'May' | 'Jun' | 'Jul' | 'Aug' | 'Sep' | 'Oct' | 'Nov' | 'Dec';
  avgHigh: number; // in °C
  avgLow: number;  // in °C
  rainfall: 'Dry' | 'Low' | 'Moderate' | 'Heavy' | 'Very Heavy';
  season: 'Winter' | 'Summer / Pre-Monsoon' | 'Monsoon' | 'Post-Monsoon';
  travelRating: 'Best' | 'Great' | 'Good' | 'Hot / Humid' | 'Heavy Monsoon' | 'Chilly';
}

export interface StateClimateProfile {
  stateId: string;
  stateName: string;
  climateType: string;
  idealSeason: string;
  peakSeason: {
    months: string;
    description: string;
  };
  shoulderSeason: {
    months: string;
    description: string;
  };
  monsoonSeason: {
    months: string;
    description: string;
  };
  overview: string;
  packingAdvice: {
    winter: string;
    summer: string;
    monsoon: string;
  };
  seasonalHighlights: {
    winter: string;
    summer: string;
    monsoon: string;
  };
  monthlyTemps: MonthClimateData[];
}

export const STATE_CLIMATE_DATABASE: Record<string, StateClimateProfile> = {
  // 1. ANDHRA PRADESH
  AP: {
    stateId: 'AP',
    stateName: 'Andhra Pradesh',
    climateType: 'Tropical Semi-Arid & Coastal Humid',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant daytime temperatures, cool evenings, perfect for Tirumala pilgrimage and Araku Valley explorations.'
    },
    shoulderSeason: {
      months: 'September to October & March',
      description: 'Moderate weather following the monsoon, lush greenery across the Eastern Ghats.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Southwest monsoon brings moderate to heavy coastal rainfall; cyclonic showers occur in October-November.'
    },
    overview: 'Andhra Pradesh experiences hot, humid summers along its 974 km coastline and warm interior plateaus. Winters (Nov–Feb) are mild and pleasant with temperatures averaging 18°C to 30°C. The Eastern Ghats (Araku Valley, Horsley Hills) remain cooler year-round.',
    packingAdvice: {
      winter: 'Light cotton shirts and breathable trousers; carry a light shawl or sweater for hill stations like Araku and Horsley Hills.',
      summer: 'Ultra-light cotton fabrics, sunscreen (SPF 50), UV sunglasses, broad-rimmed sun hats, and hydration electrolytes.',
      monsoon: 'Sturdy waterproof sandals, compact umbrellas, water-resistant daypacks, and quick-drying apparel.'
    },
    seasonalHighlights: {
      winter: 'Flamingo Festival at Pulicat Lake, Brahmotsavam at Tirumala, scenic coffee plantation tours in Araku Valley.',
      summer: 'Cool hill retreat at Horsley Hills, mango harvesting season, temple festivals.',
      monsoon: 'Surging Talakona and Katiki waterfalls, verdant rice fields of the Godavari-Krishna delta.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 29, avgLow: 18, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 31, avgLow: 20, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 34, avgLow: 23, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Apr', avgHigh: 37, avgLow: 26, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 39, avgLow: 28, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 36, avgLow: 27, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Jul', avgHigh: 33, avgLow: 26, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 33, avgLow: 25, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 33, avgLow: 25, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Oct', avgHigh: 32, avgLow: 23, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Great' },
      { month: 'Nov', avgHigh: 30, avgLow: 20, rainfall: 'Moderate', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 28, avgLow: 18, rainfall: 'Low', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 2. ARUNACHAL PRADESH
  AR: {
    stateId: 'AR',
    stateName: 'Arunachal Pradesh',
    climateType: 'Alpine to Subtropical Montane',
    idealSeason: 'October to April',
    peakSeason: {
      months: 'October to March',
      description: 'Crisp mountain air, snowcapped Himalayan summits in Tawang, clear azure skies and Losar celebrations.'
    },
    shoulderSeason: {
      months: 'April to May',
      description: 'Rhododendron and orchid blooms carpeting the valleys, pleasant mountain trekking conditions.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Torrential rainfall causing mountain roadblocks; rivers surge and lush rain forests thrive.'
    },
    overview: 'Known as the "Land of the Dawn-Lit Mountains", Arunachal Pradesh features dramatic climatic elevation zones from subtropical valleys at 300m to frozen Himalayan passes exceeding 5,000m. Winters bring freezing temperatures and heavy snow to Tawang, Sela Pass, and Mechuka.',
    packingAdvice: {
      winter: 'Heavy thermal inners, down jackets, fleece mid-layers, windproof outer shells, thermal gloves, woollen beanies, and insulated boots.',
      summer: 'Light woollen sweaters or jackets for evenings, breathable full-sleeved shirts, sturdy trekking shoes, and rain jacket.',
      monsoon: 'Heavy-duty waterproof rainwear, waterproof hiking boots, dry bags for electronics, and insect repellent.'
    },
    seasonalHighlights: {
      winter: 'Snowy Sela Pass at 13,700 ft, Losar Festival in Tawang Monastery, Torgya monastic mask dances.',
      summer: 'Ziro Valley spring blooms, Apatani tribal homestays, birdwatching in Namdapha National Park.',
      monsoon: 'Majestic roaring waterfalls in Dirang and Pasighat, lush dense rainforest canopy.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 14, avgLow: 2, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 16, avgLow: 4, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 20, avgLow: 8, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 23, avgLow: 12, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'May', avgHigh: 25, avgLow: 15, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Jun', avgHigh: 26, avgLow: 18, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Jul', avgHigh: 27, avgLow: 19, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 27, avgLow: 19, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 26, avgLow: 17, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 23, avgLow: 12, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 19, avgLow: 7, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 15, avgLow: 3, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 3. ASSAM
  AS: {
    stateId: 'AS',
    stateName: 'Assam',
    climateType: 'Tropical Subtropical Monsoon',
    idealSeason: 'October to April',
    peakSeason: {
      months: 'November to March',
      description: 'Cool, crisp weather ideal for Kaziranga elephant and jeep safaris, Brahmaputra river cruises, and Majuli island cultural tours.'
    },
    shoulderSeason: {
      months: 'April & October',
      description: 'April celebrates Rongali Bihu with song and dance; October offers post-monsoon freshness across tea gardens.'
    },
    monsoonSeason: {
      months: 'May to September',
      description: 'Intense monsoon rains lead to seasonal flooding of the Brahmaputra; Kaziranga and Manas national parks close.'
    },
    overview: 'Assam has a humid subtropical climate with lush emerald tea plantations and the mighty Brahmaputra river. Winters are pleasantly dry with foggy mornings (10°C to 24°C). National parks operate from November through April.',
    packingAdvice: {
      winter: 'Light to medium woollens for early morning Kaziranga safaris, light cardigans, binoculars, and walking shoes.',
      summer: 'Cool cottons, hats, umbrella, and sunglasses.',
      monsoon: 'Full waterproof rain gear, insect repellent, waterproof footwear, and quick-dry clothing.'
    },
    seasonalHighlights: {
      winter: 'One-horned rhino spotting in Kaziranga, river cruises on Brahmaputra, Raas Mahotsav on Majuli Island.',
      summer: 'Rongali Bihu spring harvest festivities, tea flush picking in Jorhat.',
      monsoon: 'Ambubachi Mela at Kamakhya Temple, thunderous waterfalls of Haflong.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 23, avgLow: 10, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 26, avgLow: 12, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 30, avgLow: 16, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 31, avgLow: 20, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'May', avgHigh: 32, avgLow: 23, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Jun', avgHigh: 32, avgLow: 25, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Jul', avgHigh: 32, avgLow: 26, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 33, avgLow: 26, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 32, avgLow: 24, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 30, avgLow: 20, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Great' },
      { month: 'Nov', avgHigh: 27, avgLow: 15, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 24, avgLow: 11, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 4. BIHAR
  BR: {
    stateId: 'BR',
    stateName: 'Bihar',
    climateType: 'Humid Subtropical Continental',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant, dry winter days (9°C–24°C), ideal for Bodh Gaya Buddhist pilgrimages, Nalanda ruins, and Rajgir ropeway.'
    },
    shoulderSeason: {
      months: 'October & March',
      description: 'Warm afternoons and comfortable evenings; Chhath Puja grand celebrations in October/November.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Humid monsoon downpours feeding the holy Ganga and Gandak rivers.'
    },
    overview: 'Bihar experiences extreme continental climate with sizzling summers reaching 42°C in May-June and cold foggy winters in December-January. The autumn-winter window is peaceful and comfortable for spiritual and historical expeditions.',
    packingAdvice: {
      winter: 'Warm jacket or sweaters for foggy mornings and evenings, comfortable socks and slip-on shoes for temple sanctums.',
      summer: 'Light loose cotton wear, caps, sunglasses, and frequent electrolyte hydration.',
      monsoon: 'Umbrella, light windcheater, and water-resistant footwear.'
    },
    seasonalHighlights: {
      winter: 'International Buddhist Conclave in Bodh Gaya, Rajgir Mahotsav, Sonepur Cattle Fair.',
      summer: 'Shahi Litchi harvesting in Muzaffarpur, quiet museum visits.',
      monsoon: 'Chhath Puja preparation, Ganga Aarti on Patna Ghats.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 23, avgLow: 9, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 27, avgLow: 12, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 33, avgLow: 17, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 38, avgLow: 23, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 40, avgLow: 26, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 37, avgLow: 27, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jul', avgHigh: 33, avgLow: 26, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 33, avgLow: 26, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 32, avgLow: 25, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 31, avgLow: 21, rainfall: 'Low', season: 'Post-Monsoon', travelRating: 'Great' },
      { month: 'Nov', avgHigh: 28, avgLow: 15, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 24, avgLow: 10, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 5. CHHATTISGARH
  CG: {
    stateId: 'CG',
    stateName: 'Chhattisgarh',
    climateType: 'Tropical Wet and Dry',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Cool crisp days, Bastar tribal festivals, and pristine national parks open for safaris.'
    },
    shoulderSeason: {
      months: 'September to October',
      description: 'Lush green sal forests, Chitrakote "Niagara of India" waterfall roaring at peak volume.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Abundant rains nourish dense tribal deciduous forests; waterfalls become sensational natural spectacles.'
    },
    overview: 'Chhattisgarh boasts 44% forest cover. Central plains get hot in summer (May reaches 41°C), while the Bastar and Mainpat plateaus are considerably cooler. Post-monsoon into winter is the crown season for visiting Chitrakote and Tirathgarh waterfalls.',
    packingAdvice: {
      winter: 'Light sweaters or cardigans for evenings, comfortable walking boots for forest trails.',
      summer: 'Breathable cottons, wide sunhats, hydration packs.',
      monsoon: 'Raincoats, waterproof phone cases, sturdy grip hiking shoes.'
    },
    seasonalHighlights: {
      winter: 'Bastar Dussehra 75-day tribal spectacle, Sirpur National Dance and Music Festival.',
      summer: 'Trek up to Mainpat ("Shimla of Chhattisgarh") and Tibetan settlements.',
      monsoon: 'Chitrakote Falls in full majestic horseshoe flood on the Indravati river.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 27, avgLow: 12, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 31, avgLow: 15, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 35, avgLow: 20, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 39, avgLow: 24, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 41, avgLow: 27, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 35, avgLow: 26, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Jul', avgHigh: 30, avgLow: 24, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 29, avgLow: 23, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 30, avgLow: 23, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Oct', avgHigh: 31, avgLow: 19, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 29, avgLow: 15, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 27, avgLow: 12, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 6. GOA
  GA: {
    stateId: 'GA',
    stateName: 'Goa',
    climateType: 'Tropical Coastal Monsoon',
    idealSeason: 'November to February',
    peakSeason: {
      months: 'November to February',
      description: 'Dry, sunny 28°C–32°C days, balmy nights (20°C), calm Arabian Sea for water sports, beach shacks and music festivals.'
    },
    shoulderSeason: {
      months: 'October & March to April',
      description: 'Pleasant with fewer tourists, peaceful beach stays, and vibrant Goa Carnival in February/March.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Dramatic tropical rains, emerald paddy fields, surging Dudhsagar falls, and Sao Joao festival.'
    },
    overview: 'Goa has a quintessential tropical maritime climate. From mid-November to February, the sea is gentle and rainfall is virtually zero. The monsoon (Jun–Sep) transforms Goa into a tranquil green sanctuary with lush spice plantations and cascading waterfalls.',
    packingAdvice: {
      winter: 'Breezy beachwear, cotton shorts, sundresses, flip-flops, sunglasses, and reef-safe sunscreen.',
      summer: 'Lightest linens, caps, swimwear, and evening beach casuals.',
      monsoon: 'Light waterproof ponchos, waterproof backpacks, quick-drying sandals, and mosquito repellent.'
    },
    seasonalHighlights: {
      winter: 'Sunburn Festival, Christmas and New Year beach celebrations, Old Goa feast of St. Francis Xavier.',
      summer: 'Goa Carnival with colourful street floats and Latin rhythms, tranquil dolphin cruises.',
      monsoon: 'Dudhsagar Falls four-tiered cascade, Sao Joao boat wells jumping festival, spice farm treks.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 31, avgLow: 19, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 32, avgLow: 20, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 32, avgLow: 22, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 33, avgLow: 25, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'May', avgHigh: 33, avgLow: 26, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 30, avgLow: 24, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Jul', avgHigh: 29, avgLow: 24, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 29, avgLow: 24, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 30, avgLow: 23, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 32, avgLow: 23, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Great' },
      { month: 'Nov', avgHigh: 32, avgLow: 21, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 32, avgLow: 19, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 7. GUJARAT
  GJ: {
    stateId: 'GJ',
    stateName: 'Gujarat',
    climateType: 'Semi-Arid to Desert & Maritime Coastal',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Cool crisp desert nights, Rann Utsav full moon white desert glamping, Gir Asiatic lion safaris, and Modhera Dance Festival.'
    },
    shoulderSeason: {
      months: 'October & March',
      description: 'Navratri 9 nights of Garba in October; pleasant heritage walks in UNESCO Ahmedabad.'
    },
    monsoonSeason: {
      months: 'July to September',
      description: 'Modest to heavy rains in south Gujarat; Saputara hill station turns verdant green.'
    },
    overview: 'Gujarat spans arid deserts in Kutch to tropical coasts in Saurashtra. Summers (Apr–Jun) can exceed 42°C in Ahmedabad and Bhuj. Winters (Nov–Feb) are dry and comfortable (12°C–29°C), providing the absolute best conditions for the White Rann tent city and Gir National Park.',
    packingAdvice: {
      winter: 'Warm jacket or fleece for chilly Kutch desert nights (drops to 8°C); light cottons for sunny daytime explorations.',
      summer: 'Airy cotton clothing, sun hat, UV sunglasses, scarf for desert dust, and high SPF sunscreen.',
      monsoon: 'Light rainwear and waterproof footwear for visits to Saputara or coastal Somnath.'
    },
    seasonalHighlights: {
      winter: 'Rann Utsav on the white salt flats, International Kite Festival (Uttarayan) in January, Gir lion sightings.',
      summer: 'Alphonso and Kesar mango feasts in Talala, evening breeze on Dwarka promenade.',
      monsoon: 'Saputara Monsoon Festival, migratory flamingos arriving at Khijadiya Bird Sanctuary.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 28, avgLow: 12, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 31, avgLow: 14, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 36, avgLow: 19, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 40, avgLow: 24, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 42, avgLow: 27, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 38, avgLow: 27, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jul', avgHigh: 33, avgLow: 26, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 32, avgLow: 25, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 33, avgLow: 24, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 35, avgLow: 21, rainfall: 'Low', season: 'Post-Monsoon', travelRating: 'Great' },
      { month: 'Nov', avgHigh: 33, avgLow: 16, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 29, avgLow: 13, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 8. HARYANA
  HR: {
    stateId: 'HR',
    stateName: 'Haryana',
    climateType: 'Semi-Arid Continental',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Chilly winter weather (7°C–22°C), crisp sun, Surajkund International Crafts Mela in February, and Sultanpur bird sanctuary visits.'
    },
    shoulderSeason: {
      months: 'October & March',
      description: 'Mild, agreeable temperatures; harvest celebrations and Kurukshetra heritage walks.'
    },
    monsoonSeason: {
      months: 'July to September',
      description: 'Seasonal monsoon showers bring relief from dry summer heat; green rural fields.'
    },
    overview: 'Haryana has dry, hot summers reaching 42°C+ and brisk winters dipping to 4°C at night. Winters are dry, sunlit, and optimal for outdoor heritage visits to Kurukshetra, Pinjore Gardens, and migratory birdwatching at Sultanpur National Park.',
    packingAdvice: {
      winter: 'Heavy woollens, coats, scarves, and thermal inners for December-January evenings; comfortable walking boots.',
      summer: 'Light cotton garments, hats, sunglasses, and frequent water bottles.',
      monsoon: 'Light rain jacket, umbrella, and waterproof footwear.'
    },
    seasonalHighlights: {
      winter: 'Surajkund International Crafts Mela in Faridabad, migratory pelicans and flamingos at Sultanpur, Pinjore Heritage Festival.',
      summer: 'Evening strolls in Yadavindra (Pinjore) Gardens, indoor cultural arts.',
      monsoon: 'Teej festival swings and traditional Ghewar sweets across Haryana villages.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 20, avgLow: 7, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 24, avgLow: 10, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 30, avgLow: 15, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 37, avgLow: 21, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 41, avgLow: 26, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 40, avgLow: 28, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jul', avgHigh: 35, avgLow: 27, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 33, avgLow: 26, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 34, avgLow: 24, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Oct', avgHigh: 33, avgLow: 18, rainfall: 'Dry', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 28, avgLow: 12, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 22, avgLow: 8, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 9. HIMACHAL PRADESH
  HP: {
    stateId: 'HP',
    stateName: 'Himachal Pradesh',
    climateType: 'Montane & Alpine Himalayan',
    idealSeason: 'March to June & September to December',
    peakSeason: {
      months: 'March to June (Summer) & Dec to Feb (Snow)',
      description: 'Pleasant summer escape (15°C–28°C) from the plains; winter brings magical snowfall in Shimla, Manali, Spiti, and Solang Valley.'
    },
    shoulderSeason: {
      months: 'September to November',
      description: 'Clear autumn skies, golden apple harvesting season, crisp mountain views and uncrowded valleys.'
    },
    monsoonSeason: {
      months: 'July to August',
      description: 'Heavy rains in Kangra and Kullu; risk of landslides; Spiti and Lahaul remain in rain shadow.'
    },
    overview: 'From pine-scented colonial hill retreats to high-altitude Tibetan monasteries in Spiti Valley, Himachal offers dual travel peaks. Summer brings respite from the plains, while winter transforms the upper ranges into a wonderland for skiing and snowfall lovers.',
    packingAdvice: {
      winter: 'Heavy down jackets, fleece layers, thermal inners, snow boots, woollen caps, gloves, and sunglasses for snow glare.',
      summer: 'Light woollens or cardigans for cool evenings; cotton shirts, sun hats, and sturdy hiking shoes.',
      monsoon: 'Waterproof raincoats, sturdy non-slip trekking boots, dry sacks, and emergency medical kits.'
    },
    seasonalHighlights: {
      winter: 'Snow sports at Solang Valley, ice skating in Shimla, snow-clad Rohtang Pass, Spiti winter expedition.',
      summer: 'Paragliding in Bir Billing, Dharamshala Dalai Lama temple visits, apple orchard walks in Kinnaur.',
      monsoon: 'Trekking through high-altitude rain shadow Spiti, Minjar Fair in Chamba.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 11, avgLow: 2, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 12, avgLow: 3, rainfall: 'Moderate', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 16, avgLow: 7, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 21, avgLow: 11, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'May', avgHigh: 25, avgLow: 15, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Jun', avgHigh: 26, avgLow: 16, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Jul', avgHigh: 22, avgLow: 16, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 21, avgLow: 15, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 21, avgLow: 13, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Oct', avgHigh: 19, avgLow: 10, rainfall: 'Low', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 16, avgLow: 7, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 13, avgLow: 4, rainfall: 'Low', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 10. JHARKHAND
  JH: {
    stateId: 'JH',
    stateName: 'Jharkhand',
    climateType: 'Humid Subtropical to Tropical Wet and Dry',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant sunny days (11°C–25°C), cool nights, perfect for exploring Hundru and Dassam falls, Betla National Park, and Deoghar Baidyanath Jyotirlinga.'
    },
    shoulderSeason: {
      months: 'October & March',
      description: 'Gentle post-monsoon breeze, Sarhul spring flower celebrations in March.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Monsoon rains replenish rivers and plunge waterfalls of the Chota Nagpur plateau into thunderous cascades.'
    },
    overview: 'Jharkhand ("Land of Forests") sits on the mineral-rich Chota Nagpur Plateau. Summers can be hot in the plains, but Ranchi ("City of Waterfalls") and Netarhat ("Queen of Chotanagpur") remain temperate. Winters offer sparkling clear weather for nature and heritage discovery.',
    packingAdvice: {
      winter: 'Light jackets, pullovers, and shawls for evening temperatures dipping to 10°C; comfortable walking footwear.',
      summer: 'Light cotton fabrics, sunscreen, sunglasses, and caps.',
      monsoon: 'Raincoats, umbrellas, and waterproof hiking shoes for slippery waterfall trails.'
    },
    seasonalHighlights: {
      winter: 'Hundru, Jonha, and Dassam Waterfalls, Betla tiger reserve safari, Netarhat sunset point.',
      summer: 'Sarhul tribal spring festival with Sal tree blossom rituals, serene plateau resorts.',
      monsoon: 'Shravani Mela pilgrimage at Baidyanath Dham Deoghar with thousands of saffron-clad Kanwariyas.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 24, avgLow: 10, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 28, avgLow: 13, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 33, avgLow: 18, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 38, avgLow: 23, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 40, avgLow: 25, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 35, avgLow: 25, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Jul', avgHigh: 30, avgLow: 23, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 29, avgLow: 23, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 30, avgLow: 22, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Oct', avgHigh: 30, avgLow: 18, rainfall: 'Low', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 27, avgLow: 13, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 24, avgLow: 10, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 11. KARNATAKA
  KA: {
    stateId: 'KA',
    stateName: 'Karnataka',
    climateType: 'Tropical Wet and Dry to Maritime Coast & Deccan Plateau',
    idealSeason: 'September to March',
    peakSeason: {
      months: 'October to February',
      description: 'Pleasant 16°C–29°C temperatures across the Deccan, illuminated Mysuru Dasara, clear blue skies over Hampi ruins, and coffee plantation tours in Coorg & Chikmagalur.'
    },
    shoulderSeason: {
      months: 'March & September',
      description: 'Mild weather with green Western Ghats; great for wildlife safaris at Nagarhole and Kabini.'
    },
    monsoonSeason: {
      months: 'June to August',
      description: 'Heavy southwest monsoon showers in the Western Ghats and coastal Karavali; Jog Falls plunges in epic fourfold fury.'
    },
    overview: 'Karnataka enjoys pleasant plateau weather in Bengaluru and Mysuru year-round. Northern heritage plains (Hampi, Badami) get hot in summer (38°C+), making October through March the undisputed ideal window for archaeological explorations and wildlife safaris.',
    packingAdvice: {
      winter: 'Light sweaters or hoodies for chilly Coorg/Chikmagalur mornings (12°C); breathable cottons and walking shoes for Hampi rock ruins.',
      summer: 'Lightweight linen/cotton clothes, wide-brim hat, sunscreen, sunglasses, and water bottles.',
      monsoon: 'Heavy waterproof jacket, leech-proof socks for rainforest treks in Agumbe/Coorg, and umbrellas.'
    },
    seasonalHighlights: {
      winter: 'Grand Mysore Dasara illuminated palace procession, Hampi Utsav cultural carnival, Kabini leopard and black panther safaris.',
      summer: 'Cool coffee blossoms in Coorg, temple festival car festivals in Melukote and Belur.',
      monsoon: 'Jog Falls in full 830-foot roar, lush rainforest walks in Agumbe ("Cherrapunji of the South").'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 28, avgLow: 15, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 31, avgLow: 17, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 34, avgLow: 20, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 35, avgLow: 22, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'May', avgHigh: 34, avgLow: 22, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Jun', avgHigh: 29, avgLow: 20, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Jul', avgHigh: 28, avgLow: 20, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 28, avgLow: 20, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 29, avgLow: 19, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Best' },
      { month: 'Oct', avgHigh: 29, avgLow: 19, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 28, avgLow: 17, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 27, avgLow: 15, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 12. KERALA
  KL: {
    stateId: 'KL',
    stateName: 'Kerala',
    climateType: 'Tropical Maritime Monsoon',
    idealSeason: 'September to March',
    peakSeason: {
      months: 'October to February',
      description: 'Cool sea breezes, calm backwaters, lush green landscapes after the monsoon, and peak Ayurvedic rejuvenation season.'
    },
    shoulderSeason: {
      months: 'March & September',
      description: 'Grand Onam harvest festivities in August/September; snake boat races (Vallam Kali) and temple poorams in March.'
    },
    monsoonSeason: {
      months: 'June to August (Edavappathi)',
      description: 'Southwest monsoon transforms Kerala into a therapeutic haven; premier season for traditional Ayurvedic Panchakarma treatments.'
    },
    overview: 'With over 580 km of Arabian coastline and towering misty Western Ghats, Kerala maintains a tropical climate with high humidity. Munnar, Wayanad, and Thekkady offer cool highland retreats year-round. Houseboat cruising on Alleppey backwaters is magical in winter.',
    packingAdvice: {
      winter: 'Breathable cotton casuals, modest temple clothing (dhotis/sarees for Padmanabhaswamy), light cardigan for Munnar hill stations.',
      summer: 'Loose, light cotton fabrics, hats, sunglasses, and UV protection.',
      monsoon: 'Light rainwear, umbrella, water-resistant sandals, and mosquito repellent.'
    },
    seasonalHighlights: {
      winter: 'Kochi-Muziris Biennale, Theyyam fire rituals in Kannur, Periyar elephant sightings, Alleppey houseboat cruises.',
      summer: 'Thrissur Pooram with 30 caparisoned elephants and Kudamattom umbrella exchanges, tea garden trekking.',
      monsoon: 'Nehru Trophy Snake Boat Race on Punnamada Lake, Athirappilly waterfall flood, Ayurvedic spa treatments.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 31, avgLow: 22, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 32, avgLow: 23, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 33, avgLow: 25, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 33, avgLow: 26, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'May', avgHigh: 32, avgLow: 25, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Jun', avgHigh: 30, avgLow: 24, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Jul', avgHigh: 29, avgLow: 23, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 30, avgLow: 24, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 30, avgLow: 24, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Best' },
      { month: 'Oct', avgHigh: 31, avgLow: 24, rainfall: 'Heavy', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 31, avgLow: 23, rainfall: 'Moderate', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 31, avgLow: 22, rainfall: 'Low', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 13. MADHYA PRADESH
  MP: {
    stateId: 'MP',
    stateName: 'Madhya Pradesh',
    climateType: 'Subtropical Continental',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant sunny days (10°C–26°C), crisp evenings, Khajuraho Dance Festival, and prime tiger spotting in Bandhavgarh, Kanha, and Pench.'
    },
    shoulderSeason: {
      months: 'October & March',
      description: 'Comfortable post-monsoon weather; Sanchi Stupa and Mandu monuments shine amid fresh greenery.'
    },
    monsoonSeason: {
      months: 'July to September',
      description: 'Rains transform historic Mandu ("City of Joy") and Pachmarhi hill station into romantic mist-covered havens.'
    },
    overview: 'As the heart of India, Madhya Pradesh has hot dry summers (May crosses 42°C) and chilly, sun-drenched winters. The winter period offers world-class wildlife safari conditions in its six tiger reserves, alongside pleasant temple tours in Ujjain and Khajuraho.',
    packingAdvice: {
      winter: 'Warm fleece jacket, gloves, and muffler for open-top morning jeep safaris (temperatures can plunge to 5°C); light cottons for daytime.',
      summer: 'Light breathable clothes, safari hats, sunglasses, and high-SPF sunscreen.',
      monsoon: 'Sturdy umbrellas, waterproof trekking shoes, and light raincoats.'
    },
    seasonalHighlights: {
      winter: 'Khajuraho Dance Festival against floodlit UNESCO temples, Bandhavgarh and Kanha tiger safaris, Tansen Music Festival in Gwalior.',
      summer: 'Bhasma Aarti at Mahakaleshwar Ujjain, sunset boat rides along Bhedaghat Marble Rocks on the Narmada.',
      monsoon: 'Mandu Monsoon Festival at Jahaz Mahal, Bee Falls and Duchess Falls in Pachmarhi.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 25, avgLow: 10, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 28, avgLow: 12, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 34, avgLow: 18, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 39, avgLow: 23, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 42, avgLow: 27, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 37, avgLow: 26, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Jul', avgHigh: 30, avgLow: 23, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 29, avgLow: 23, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 30, avgLow: 22, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Oct', avgHigh: 32, avgLow: 18, rainfall: 'Low', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 29, avgLow: 13, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 25, avgLow: 10, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 14. MAHARASHTRA
  MH: {
    stateId: 'MH',
    stateName: 'Maharashtra',
    climateType: 'Tropical Monsoon Coast & Semi-Arid Deccan Plateau',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant, dry coastal weather in Mumbai (18°C–31°C), cool breezy hill stations like Mahabaleshwar and Matheran, and Ajanta-Ellora caves.'
    },
    shoulderSeason: {
      months: 'September to October',
      description: 'Lush green Sahyadri Ghats after the monsoon; Kaas Plateau ("Valley of Flowers") blooms with millions of wildflowers.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Heavy rains along Konkan coast and Western Ghats; Sahyadri fort trekking and waterfall repelling peak.'
    },
    overview: 'Maharashtra spans coastal Konkan, the rugged Western Ghats (Sahyadris), and the broad Deccan plateau. Winters are mild and comfortable for exploring Mumbai heritage, wine tasting in Nashik, and cave explorations at UNESCO Ajanta & Ellora.',
    packingAdvice: {
      winter: 'Light layers, cotton shirts; carry a light jacket for hill stations like Mahabaleshwar or Panchgani (drops to 10°C).',
      summer: 'Light cotton garments, caps, sunglasses, and hydration packs.',
      monsoon: 'Trekking shoes with high-grip soles, waterproof daypacks, ponchos, and umbrellas.'
    },
    seasonalHighlights: {
      winter: 'Banganga Music Festival in Mumbai, SulaFest wine and music celebration in Nashik, Ellora-Ajanta International Festival.',
      summer: 'Fresh strawberry picking in Mahabaleshwar, Ratnagiri Alphonso mango season.',
      monsoon: 'Kaas Plateau UNESCO wildflower bloom, Tamhini Ghat roaring waterfalls, Harishchandragad fort treks.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 31, avgLow: 17, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 32, avgLow: 18, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 33, avgLow: 21, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 34, avgLow: 24, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'May', avgHigh: 34, avgLow: 27, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 32, avgLow: 26, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Jul', avgHigh: 30, avgLow: 25, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 30, avgLow: 25, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 31, avgLow: 24, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 33, avgLow: 23, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 34, avgLow: 21, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 32, avgLow: 18, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 15. MANIPUR
  MN: {
    stateId: 'MN',
    stateName: 'Manipur',
    climateType: 'Subtropical Mountainous',
    idealSeason: 'October to April',
    peakSeason: {
      months: 'October to March',
      description: 'Pleasant sunny days (10°C–24°C), annual Manipur Sangai Festival in November, and boat rides on Loktak floating lake.'
    },
    shoulderSeason: {
      months: 'April to May',
      description: 'Mild spring season, blooming of the rare Shirui Lily on Shirui Peak in Ukhrul.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Copious rainfall fills Loktak Lake and enriches the phumdis (floating biomass islands).'
    },
    overview: 'Surrounded by forested mountain ridges, Manipur boasts the world-famous freshwater Loktak Lake with floating Keibul Lamjao National Park (home to the endangered Sangai brow-antlered deer). Winters are crisp, dry, and ideal for cultural tourism.',
    packingAdvice: {
      winter: 'Warm woollens and fleece jackets for cool evenings (drops to 4°C in Jan); comfortable walking shoes.',
      summer: 'Light cotton shirts and trousers; light cardigan for nights.',
      monsoon: 'Raincoats, waterproof boots, and umbrellas.'
    },
    seasonalHighlights: {
      winter: 'Manipur Sangai Festival (Nov), Loktak Lake floating phumdis boat tours, Keibul Lamjao deer spotting.',
      summer: 'Shirui Lily Festival in Ukhrul (May), Kang (Rath Yatra) chariot festival.',
      monsoon: 'Thabal Chongba folk dance festival, lush misty green valleys of Senapati.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 21, avgLow: 4, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 24, avgLow: 7, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 27, avgLow: 11, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 29, avgLow: 15, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'May', avgHigh: 29, avgLow: 18, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Jun', avgHigh: 29, avgLow: 21, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Jul', avgHigh: 29, avgLow: 22, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 29, avgLow: 21, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 29, avgLow: 20, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 27, avgLow: 16, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 24, avgLow: 10, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 21, avgLow: 5, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 16. MEGHALAYA
  ML: {
    stateId: 'ML',
    stateName: 'Meghalaya',
    climateType: 'Montane Subtropical Oceanic (High Rainfall)',
    idealSeason: 'October to April',
    peakSeason: {
      months: 'November to February',
      description: 'Crystal-clear turquoise waters of Umngot River in Dawki, cherry blossoms in Shillong, and double-decker living root bridge treks.'
    },
    shoulderSeason: {
      months: 'April to May & September to October',
      description: 'Lush greenery, early post-monsoon waterfalls like Nohkalikai in full splendor with clear skies.'
    },
    monsoonSeason: {
      months: 'June to August',
      description: 'Mawsynram and Cherrapunji (wettest places on Earth) receive legendary world-record rainfalls; dramatic cloudscapes and roaring waterfalls.'
    },
    overview: 'Meghalaya ("Abode of Clouds") is famous for its misty pine-clad hills, subterranean limestone caves, bio-engineered living root bridges, and glassy rivers. Winters are cool and dry, with the Umngot River turning completely transparent.',
    packingAdvice: {
      winter: 'Warm jackets, cardigans, and woollen caps for Shillong (can drop to 4°C); comfortable non-slip hiking boots for living root bridge steps.',
      summer: 'Light layers, windbreakers, walking shoes, and sun protection.',
      monsoon: 'Heavy-duty rainwear, waterproof backpack covers, high-traction boots, and umbrella.'
    },
    seasonalHighlights: {
      winter: 'India International Cherry Blossom Festival in Shillong (Nov), boating on transparent Dawki river, Mawlynnong clean village tour.',
      summer: 'Shad Suk Mynsiem thanksgiving dance festival, caving in Krem Liat Prah.',
      monsoon: 'Nohkalikai and Seven Sisters Falls roaring at full capacity, walking amidst living monsoon clouds.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 15, avgLow: 5, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 17, avgLow: 7, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 21, avgLow: 11, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 23, avgLow: 14, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'May', avgHigh: 23, avgLow: 15, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Jun', avgHigh: 23, avgLow: 17, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Jul', avgHigh: 23, avgLow: 17, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 24, avgLow: 17, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 23, avgLow: 16, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 21, avgLow: 13, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 18, avgLow: 9, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 16, avgLow: 6, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 17. MIZORAM
  MZ: {
    stateId: 'MZ',
    stateName: 'Mizoram',
    climateType: 'Moderate Subtropical Montane',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant temperatures (11°C–21°C), clear mountain vistas across undulating blue hills, and vibrant Chapchar Kut rehearsals.'
    },
    shoulderSeason: {
      months: 'March & October',
      description: 'March hosts the grand Chapchar Kut festival with the famous Cheraw bamboo dance; October brings post-monsoon freshness.'
    },
    monsoonSeason: {
      months: 'May to September',
      description: 'Heavy rainfall blankets the dense bamboo forests; Vantawng Falls cascades with thunderous power.'
    },
    overview: 'Mizoram enjoys a mild, pleasant climate throughout the year. Nestled on the Tropic of Cancer, it rarely gets excessively hot. Winter mornings bring sea-of-clouds phenomena over Aizawl and the southern ridges.',
    packingAdvice: {
      winter: 'Warm jackets and sweaters for cool mountain evenings (drops to 9°C); sturdy walking shoes for ridge walks.',
      summer: 'Light cotton shirts, sunglasses, and walking hats.',
      monsoon: 'Waterproof jackets, umbrellas, and sturdy grip shoes for slippery hillside paths.'
    },
    seasonalHighlights: {
      winter: 'Sea of clouds sunrise at Reiek Peak, exploring Solomon’s Temple in Aizawl, Palak Lake birding.',
      summer: 'Chapchar Kut harvest festival featuring synchronized Cheraw bamboo dances, Thorangtlang wildlife visits.',
      monsoon: 'Vantawng Falls (750 ft plunge) surrounded by bamboo groves in Serchhip.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 20, avgLow: 9, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 23, avgLow: 11, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 26, avgLow: 14, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 28, avgLow: 17, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'May', avgHigh: 27, avgLow: 19, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Jun', avgHigh: 26, avgLow: 20, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Jul', avgHigh: 26, avgLow: 20, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 26, avgLow: 20, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 26, avgLow: 19, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 26, avgLow: 17, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 23, avgLow: 13, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 21, avgLow: 10, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 18. NAGALAND
  NL: {
    stateId: 'NL',
    stateName: 'Nagaland',
    climateType: 'Subtropical Highland / Montane',
    idealSeason: 'October to May',
    peakSeason: {
      months: 'November to February',
      description: 'World-famous Hornbill Festival (1–10 December) in Kisama Heritage Village, Kohima War Cemetery, and Dzükou Valley trekking.'
    },
    shoulderSeason: {
      months: 'March to May',
      description: 'Spring wildflowers in Dzükou Valley, pleasant trekking weather and tribal Moatsü/Aoleng festivals.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Heavy rains across the Patkai hills; lush mountain forests and terraced paddy fields.'
    },
    overview: 'Nagaland features rugged, mist-veiled mountain ranges and rich indigenous tribal cultures. Winters are brisk and dry (4°C–19°C), with December being the most celebratory month in Northeast India due to the Hornbill Festival.',
    packingAdvice: {
      winter: 'Heavy woollens, thermals, fleece jackets, and beanies for cold Kohima nights; sturdy hiking boots for Dzükou Valley.',
      summer: 'Light sweaters or jackets for evenings, comfortable cotton wear during daytime.',
      monsoon: 'Sturdy waterproof boots, rain ponchos, and umbrellas.'
    },
    seasonalHighlights: {
      winter: 'Hornbill Festival (1–10 Dec) uniting all 17 Naga tribes with war dances and rock concerts, frozen streams of Dzükou Valley.',
      summer: 'Aoleng Festival of Konyak Nagas, blooming endemic lilies in Dzükou Valley.',
      monsoon: 'Emerald terrace cultivation in Khonoma (India’s first green village).'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 17, avgLow: 5, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 19, avgLow: 7, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 23, avgLow: 11, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 25, avgLow: 14, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'May', avgHigh: 26, avgLow: 16, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Jun', avgHigh: 26, avgLow: 18, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Jul', avgHigh: 26, avgLow: 19, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 26, avgLow: 18, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 25, avgLow: 17, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 23, avgLow: 14, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 20, avgLow: 9, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 18, avgLow: 6, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 19. ODISHA
  OD: {
    stateId: 'OD',
    stateName: 'Odisha',
    climateType: 'Tropical Coastal & Continental',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant 15°C–28°C temperatures, Konark Dance Festival in December, Puri Jagannath visits, and millions of migratory birds at Chilika Lake.'
    },
    shoulderSeason: {
      months: 'October & March',
      description: 'Pleasant sea breezes; historic temple explorations in Bhubaneswar ("City of Temples").'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Southwest monsoon and coastal cyclonic depressions; Puri Ratha Yatra in June/July draws millions in spiritual devotion.'
    },
    overview: 'Odisha has a tropical coastline stretching along the Bay of Bengal with an interior plateau. Winters are delightful, making it ideal for the Sun Temple at Konark, Jagannath Temple in Puri, and dolphin boat cruises on Chilika Lagoon.',
    packingAdvice: {
      winter: 'Light cotton shirts and trousers; light jacket or shawl for evenings along Chilika Lake and Simlipal; modest temple attire.',
      summer: 'Airy cotton wear, sunglasses, wide-brim hats, and sunscreen.',
      monsoon: 'Umbrellas, waterproof footwear, and quick-drying apparel.'
    },
    seasonalHighlights: {
      winter: 'Konark Dance Festival against the Sun Temple, birdwatching on Mangalajodi and Nalabana Island at Chilika, Dhauli Peace Pagoda.',
      summer: 'Chandan Yatra water festival in Puri, tasting authentic Odisha Rasagola and Chhena Poda.',
      monsoon: 'World-famous Puri Jagannath Ratha Yatra with colossal chariot processions, Simlipal National Park waterfalls.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 28, avgLow: 15, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 31, avgLow: 18, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 35, avgLow: 22, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 37, avgLow: 25, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 38, avgLow: 27, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 35, avgLow: 26, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Jul', avgHigh: 31, avgLow: 25, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 31, avgLow: 25, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 32, avgLow: 25, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 32, avgLow: 22, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Great' },
      { month: 'Nov', avgHigh: 30, avgLow: 18, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 28, avgLow: 15, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 20. PUNJAB
  PB: {
    stateId: 'PB',
    stateName: 'Punjab',
    climateType: 'Semi-Arid Subtropical Continental',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Chilly sunny days (5°C–21°C), Golden Temple in sparkling winter mist, yellow mustard (sarson) fields, and piping hot Makki di Roti with Sarson da Saag.'
    },
    shoulderSeason: {
      months: 'October & March',
      description: 'Warm afternoons and crisp evenings; energetic Baisakhi harvest celebrations in April.'
    },
    monsoonSeason: {
      months: 'July to September',
      description: 'Monsoon downpours bring cooling relief to parched agrarian plains.'
    },
    overview: 'Punjab has extreme seasonal variation: freezing winter nights (dipping to 3°C in January) and scorching dry summers (crossing 43°C in May-June). Autumn through early spring is the golden period to experience Amritsar and rural Punjabi hospitality.',
    packingAdvice: {
      winter: 'Warm coats, sweaters, mufflers, and thermal inners for chilly Amritsar mornings; head covers/scarves for Golden Temple entry.',
      summer: 'Light cotton clothes, caps, sunglasses, and plenty of water.',
      monsoon: 'Light rain jackets and umbrella.'
    },
    seasonalHighlights: {
      winter: 'Sri Harmandir Sahib (Golden Temple) illuminated at night, Wagah Border retreat ceremony, Lohri bonfire festival with rewri and popcorn.',
      summer: 'Baisakhi harvest festivities, Jallianwala Bagh heritage walk.',
      monsoon: 'Teej festival swings, lush agricultural fields across Doaba and Malwa.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 18, avgLow: 5, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 22, avgLow: 8, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 28, avgLow: 13, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 35, avgLow: 19, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'May', avgHigh: 40, avgLow: 25, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 41, avgLow: 28, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jul', avgHigh: 35, avgLow: 27, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 34, avgLow: 26, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 34, avgLow: 23, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Oct', avgHigh: 32, avgLow: 17, rainfall: 'Dry', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 26, avgLow: 11, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 20, avgLow: 6, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 21. RAJASTHAN
  RJ: {
    stateId: 'RJ',
    stateName: 'Rajasthan',
    climateType: 'Arid to Semi-Arid Desert',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant daytime weather (22°C–28°C), cool desert nights (7°C–12°C), Pushkar Camel Fair, Jaipur Literature Festival, and desert safaris in Jaisalmer.'
    },
    shoulderSeason: {
      months: 'October & March',
      description: 'Warm sun and comfortable evenings; colorful Gangaur and Holi celebrations in Udaipur and Jaipur.'
    },
    monsoonSeason: {
      months: 'July to September',
      description: 'Sparks of refreshing showers green the Aravalli range; Udaipur lakes fill to the brim.'
    },
    overview: 'Rajasthan ("Land of Kings") experiences extreme desert weather. Summer temperatures regularly exceed 45°C in Jodhpur, Bikaner, and Jaisalmer. The winter months (Nov–Feb) are globally renowned for royal fort explorations, palace heritage stays, and camel rides across the Thar Desert dunes.',
    packingAdvice: {
      winter: 'Warm jacket or shawl for cold desert nights; daytime calls for breathable cotton shirts, sun hats, sunglasses, and comfortable walking shoes for massive fort ramps.',
      summer: 'Light cottons, scarf to wrap face against dust winds, high SPF sunscreen, sunglasses, and oral rehydration.',
      monsoon: 'Light rainwear and walking shoes.'
    },
    seasonalHighlights: {
      winter: 'Pushkar Camel Fair, Jaisalmer Desert Festival, Jaipur Literature Festival, Amer and Mehrangarh Fort tours, Ranthambore tiger safaris.',
      summer: 'Hill station retreat at Mount Abu (only hill station of Rajasthan), royal palace indoor museums.',
      monsoon: 'Boat rides on Lake Pichola in Udaipur with monsoon palaces, Teej festival processions in Jaipur.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 23, avgLow: 8, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 26, avgLow: 11, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 32, avgLow: 17, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 38, avgLow: 23, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 42, avgLow: 28, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 40, avgLow: 29, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jul', avgHigh: 35, avgLow: 27, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 33, avgLow: 25, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 34, avgLow: 24, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Oct', avgHigh: 34, avgLow: 19, rainfall: 'Dry', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 29, avgLow: 14, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 24, avgLow: 9, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 22. SIKKIM
  SK: {
    stateId: 'SK',
    stateName: 'Sikkim',
    climateType: 'Alpine to Subtropical Montane',
    idealSeason: 'March to May & October to December',
    peakSeason: {
      months: 'March to May (Spring) & Oct to Dec (Autumn)',
      description: 'March-May offers rhododendron blooms across Yumthang Valley; Oct-Dec brings crystal clear views of Mount Kangchenjunga and snow at Tsomgo Lake.'
    },
    shoulderSeason: {
      months: 'December to February',
      description: 'Chilly winter wonderland; high passes like Nathu La receive heavy snow; monasteries celebrate Losar.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Heavy Himalayan monsoon rains trigger landslides; rivers gush and tea estates flourish in Ravangla.'
    },
    overview: 'Dominated by the sacred Mount Kangchenjunga (world’s 3rd highest peak), Sikkim rises from 280m to 8,586m. Spring (Mar–May) blankets valleys in 24 varieties of rhododendrons, while autumn (Oct–Dec) offers the clearest panoramic mountain views in India.',
    packingAdvice: {
      winter: 'Heavy down jacket, thermals, fleece layers, woollen cap, gloves, snow boots, and polarized sunglasses.',
      summer: 'Light woollen sweaters or jackets for evenings, comfortable cotton wear, sun hats, and walking shoes.',
      monsoon: 'Waterproof jackets, sturdy rain gear, dry bags, and umbrellas.'
    },
    seasonalHighlights: {
      winter: 'Frozen Tsomgo Lake, snow at Baba Mandir and Nathu La pass, Losoong/Namsoong Sikkimese New Year festival.',
      summer: 'Yumthang "Valley of Flowers" rhododendron sanctuary, Gurudongmar high altitude lake, Rumtek Monastery.',
      monsoon: 'Pang Lhabsol sacred dance honoring Kangchenjunga, Buddha Park at Ravangla.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 12, avgLow: 4, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 14, avgLow: 5, rainfall: 'Moderate', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 17, avgLow: 8, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 20, avgLow: 11, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'May', avgHigh: 21, avgLow: 13, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Jun', avgHigh: 22, avgLow: 16, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Jul', avgHigh: 22, avgLow: 17, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 22, avgLow: 17, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 21, avgLow: 15, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 19, avgLow: 11, rainfall: 'Low', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 16, avgLow: 8, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 13, avgLow: 5, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 23. TAMIL NADU
  TN: {
    stateId: 'TN',
    stateName: 'Tamil Nadu',
    climateType: 'Tropical Semi-Arid & Coastal Humid (Northeast Monsoon)',
    idealSeason: 'November to February',
    peakSeason: {
      months: 'December to February',
      description: 'Pleasant coastal winter (21°C–30°C), Chennai Music Season (Margazhi festival), harvest Pongal celebrations, and majestic temple architecture explorations.'
    },
    shoulderSeason: {
      months: 'March & September',
      description: 'Warm; excellent for escaping to Nilgiri hill stations (Ooty, Kodaikanal, Coonoor) with cool temperatures.'
    },
    monsoonSeason: {
      months: 'October to December (Northeast Monsoon)',
      description: 'Unlike the rest of India, Tamil Nadu receives the majority of its rainfall from the retreating Northeast monsoon winds.'
    },
    overview: 'Tamil Nadu is home to colossal Dravidian temples with soaring polychrome gopurams. While coastal plains can be hot and humid from April to June, the winter months are breezy and comfortable. The Nilgiri hills (Ooty at 2,240m) provide a cool haven throughout summer.',
    packingAdvice: {
      winter: 'Breathable cotton casuals; light cardigan for Ooty or Kodaikanal; traditional attire (veshti/saree) for temples like Meenakshi Amman or Brihadeeswarar.',
      summer: 'Light cotton fabrics, sun hats, sunglasses, and frequent hydration.',
      monsoon: 'Sturdy umbrellas and waterproof footwear during Oct-Dec showers.'
    },
    seasonalHighlights: {
      winter: 'Margazhi Music and Dance Season in Chennai, Pongal harvest celebrations with Jallikattu, Mamallapuram Dance Festival by the sea.',
      summer: 'Ooty Flower Show in the Botanical Gardens, Nilgiri Mountain Toy Train ride, Kodai Lake boating.',
      monsoon: 'Courtallam "Spa of South India" medicinal waterfalls, temple car festivals.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 29, avgLow: 21, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 31, avgLow: 22, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 33, avgLow: 24, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 35, avgLow: 26, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'May', avgHigh: 37, avgLow: 28, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 37, avgLow: 28, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jul', avgHigh: 35, avgLow: 26, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 34, avgLow: 26, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 34, avgLow: 25, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 32, avgLow: 24, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Nov', avgHigh: 30, avgLow: 23, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 29, avgLow: 22, rainfall: 'Moderate', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 24. TELANGANA
  TG: {
    stateId: 'TG',
    stateName: 'Telangana',
    climateType: 'Semi-Arid Tropical Deccan',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant days (16°C–29°C), breezy evenings, Bathukamma floral celebrations, Charminar heritage walks, and Ramappa UNESCO temple visits.'
    },
    shoulderSeason: {
      months: 'September to October',
      description: 'Fresh post-monsoon greenery; Bonalu and Bathukamma cultural festivities across Hyderabad and Warangal.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Southwest monsoon rains replenish the Godavari and Krishna reservoirs; Kuntala Falls surges.'
    },
    overview: 'Located on the central Deccan Plateau, Telangana has hot, dry summers (temperatures reach 42°C in May). Winters (Nov–Feb) are dry, sunny, and delightful for savoring authentic Hyderabadi Dum Biryani, exploring Golconda Fort, and visiting Thousand Pillar Temple.',
    packingAdvice: {
      winter: 'Light jacket or shawl for evenings; comfortable walking shoes for Golconda Fort ramparts; modest attire for Mecca Masjid and temples.',
      summer: 'Light cotton garments, caps, sunglasses, and frequent electrolyte hydration.',
      monsoon: 'Light rainwear, umbrella, and water-resistant footwear.'
    },
    seasonalHighlights: {
      winter: 'Numaish All India Industrial Exhibition in Hyderabad, Hyderabad Literary Festival, Golconda sound and light show.',
      summer: 'Haleem season during Ramzan, indoor Salar Jung Museum treasures.',
      monsoon: 'Bathukamma floral folk dance festival, Kuntala and Bogatha waterfalls in Adilabad.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 29, avgLow: 16, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 32, avgLow: 18, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 36, avgLow: 22, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 39, avgLow: 25, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 41, avgLow: 27, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 35, avgLow: 24, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Jul', avgHigh: 31, avgLow: 23, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 30, avgLow: 22, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 31, avgLow: 22, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Oct', avgHigh: 31, avgLow: 20, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 29, avgLow: 17, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 28, avgLow: 15, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 25. TRIPURA
  TR: {
    stateId: 'TR',
    stateName: 'Tripura',
    climateType: 'Warm Subtropical Monsoon',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant, sunny 12°C–26°C weather, Ujjayanta Palace illuminated visits, Neermahal water palace boating, and Unakoti rock carvings.'
    },
    shoulderSeason: {
      months: 'October & March',
      description: 'Autumn Durga Puja festivities in Agartala; pleasant post-monsoon green countryside.'
    },
    monsoonSeason: {
      months: 'May to September',
      description: 'Substantial monsoon rainfall nourishes lush rubber and tea estates; Rudrasagar lake fills around Neermahal.'
    },
    overview: 'Surrounded on three sides by Bangladesh, Tripura boasts magnificent royal palaces and ancient bas-relief carvings. Winters are balmy and sunny, offering the premier setting to explore the water palace of Neermahal and the rock-cut Shiva faces of Unakoti.',
    packingAdvice: {
      winter: 'Light woollens for evening boat rides and Agartala strolls; comfortable walking shoes.',
      summer: 'Light cotton shirts and trousers, caps, sunglasses.',
      monsoon: 'Umbrella, light rain poncho, and water-resistant footwear.'
    },
    seasonalHighlights: {
      winter: 'Neermahal Boat Festival on Rudrasagar Lake, Orange and Tourism Festival in Jampui Hills, Unakoti rock shrine pilgrimage.',
      summer: 'Kharchi Puja 14-deity worship festival in Old Agartala, tea estate visits.',
      monsoon: 'Ker Puja tribal protective rituals, roaring Dumbur Lake waterfalls.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 25, avgLow: 11, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 28, avgLow: 14, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 32, avgLow: 19, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 33, avgLow: 23, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'May', avgHigh: 33, avgLow: 24, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Jun', avgHigh: 32, avgLow: 25, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Jul', avgHigh: 31, avgLow: 25, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 32, avgLow: 25, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 32, avgLow: 24, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 31, avgLow: 22, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 29, avgLow: 17, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 26, avgLow: 12, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 26. UTTAR PRADESH
  UP: {
    stateId: 'UP',
    stateName: 'Uttar Pradesh',
    climateType: 'Humid Subtropical Continental',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant winter days (9°C–24°C), mist on the sacred Ganga in Varanasi, comfortable Taj Mahal visits in Agra, and Lucknow heritage dining.'
    },
    shoulderSeason: {
      months: 'October & March',
      description: 'Comfortable temperatures; Holi in Mathura/Vrindavan in March and Dev Deepavali in Varanasi in November.'
    },
    monsoonSeason: {
      months: 'July to September',
      description: 'Monsoon rains replenish the holy Ganga and Yamuna; high humidity.'
    },
    overview: 'Home to the Taj Mahal and the sacred spiritual heart of Kashi (Varanasi), Uttar Pradesh sees scorching summers (often 43°C+ in May-June) and cold foggy winter mornings (8°C). October to March is the undisputed peak travel season for monuments and spiritual rituals.',
    packingAdvice: {
      winter: 'Warm coats, sweaters, and mufflers for misty Varanasi sunrise boat rides and foggy Agra mornings; comfortable walking shoes.',
      summer: 'Light cotton fabrics, sun hat, UV sunglasses, and plenty of water.',
      monsoon: 'Compact umbrellas and waterproof sandals for wet river ghats.'
    },
    seasonalHighlights: {
      winter: 'Dev Deepavali with million earthen lamps on Varanasi ghats, Taj Mahotsav in Agra, Magh Mela in Prayagraj.',
      summer: 'Lathmar Holi in Barsana and Mathura, evening breeze on Lucknow Gomti riverfront.',
      monsoon: 'Teej festival swings, spiritual Ganga Aarti at Dashashwamedh Ghat.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 21, avgLow: 8, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 25, avgLow: 11, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 32, avgLow: 16, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 38, avgLow: 22, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 41, avgLow: 26, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 39, avgLow: 28, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jul', avgHigh: 34, avgLow: 26, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 33, avgLow: 25, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 33, avgLow: 24, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 32, avgLow: 19, rainfall: 'Dry', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 28, avgLow: 13, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 23, avgLow: 9, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 27. UTTARAKHAND
  UK: {
    stateId: 'UK',
    stateName: 'Uttarakhand',
    climateType: 'Alpine to Subtropical Himalayan',
    idealSeason: 'March to June & September to November',
    peakSeason: {
      months: 'April to June (Char Dham) & Oct to Feb (Snow)',
      description: 'Spring and summer open the holy Char Dham Yatra (Kedarnath, Badrinath, Gangotri, Yamunotri); winter brings snowfall to Auli and Mussoorie.'
    },
    shoulderSeason: {
      months: 'September to November',
      description: 'Crisp mountain air, clear Himalayan panoramas, white water rafting in Rishikesh, and Jim Corbett safaris.'
    },
    monsoonSeason: {
      months: 'July to August',
      description: 'Heavy mountain showers; Valley of Flowers National Park blooms with over 500 endemic alpine flower species.'
    },
    overview: 'Devbhoomi ("Land of the Gods") rises from the holy Ganga plains at Haridwar-Rishikesh into towering glaciers and Himalayan summits. Winters bring heavy snow to Auli (India’s premier ski resort), while summer offers pleasant weather for sacred yatras and yoga retreats.',
    packingAdvice: {
      winter: 'Heavy down jacket, thermal inners, woollen caps, gloves, and snow boots for Auli, Mussoorie, and Nainital.',
      summer: 'Light woollens for evenings in hill stations; comfortable trekking shoes and sun protection.',
      monsoon: 'Sturdy waterproof boots, rain ponchos, and umbrellas for Valley of Flowers.'
    },
    seasonalHighlights: {
      winter: 'Skiing in Auli, winter snow in Nainital and Mussoorie, International Yoga Festival in Rishikesh (Mar).',
      summer: 'Char Dham Yatra to Kedarnath and Badrinath, Jim Corbett tiger safaris, Ganges river rafting.',
      monsoon: 'UNESCO Valley of Flowers vibrant alpine bloom, Hemkund Sahib pilgrimage.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 12, avgLow: 2, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 14, avgLow: 4, rainfall: 'Moderate', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 19, avgLow: 8, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 24, avgLow: 13, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'May', avgHigh: 28, avgLow: 16, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Jun', avgHigh: 28, avgLow: 18, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Jul', avgHigh: 24, avgLow: 18, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 23, avgLow: 17, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 23, avgLow: 15, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Oct', avgHigh: 21, avgLow: 10, rainfall: 'Low', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 17, avgLow: 6, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 14, avgLow: 3, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 28. WEST BENGAL
  WB: {
    stateId: 'WB',
    stateName: 'West Bengal',
    climateType: 'Tropical Savanna to Alpine Himalayan',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'October to February',
      description: 'Pleasant winter days (13°C–26°C), Kolkata Durga Puja carnival, Darjeeling Himalayan Railway toy train rides, and Sundarbans Royal Bengal tiger boat safaris.'
    },
    shoulderSeason: {
      months: 'March & September',
      description: 'Spring tea plucking in Darjeeling and Kalimpong; Rabindranath Tagore’s Poush Mela in Shantiniketan.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Heavy monsoon downpours replenish the Ganges delta and Sundarbans mangroves.'
    },
    overview: 'West Bengal is the only Indian state spanning from snowcapped Himalayas in Darjeeling to the coastal mangrove tides of the Sundarbans. Winters are dry and culturally radiant, crowned by Kolkata’s UNESCO-listed Durga Puja and pleasant Darjeeling tea garden vistas.',
    packingAdvice: {
      winter: 'Warm woollens and down jacket for Darjeeling (can drop to 2°C in Jan); light cottons with a cardigan for Kolkata and Sundarbans.',
      summer: 'Light breathable cottons, umbrellas, sunglasses, and caps.',
      monsoon: 'Raincoats, waterproof daypacks, and sturdy walking shoes.'
    },
    seasonalHighlights: {
      winter: 'UNESCO Durga Puja celebrations, sunrise over Mount Kangchenjunga from Tiger Hill in Darjeeling, Sundarbans mangrove boat safari.',
      summer: 'Darjeeling first flush tea tastings, Kalimpong orchid nurseries.',
      monsoon: 'Jhulan Yatra and Monsoon Rath Yatra in Mayapur, lush green paddy fields of rural Bengal.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 25, avgLow: 13, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 28, avgLow: 16, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 33, avgLow: 21, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 36, avgLow: 25, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 35, avgLow: 26, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 33, avgLow: 26, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Jul', avgHigh: 32, avgLow: 26, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 32, avgLow: 26, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 32, avgLow: 25, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 31, avgLow: 23, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 29, avgLow: 18, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 26, avgLow: 14, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // -------------------------------------------------------------------------
  // UNION TERRITORIES
  // -------------------------------------------------------------------------

  // 29. ANDAMAN & NICOBAR ISLANDS
  AN: {
    stateId: 'AN',
    stateName: 'Andaman and Nicobar Islands',
    climateType: 'Equatorial Tropical Oceanic',
    idealSeason: 'October to May',
    peakSeason: {
      months: 'November to April',
      description: 'Sun-drenched days (23°C–31°C), calm turquoise waters, crystal visibility for scuba diving at Havelock, and Radhanagar beach sunsets.'
    },
    shoulderSeason: {
      months: 'May & October',
      description: 'Pleasant tropical breeze, water sports, and historical tours of Cellular Jail in Port Blair.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Southwest and Northeast monsoons bring intense oceanic storms and high sea swells; ferry crossings may face delays.'
    },
    overview: 'An archipelago of over 500 emerald islands in the Bay of Bengal, the Andamans enjoy a tropical maritime climate. From November to April, the Andaman Sea is calm as glass, ideal for snorkeling at Elephant Beach, scuba diving at Neil Island, and walking on pristine white sands.',
    packingAdvice: {
      winter: 'Breezy beachwear, cotton t-shirts, shorts, swimsuits, rash guards for diving, reef-safe sunscreen, and sunglasses.',
      summer: 'Ultra-light linen clothes, sun hats, and water bottles.',
      monsoon: 'Waterproof dry bags for electronics, rain poncho, and water shoes.'
    },
    seasonalHighlights: {
      winter: 'Scuba diving with manta rays and turtles, bioluminescent night kayaking in Havelock, light & sound show at Cellular Jail.',
      summer: 'Barren Island active volcano day boat trips, Ross Island heritage ruins.',
      monsoon: 'Monsoon Music Festival in Port Blair, roaring mangrove creek boat rides in Baratang.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 29, avgLow: 23, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 30, avgLow: 22, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 31, avgLow: 23, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 32, avgLow: 25, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'May', avgHigh: 31, avgLow: 25, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Jun', avgHigh: 30, avgLow: 24, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Jul', avgHigh: 29, avgLow: 24, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 29, avgLow: 24, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 29, avgLow: 23, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Oct', avgHigh: 30, avgLow: 23, rainfall: 'Heavy', season: 'Post-Monsoon', travelRating: 'Great' },
      { month: 'Nov', avgHigh: 30, avgLow: 23, rainfall: 'Moderate', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 29, avgLow: 23, rainfall: 'Moderate', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 30. CHANDIGARH
  CH: {
    stateId: 'CH',
    stateName: 'Chandigarh',
    climateType: 'Subtropical Semi-Humid Continental',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant winter sunshine (8°C–23°C), strolls through the Rock Garden, boating on Sukhna Lake, and Zakir Hussain Rose Garden festival.'
    },
    shoulderSeason: {
      months: 'March & October',
      description: 'Mild spring breezes; blooming bougainvilleas along Le Corbusier’s modernist boulevards.'
    },
    monsoonSeason: {
      months: 'July to September',
      description: 'Monsoon showers turn the Shivalik foothills and city green belts lush and vibrant.'
    },
    overview: 'Designed by renowned architect Le Corbusier, the City Beautiful enjoys pleasant sunny winters. Mid-November to February is the most delightful period to explore Nek Chand’s Rock Garden, the Capitol Complex, and lakeside promenades.',
    packingAdvice: {
      winter: 'Warm jacket or sweaters for cool mornings; comfortable walking shoes for wide tree-lined sectors.',
      summer: 'Light cotton shirts, sunglasses, and caps.',
      monsoon: 'Light rain jacket or umbrella.'
    },
    seasonalHighlights: {
      winter: 'Annual Festival of Gardens (Rose Festival) in February, boating on Sukhna Lake at sunset, Capitol Complex architecture tours.',
      summer: 'Pinjore Gardens mango festival nearby, indoor Le Corbusier Centre.',
      monsoon: 'Teej festival swings at Rock Garden with folk music and dance.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 20, avgLow: 7, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 23, avgLow: 9, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 28, avgLow: 14, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 35, avgLow: 19, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'May', avgHigh: 39, avgLow: 24, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 38, avgLow: 26, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jul', avgHigh: 33, avgLow: 25, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 32, avgLow: 24, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 32, avgLow: 22, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Oct', avgHigh: 31, avgLow: 17, rainfall: 'Dry', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 27, avgLow: 12, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 21, avgLow: 8, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 31. DADRA & NAGAR HAVELI AND DAMAN & DIU
  DNHDD: {
    stateId: 'DNHDD',
    stateName: 'Dadra and Nagar Haveli and Daman and Diu',
    climateType: 'Tropical Coastal Maritime',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Balmy sea breezes (16°C–29°C), Portuguese fortress explorations at Diu Fort, tranquil Devka beach in Daman, and lion safaris in Silvassa.'
    },
    shoulderSeason: {
      months: 'March & October',
      description: 'Pleasant beachside walks, water sports, and Portuguese church heritage visits.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'High monsoon downpours enhance Dudhni lake and tribal forestry in Silvassa.'
    },
    overview: 'This coastal Union Territory combines colonial Portuguese coastal enclaves with lush tribal forests in Dadra and Nagar Haveli. The winter months offer idyllic conditions for relaxing on Naida Caves beaches and touring the ancient sea bastions of Diu.',
    packingAdvice: {
      winter: 'Light casual cottons, beachwear, light pullover for cool evenings along the sea walls.',
      summer: 'Breezy linens, sun hats, and UV protection.',
      monsoon: 'Light rainwear and umbrella.'
    },
    seasonalHighlights: {
      winter: 'Festa De Diu (Asia’s longest beach festival), exploring St. Paul’s Church and Naida Caves, boating in Dudhni lake.',
      summer: 'Tranquil sunset walks on Jallandhar Beach, fresh seafood dining.',
      monsoon: 'Verdant tribal landscape of Silvassa and Vanganga Lake Garden.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 28, avgLow: 15, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 30, avgLow: 17, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 32, avgLow: 20, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 34, avgLow: 23, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'May', avgHigh: 35, avgLow: 26, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 32, avgLow: 26, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Jul', avgHigh: 30, avgLow: 25, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 29, avgLow: 24, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 31, avgLow: 24, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 33, avgLow: 22, rainfall: 'Low', season: 'Post-Monsoon', travelRating: 'Great' },
      { month: 'Nov', avgHigh: 32, avgLow: 19, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 29, avgLow: 16, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 32. DELHI
  DL: {
    stateId: 'DL',
    stateName: 'Delhi',
    climateType: 'Semi-Arid Continental Subtropical',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Crisp sunny winter days (8°C–22°C), bustling street food in Chandni Chowk, monument tours at Qutub Minar, Red Fort, and Humayun’s Tomb.'
    },
    shoulderSeason: {
      months: 'October & March',
      description: 'Pleasant autumn breeze in October and spring flowers in Mughal/Amrit Udyan in February/March.'
    },
    monsoonSeason: {
      months: 'July to September',
      description: 'Monsoon downpours bring relief from intense summer heat; green garden monuments.'
    },
    overview: 'The capital city experiences scorching summers (crossing 43°C in May-June) and chilly winter mornings with seasonal fog (dropping to 6°C in January). October to March is the ideal time to stroll through Delhi’s seven historic cities, landscaped gardens, and open-air bazaars.',
    packingAdvice: {
      winter: 'Warm coats, fleece jackets, mufflers, and gloves for chilly nights; comfortable walking shoes for heritage monuments.',
      summer: 'Light cotton shirts, sunglasses, sun hats, and frequent water bottles.',
      monsoon: 'Compact umbrellas and waterproof footwear.'
    },
    seasonalHighlights: {
      winter: 'Republic Day Parade on Kartavya Path (Jan), Delhi International Arts Festival, Amrit Udyan spring flower opening, street food tours.',
      summer: 'Indoor explorations of National Museum, evening strolls at India Gate.',
      monsoon: 'Qutub Festival musical performances, lush green Lodhi Gardens walks.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 20, avgLow: 8, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 24, avgLow: 11, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 30, avgLow: 16, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 37, avgLow: 22, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'May', avgHigh: 41, avgLow: 27, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 40, avgLow: 28, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jul', avgHigh: 35, avgLow: 27, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 34, avgLow: 26, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 34, avgLow: 25, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Oct', avgHigh: 33, avgLow: 19, rainfall: 'Dry', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 28, avgLow: 13, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 22, avgLow: 8, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 33. JAMMU & KASHMIR
  JK: {
    stateId: 'JK',
    stateName: 'Jammu and Kashmir',
    climateType: 'Alpine to Subtropical Himalayan',
    idealSeason: 'April to October & December to February (Snow)',
    peakSeason: {
      months: 'April to October (Gardens/Lakes) & Dec to Feb (Gulmarg Skiing)',
      description: 'Spring brings blooming tulips in Srinagar; summer offers shikara rides on Dal Lake; winter transforms Gulmarg into Asia’s premier powder skiing hub.'
    },
    shoulderSeason: {
      months: 'October to November',
      description: 'Golden chinar leaves in Mughal gardens, crisp autumn air, saffron harvesting in Pampore.'
    },
    monsoonSeason: {
      months: 'July to August (Jammu region)',
      description: 'Kashmir Valley receives mild rain; holy Amarnath Yatra pilgrimage runs through the mountains.'
    },
    overview: 'Revered as "Paradise on Earth", Kashmir Valley boasts snowcapped Pir Panjal peaks, mirror-like Dal and Nigeen lakes, terraced Mughal gardens, and cedar houseboats. Gulmarg receives over 14 meters of powder snow each winter.',
    packingAdvice: {
      winter: 'Heavy down feather jackets, thermal inners, woollen caps, gloves, snow boots, and hand warmers (temperatures dip below -4°C).',
      summer: 'Light woollen sweaters or jackets for evenings, comfortable cotton daytime clothes, sunglasses, and walking shoes.',
      monsoon: 'Light rain jacket and umbrella.'
    },
    seasonalHighlights: {
      winter: 'Skiing on Mount Apharwat in Gulmarg, frozen Dal Lake boat rides, traditional Kangri heaters and hot Kahwa tea.',
      summer: 'Asia’s largest Indira Gandhi Tulip Garden in Srinagar (April), Shikara rides, Pahalgam Betaab Valley walks.',
      monsoon: 'Amarnath Cave holy pilgrimage, saffron harvest in Pampore (Oct-Nov).'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 7, avgLow: -2, rainfall: 'Moderate', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 10, avgLow: 0, rainfall: 'Moderate', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 15, avgLow: 4, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 20, avgLow: 8, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'May', avgHigh: 24, avgLow: 11, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Jun', avgHigh: 29, avgLow: 15, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Jul', avgHigh: 30, avgLow: 18, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Aug', avgHigh: 29, avgLow: 17, rainfall: 'Moderate', season: 'Monsoon', travelRating: 'Great' },
      { month: 'Sep', avgHigh: 27, avgLow: 12, rainfall: 'Low', season: 'Monsoon', travelRating: 'Best' },
      { month: 'Oct', avgHigh: 22, avgLow: 6, rainfall: 'Low', season: 'Post-Monsoon', travelRating: 'Best' },
      { month: 'Nov', avgHigh: 16, avgLow: 1, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 9, avgLow: -1, rainfall: 'Low', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 34. LADAKH
  LA: {
    stateId: 'LA',
    stateName: 'Ladakh',
    climateType: 'Cold High-Altitude Desert Tundra',
    idealSeason: 'May to September',
    peakSeason: {
      months: 'June to August',
      description: 'Pleasant daytime weather (15°C–25°C), high mountain passes (Khardung La, Chang La) open, turquoise Pangong Tso, and Hemis Monastery festival.'
    },
    shoulderSeason: {
      months: 'May & September',
      description: 'May opens the mountain highways; September offers golden poplar trees and uncrowded monasteries.'
    },
    monsoonSeason: {
      months: 'Winter (December to February) is Extreme Off-Season',
      description: 'Ladakh sits in the rain shadow of the Himalayas and receives almost zero monsoon rain; winter brings extreme -20°C frost and the frozen river Chadar Trek.'
    },
    overview: 'The "Land of High Passes" sits above 3,000 meters in a high-altitude rain shadow desert. Summers are sunny and cool, ideal for road trips to Nubra Valley, double-humped camel rides on Hunder sand dunes, and Hemis Festival mask dances.',
    packingAdvice: {
      winter: 'Specialized sub-zero thermal suits, balaclavas, insulated snow boots, and wind-tunnel jackets for Chadar trek (-25°C).',
      summer: 'Layered clothing (fleece jacket + light shirts), high-SPF 50+ sunscreen (intense high-altitude UV), UV-polarized sunglasses, lip balm, and acclimatization medication (Diamox).',
      monsoon: 'Windcheaters and dust masks for dry high-altitude passes.'
    },
    seasonalHighlights: {
      winter: 'Chadar Trek on the frozen Zanskar River, spotting elusive Snow Leopards in Hemis National Park, Spituk Gustor festival.',
      summer: 'Pangong Tso & Tso Moriri changing blues, Bactrian camel safaris in Nubra Valley, Hemis Festival mask dances.',
      monsoon: 'Ladakh Festival in Leh (September), stargazing at Hanle Dark Sky Reserve.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: -2, avgLow: -14, rainfall: 'Dry', season: 'Winter', travelRating: 'Chilly' },
      { month: 'Feb', avgHigh: 1, avgLow: -12, rainfall: 'Dry', season: 'Winter', travelRating: 'Chilly' },
      { month: 'Mar', avgHigh: 6, avgLow: -5, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Apr', avgHigh: 12, avgLow: 0, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'May', avgHigh: 16, avgLow: 4, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Jun', avgHigh: 21, avgLow: 8, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Jul', avgHigh: 25, avgLow: 12, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Aug', avgHigh: 24, avgLow: 12, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Sep', avgHigh: 20, avgLow: 7, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Oct', avgHigh: 14, avgLow: 0, rainfall: 'Dry', season: 'Post-Monsoon', travelRating: 'Great' },
      { month: 'Nov', avgHigh: 7, avgLow: -6, rainfall: 'Dry', season: 'Winter', travelRating: 'Good' },
      { month: 'Dec', avgHigh: 1, avgLow: -11, rainfall: 'Dry', season: 'Winter', travelRating: 'Chilly' }
    ]
  },

  // 35. LAKSHADWEEP
  LD: {
    stateId: 'LD',
    stateName: 'Lakshadweep',
    climateType: 'Tropical Oceanic Coral Atoll',
    idealSeason: 'October to mid-May',
    peakSeason: {
      months: 'November to March',
      description: 'Pleasant 24°C–31°C tropical days, calm lagoons, world-class coral reef snorkeling at Bangaram and Agatti, and scuba diving.'
    },
    shoulderSeason: {
      months: 'April to May',
      description: 'Warm and sunny with excellent underwater visibility before the monsoon.'
    },
    monsoonSeason: {
      months: 'June to September',
      description: 'Heavy oceanic monsoon rains; inter-island boat and passenger ship connectivity may be suspended.'
    },
    overview: 'A constellation of 36 coral atolls in the Arabian Sea, Lakshadweep is celebrated for pristine turquoise lagoons, coconut groves, and vibrant living coral gardens. The dry season (Oct–May) provides world-class water clarity for scuba diving and windsurfing.',
    packingAdvice: {
      winter: 'Light airy beachwear, swimwear, rash guards, water shoes for coral walking, reef-safe sunscreen, and sunglasses.',
      summer: 'Light cotton shirts, wide-brim sun hats, and hydration packs.',
      monsoon: 'Waterproof bags and rain gear.'
    },
    seasonalHighlights: {
      winter: 'Scuba diving with sea turtles and stingrays at Bangaram atoll, glass-bottom boat rides in Kavaratti, deep sea fishing.',
      summer: 'Kayaking in shallow crystal lagoons, sunset cruises in Kadmat.',
      monsoon: 'Lush greenery across coconut plantations, quiet island life.'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 30, avgLow: 24, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 31, avgLow: 24, rainfall: 'Dry', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 32, avgLow: 25, rainfall: 'Dry', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'Apr', avgHigh: 33, avgLow: 27, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Best' },
      { month: 'May', avgHigh: 33, avgLow: 27, rainfall: 'Heavy', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Jun', avgHigh: 30, avgLow: 25, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Jul', avgHigh: 29, avgLow: 25, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Aug', avgHigh: 29, avgLow: 25, rainfall: 'Very Heavy', season: 'Monsoon', travelRating: 'Heavy Monsoon' },
      { month: 'Sep', avgHigh: 30, avgLow: 25, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 31, avgLow: 25, rainfall: 'Moderate', season: 'Post-Monsoon', travelRating: 'Great' },
      { month: 'Nov', avgHigh: 31, avgLow: 25, rainfall: 'Moderate', season: 'Winter', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 30, avgLow: 24, rainfall: 'Low', season: 'Winter', travelRating: 'Best' }
    ]
  },

  // 36. PUDUCHERRY
  PY: {
    stateId: 'PY',
    stateName: 'Puducherry',
    climateType: 'Tropical Maritime Coastal (Northeast Monsoon)',
    idealSeason: 'October to March',
    peakSeason: {
      months: 'November to February',
      description: 'Pleasant coastal breeze (21°C–30°C), French Quarter heritage bicycle tours, Sri Aurobindo Ashram, and Auroville Matrimandir meditation.'
    },
    shoulderSeason: {
      months: 'March & October',
      description: 'Comfortable beach weather before the summer heat; tranquil beach cafes.'
    },
    monsoonSeason: {
      months: 'October to December (Northeast Monsoon)',
      description: 'Coastal rains bring refreshing showers; seaside promenade looks dramatic against crashing waves.'
    },
    overview: 'Known as the "French Riviera of the East", Puducherry features mustard-yellow colonial villas, bougainvillea-draped lanes, and spiritual sanctuaries. Winters are breezy and temperate, perfect for beachside dining, cycling in the French Quarter, and visiting the golden Matrimandir sphere in Auroville.',
    packingAdvice: {
      winter: 'Breezy casual cottons, sundresses, linen shirts, walking shoes or sandals for cobblestone promenades.',
      summer: 'Light cotton wear, sun hats, sunglasses, and beach slippers.',
      monsoon: 'Light rain jacket, umbrella, and water-resistant footwear.'
    },
    seasonalHighlights: {
      winter: 'International Yoga Festival in January, cycling tours in White Town, meditation inside Auroville Matrimandir, Paradise Beach ferry.',
      summer: 'Sri Aurobindo’s birthday celebration in August, French cafe bakery crawls.',
      monsoon: 'Dramatic waves crashing against the Goubert Avenue Promenade, Bastille Day celebrations (July 14).'
    },
    monthlyTemps: [
      { month: 'Jan', avgHigh: 29, avgLow: 21, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Feb', avgHigh: 30, avgLow: 22, rainfall: 'Low', season: 'Winter', travelRating: 'Best' },
      { month: 'Mar', avgHigh: 32, avgLow: 24, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Great' },
      { month: 'Apr', avgHigh: 34, avgLow: 26, rainfall: 'Low', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'May', avgHigh: 37, avgLow: 27, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jun', avgHigh: 37, avgLow: 27, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Hot / Humid' },
      { month: 'Jul', avgHigh: 35, avgLow: 26, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Aug', avgHigh: 34, avgLow: 25, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Sep', avgHigh: 34, avgLow: 25, rainfall: 'Moderate', season: 'Summer / Pre-Monsoon', travelRating: 'Good' },
      { month: 'Oct', avgHigh: 32, avgLow: 24, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Good' },
      { month: 'Nov', avgHigh: 30, avgLow: 23, rainfall: 'Heavy', season: 'Monsoon', travelRating: 'Best' },
      { month: 'Dec', avgHigh: 29, avgLow: 22, rainfall: 'Moderate', season: 'Winter', travelRating: 'Best' }
    ]
  }
};

/**
 * Helper to fetch climate profile for any state by ID, with case-insensitivity and alias support
 */
export function getStateClimateProfile(stateId: string): StateClimateProfile {
  const normalized = (stateId || '').trim().toUpperCase();
  // Alias checks (CT -> CG)
  const mappedId = normalized === 'CT' ? 'CG' : normalized;
  if (STATE_CLIMATE_DATABASE[mappedId]) {
    return STATE_CLIMATE_DATABASE[mappedId];
  }
  // Default fallback to Karnataka
  return STATE_CLIMATE_DATABASE.KA;
}
