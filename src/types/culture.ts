export type IndianRegion = 
  | 'Northern'
  | 'Southern'
  | 'Western'
  | 'Eastern'
  | 'Central'
  | 'North-Eastern'
  | 'Union Territory';

export interface FoodItem {
  name: string;
  description: string;
  culturalImportance: string;
  isVegetarian?: boolean;
  image?: string;
}

export interface DressingInfo {
  menClothing: {
    name: string;
    description: string;
  };
  womenClothing: {
    name: string;
    description: string;
    sareeStyles?: string;
  };
  regionalTextiles: {
    name: string;
    description: string;
  }[];
  traditionalOrnaments: string[];
  culturalSignificance: string;
}

export interface FestivalItem {
  name: string;
  timeOfYear: string;
  description: string;
  culturalImportance: string;
  image?: string;
}

export interface DanceMusicInfo {
  classicalDances: string[];
  folkDances: string[];
  instruments: string[];
  musicalTraditions: string;
  highlightDance: {
    name: string;
    description: string;
    category: 'Classical' | 'Folk';
  };
}

export interface HeritagePlace {
  name: string;
  location: string;
  type: 'Temple' | 'Fort' | 'Palace' | 'Monument' | 'Heritage Site' | 'Natural Wonder';
  isUnesco: boolean;
  historicalDescription: string;
  culturalImportance: string;
  architecturalStyle: string;
  image?: string;
  images?: string[];
}

export interface ArtCraftItem {
  name: string;
  type: 'Painting' | 'Handloom' | 'Pottery' | 'Woodwork' | 'Metalcraft' | 'Folk Craft' | 'Craft';
  description: string;
  culturalImportance: string;
  image?: string;
}

export interface StateData {
  id: string; // e.g. 'KA', 'TN', 'RJ', 'KL', 'MH', 'DL', etc.
  name: string;
  tagline: string;
  capital: string;
  region: IndianRegion;
  isUnionTerritory: boolean;
  mapColor: string;
  coordinates: {
    x: number; // For SVG label / pin placement
    y: number;
  };

  about: {
    introduction: string;
    historicalBackground: string;
    culturalIdentity: string;
    officialLanguage: string;
    secondaryLanguages?: string;
    importantTraditions: string[];
  };

  culture: {
    customs: string[];
    practices: string[];
    folkTraditions: string[];
    localLifestyle: string;
    traditionalCelebrations: string;
  };

  food: FoodItem[];
  dressing: DressingInfo;
  festivals: FestivalItem[];
  danceMusic: DanceMusicInfo;
  places: HeritagePlace[];
  artHandicrafts: ArtCraftItem[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  culturalTopic: 'Monuments' | 'Dance & Music' | 'Festivals' | 'Traditions' | 'Food & Textiles';
  relatedStateId?: string;
}

export interface HistoricalEra {
  id: string;
  era: string;
  timePeriod: string;
  title: string;
  summary: string;
  keyDynasties: string[];
  culturalMilestones: string[];
  monumentExamples: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Monuments' | 'Festivals' | 'Dance & Music' | 'Cuisine' | 'Textiles & Art' | 'Spiritual';
  stateName: string;
  stateId: string;
  description: string;
  image: string;
}
