// The channel's series. A video's `series` (content/videos/<slug>.json) must be one of these ids;
// channels-info/tools/website.py in the production repo uses the same ids.
export type SeriesId = 'why-it-failed' | 'impossible-places' | 'how-it-actually-works' | 'curiosities';

export interface Series {
  id: SeriesId;
  title: string;
  /** One line under the title. */
  tagline: string;
  /** Which line drawing represents it (components/series-icon.tsx). */
  icon: 'fracture' | 'terrain' | 'gears' | 'compass';
}

export const series: Series[] = [
  { id: 'why-it-failed', title: 'Why It Failed', icon: 'fracture',
    tagline: 'Engineering disasters and near misses, and the one decision that went wrong.' },
  { id: 'impossible-places', title: 'Impossible Places', icon: 'terrain',
    tagline: 'Why a river, desert, city or border can exist where it does.' },
  { id: 'how-it-actually-works', title: 'How It Actually Works', icon: 'gears',
    tagline: 'Everyday machines and objects, and the hidden mechanism inside.' },
  { id: 'curiosities', title: 'Curiosities', icon: 'compass',
    tagline: 'Puzzles from science, maths and history that everyone wonders about.' },
];

export const seriesIds = series.map(s => s.id);

export function seriesById(id: string): Series {
  const found = series.find(s => s.id === id);
  if (!found) throw new Error(`Unknown series "${id}": use one of ${seriesIds.join(', ')}`);
  return found;
}
