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

export interface SearchResult {
  category: 'State / UT' | 'Heritage Place' | 'Cuisine' | 'Festival' | 'Dance & Music' | 'Textile & Art';
  title: string;
  subtitle: string;
  stateId: string;
  stateName: string;
  tabTarget?: 'about' | 'culture' | 'food' | 'dressing' | 'festivals' | 'dance' | 'places' | 'art';
  image?: string;
}

export function searchCulturalEntities(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q || q.length < 2) return [];

  const results: SearchResult[] = [];

  for (const state of ALL_STATES_AND_UTS) {
    const visuals = getStateVisuals(state.id, state.name, state.region);

    // Check State Name or Capital or Tagline
    if (
      state.name.toLowerCase().includes(q) ||
      state.capital.toLowerCase().includes(q) ||
      state.tagline.toLowerCase().includes(q) ||
      state.about.officialLanguage.toLowerCase().includes(q)
    ) {
      results.push({
        category: 'State / UT',
        title: state.name,
        subtitle: `${state.isUnionTerritory ? 'Union Territory' : 'State'} · Capital: ${state.capital}`,
        stateId: state.id,
        stateName: state.name,
        tabTarget: 'about',
        image: visuals.heroBackdrop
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
        results.push({
          category: 'Heritage Place',
          title: place.name,
          subtitle: `${place.type} in ${place.location}, ${state.name} ${place.isUnesco ? '· UNESCO' : ''}`,
          stateId: state.id,
          stateName: state.name,
          tabTarget: 'places',
          image: resolvePlaceImage(place, state, visuals)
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
