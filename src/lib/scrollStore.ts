export interface ScrollState {
  progress: number;
  section: string;
  exploded: number;
  componentIndex: number;
  colorIndex: number;
  displayOn: number;
  rotation: number;
  zoom: number;
}

export const scrollState: ScrollState = {
  progress: 0,
  section: 'hero',
  exploded: 0,
  componentIndex: -1,
  colorIndex: 0,
  displayOn: 0,
  rotation: 0,
  zoom: 1,
};

export function updateScrollState<K extends keyof ScrollState>(key: K, value: ScrollState[K]) {
  scrollState[key] = value;
}

export function setScrollState(state: Partial<ScrollState>) {
  Object.assign(scrollState, state);
}