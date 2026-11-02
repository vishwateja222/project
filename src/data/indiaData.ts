import { StateData, IndianRegion } from '../types/culture';
import { SOUTHERN_STATES } from './regions/south';
import { NORTHERN_STATES } from './regions/north';
import { WEST_CENTRAL_STATES } from './regions/west_central';
import { EAST_NORTHEAST_STATES } from './regions/east_northeast';
import { UNION_TERRITORIES } from './regions/union_territories';
import { getStateVisuals, resolvePlaceImage, resolveDishImage, resolveFestivalImage, resolveDanceImage, resolveArtImage, resolveDressingImage } from './stateVisuals';

export const ALL_STATES_AND_UTS: StateData[] = [
  ...SOUTHERN_STATES,
  ...NORTHERN_STATES,
  ...WEST_CENTRAL_STATES,
  ...EAST_NORTHEAST_STATES,
  ...UNION_TERRITORIES,
];

export const STATES_ONLY = ALL_STATES_AND_UTS.filter(s => !s.isUnionTerritory);
export const UTS_ONLY = ALL_STATES_AND_UTS.filter(s => s.isUnionTerritory);

export function getStateById(id: string): StateData | undefined {
  const normalized = id.trim().toUpperCase();
  return ALL_STATES_AND_UTS.find(s => s.id.toUpperCase() === normalized);
}

export function getStateByName(name: string): StateData | undefined {
  const normalized = name.trim().toLowerCase();
  return ALL_STATES_AND_UTS.find(s => s.name.toLowerCase() === normalized);
}

export function getStatesByRegion(region: IndianRegion): StateData[] {
  return ALL_STATES_AND_UTS.filter(s => s.region === region);
}

import { getPlaceMultiGallery } from './placeGalleries';

export const STATE_ALIASES: Record<string, string[]> = {
  OD: ['odisha', 'orissa', 'odise', 'odisa', 'odishi', 'kalinga', 'puri', 'bhubaneswar', 'konark'],
  TN: ['tamil nadu', 'tamilnadu', 'tamil', 'chennai', 'madras'],
  KA: ['karnataka', 'karnatak', 'mysore', 'bengaluru', 'bangalore', 'hampi'],
  KL: ['kerala', 'keralam', 'gods own country', 'cochin', 'kochi'],
  UP: ['uttar pradesh', 'up', 'varanasi', 'kashi', 'banaras', 'agra', 'lucknow'],
  RJ: ['rajasthan', 'rajputana', 'jaipur', 'jodhpur', 'udaipur', 'jaisalmer'],
  GJ: ['gujarat', 'gujrat', 'ahmedabad', 'rann', 'kutch'],
  WB: ['west bengal', 'bengal', 'kolkata', 'calcutta', 'bangla'],
  PB: ['punjab', 'panjab', 'amritsar'],
  MH: ['maharashtra', 'mumbai', 'bombay', 'pune', 'maratha'],
  DL: ['delhi', 'new delhi', 'dilli', 'old delhi'],
  AP: ['andhra pradesh', 'andhra', 'tirupati', 'amaravati'],
  TG: ['telangana', 'hyderabad'],
  BR: ['bihar', 'patna', 'nalanda', 'bodh gaya'],
  AS: ['assam', 'asom', 'guwahati'],
  MP: ['madhya pradesh', 'mp', 'khajuraho', 'bhopal'],
  JK: ['jammu and kashmir', 'jammu', 'kashmir', 'srinagar'],
  LA: ['ladakh', 'leh']
};

export interface SearchResult {
  category: 'State / UT' | 'Heritage Place' | 'Cuisine' | 'Festival' | 'Dance & Music' | 'Textile & Art';
  title: string;
  subtitle: string;
  stateId: string;
  stateName: string;
  tabTarget?: 'about' | 'culture' | 'food' | 'dressing' | 'festivals' | 'dance' | 'places' | 'art';
  image?: string;
  images?: string[];
}

export function searchCulturalEntities(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q || q.length < 2) return [];

  const results: SearchResult[] = [];

  for (const state of ALL_STATES_AND_UTS) {
    const visuals = getStateVisuals(state.id, state.name, state.region);
    const aliases = STATE_ALIASES[state.id] || [];

    // Check State Name or Capital or Tagline or Aliases (e.g. 'odise' -> Odisha)
    const matchesState = 
      state.name.toLowerCase().includes(q) ||
      state.capital.toLowerCase().includes(q) ||
      state.tagline.toLowerCase().includes(q) ||
      state.about.officialLanguage.toLowerCase().includes(q) ||
      aliases.some(alias => alias.includes(q) || q.includes(alias));

    if (matchesState) {
      results.push({
        category: 'State / UT',
        title: state.name,
        subtitle: `${state.isUnionTerritory ? 'Union Territory' : 'State'} · Capital: ${state.capital}`,
        stateId: state.id,
        stateName: state.name,
        tabTarget: 'about',
        image: visuals.heroBackdrop,
        images: [
          visuals.heroBackdrop,
          visuals.topics.aboutImage || visuals.heroBackdrop,
          visuals.topics.placesImage || visuals.heroBackdrop,
          visuals.topics.dressingImage || visuals.heroBackdrop
        ]
      });
    }

    // Check Places / Temples / Forts
    for (const place of state.places) {
      if (
        place.name.toLowerCase().includes(q) ||
        place.location.toLowerCase().includes(q) ||
        place.historicalDescription.toLowerCase().includes(q) ||
        place.architecturalStyle.toLowerCase().includes(q)
      ) {
        const placePhotos = getPlaceMultiGallery(place, state);
        results.push({
          category: 'Heritage Place',
          title: place.name,
          subtitle: `${place.type} in ${place.location}, ${state.name} ${place.isUnesco ? '· UNESCO' : ''}`,
          stateId: state.id,
          stateName: state.name,
          tabTarget: 'places',
          image: placePhotos[0]?.url || resolvePlaceImage(place, state, visuals),
          images: placePhotos.map(p => p.url)
        });
      }
    }

    // Check Food
    for (const dish of state.food) {
      if (
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        dish.culturalImportance.toLowerCase().includes(q)
      ) {
        results.push({
          category: 'Cuisine',
          title: dish.name,
          subtitle: `Authentic regional dish of ${state.name}`,
          stateId: state.id,
          stateName: state.name,
          tabTarget: 'food',
          image: resolveDishImage(dish, state, visuals)
        });
      }
    }

    // Check Festivals
    for (const fest of state.festivals) {
      if (
        fest.name.toLowerCase().includes(q) ||
        fest.description.toLowerCase().includes(q) ||
        fest.culturalImportance.toLowerCase().includes(q)
      ) {
        results.push({
          category: 'Festival',
          title: fest.name,
          subtitle: `Celebrated in ${state.name} (${fest.timeOfYear})`,
          stateId: state.id,
          stateName: state.name,
          tabTarget: 'festivals',
          image: resolveFestivalImage(fest, state, visuals)
        });
      }
    }

    // Check Dance and Music
    const allDances = [
      ...state.danceMusic.classicalDances,
      ...state.danceMusic.folkDances,
      ...state.danceMusic.instruments,
      state.danceMusic.highlightDance.name
    ];
    for (const dance of allDances) {
      if (dance.toLowerCase().includes(q)) {
        results.push({
          category: 'Dance & Music',
          title: dance,
          subtitle: `Classical/Folk tradition of ${state.name}`,
          stateId: state.id,
          stateName: state.name,
          tabTarget: 'dance',
          image: resolveDanceImage(dance, state, visuals)
        });
      }
    }

    // Check Textiles and Art
    for (const art of state.artHandicrafts) {
      if (
        art.name.toLowerCase().includes(q) ||
        art.description.toLowerCase().includes(q) ||
        art.type.toLowerCase().includes(q)
      ) {
        results.push({
          category: 'Textile & Art',
          title: art.name,
          subtitle: `${art.type} from ${state.name}`,
          stateId: state.id,
          stateName: state.name,
          tabTarget: 'art',
          image: resolveArtImage(art.name, state, visuals)
        });
      }
    }

    for (const textile of state.dressing.regionalTextiles) {
      if (
        textile.name.toLowerCase().includes(q) ||
        textile.description.toLowerCase().includes(q)
      ) {
        results.push({
          category: 'Textile & Art',
          title: textile.name,
          subtitle: `Heritage textile of ${state.name}`,
          stateId: state.id,
          stateName: state.name,
          tabTarget: 'dressing',
          image: resolveDressingImage(textile.name, state, visuals)
        });
      }
    }
  }

  // De-duplicate results by title and state
  const seen = new Set<string>();
  return results.filter(item => {
    const key = `${item.title}-${item.stateId}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 24);
}
