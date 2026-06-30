export interface PhoneColor {
  name: string;
  frame: string;
  glass: string;
  accent: string;
  metalness: number;
  roughness: number;
}

export interface PhoneComponent {
  id: string;
  label: string;
  direction: [number, number, number];
  focus: [number, number, number];
  cameraPosition: [number, number, number];
  glowColor: string;
  description: string;
}

export const PHONE_COLORS: PhoneColor[] = [
  {
    name: 'Obsidian Black',
    frame: '#1a1a1a',
    glass: '#050505',
    accent: '#333333',
    metalness: 0.9,
    roughness: 0.2,
  },
  {
    name: 'Stellar Silver',
    frame: '#d0d0d5',
    glass: '#f5f5f7',
    accent: '#e0e0e5',
    metalness: 0.95,
    roughness: 0.15,
  },
  {
    name: 'Pacific Blue',
    frame: '#1e3a5f',
    glass: '#0a1628',
    accent: '#2997ff',
    metalness: 0.8,
    roughness: 0.25,
  },
  {
    name: 'Raw Titanium',
    frame: '#9a9a9e',
    glass: '#2a2a2e',
    accent: '#b8b8bc',
    metalness: 1.0,
    roughness: 0.18,
  },
];

export const PHONE_COMPONENTS: PhoneComponent[] = [
  {
    id: 'display',
    label: 'Ceramic Shield Display',
    direction: [0, 0, 0.7],
    focus: [0, 0, 1.2],
    cameraPosition: [0, 0, 6.5],
    glowColor: '#2997ff',
    description: 'The toughest smartphone glass. Crystal clear. Incredibly durable.',
  },
  {
    id: 'battery',
    label: 'All-Day Battery',
    direction: [0, 0, -0.8],
    focus: [0, 0, -1.3],
    cameraPosition: [0, 0, 6.5],
    glowColor: '#34c759',
    description: 'Advanced cell chemistry delivers up to 29 hours of video playback.',
  },
  {
    id: 'frame',
    label: 'Aerospace-Grade Frame',
    direction: [0, 0, 0],
    focus: [0, 0, 0],
    cameraPosition: [2.5, 0, 5.5],
    glowColor: '#ffffff',
    description: 'Surgical precision. Featherlight strength. Sculpted from premium alloy.',
  },
  {
    id: 'camera',
    label: 'Pro Camera System',
    direction: [-0.6, 0.7, -0.9],
    focus: [-0.6, 0.7, -0.9],
    cameraPosition: [-1.5, 2, 5],
    glowColor: '#ff9500',
    description: 'A new frontier in computational photography. Every detail, elevated.',
  },
  {
    id: 'logicBoard',
    label: 'Neural Engine Board',
    direction: [0.7, 0, -0.7],
    focus: [0.7, 0, -0.7],
    cameraPosition: [2.5, 0, 5],
    glowColor: '#af52de',
    description: 'The brain of the device. Trillions of operations per second.',
  },
  {
    id: 'speakers',
    label: 'Spatial Audio Speakers',
    direction: [0, -1.4, 0],
    focus: [0, -1.4, 0],
    cameraPosition: [0, -2.5, 5],
    glowColor: '#ff3b30',
    description: 'Immersive sound. Dolby Atmos. Crystal highs. Deep, precise bass.',
  },
  {
    id: 'chargingCoil',
    label: 'Wireless Charging Coil',
    direction: [0, -1.3, 0.5],
    focus: [0, -1.3, 0.5],
    cameraPosition: [0, -2.5, 5.5],
    glowColor: '#5e5ce6',
    description: 'Magnetic alignment. Faster wireless charging. Effortless power.',
  },
];

export function getPhoneColor(index: number): PhoneColor {
  return PHONE_COLORS[Math.max(0, Math.min(index, PHONE_COLORS.length - 1))];
}

export function getPhoneComponent(index: number): PhoneComponent | null {
  return PHONE_COMPONENTS[index] ?? null;
}