export const FRIENDS = [
  'Luli',
  'Valute',
  'Done',
  'Delfi',
  'Celi',
  'Pauli',
  'Sofita',
  'Rochi',
] as const

export type Friend = (typeof FRIENDS)[number]

export const TOTALS = {
  messages: 3454,
  activeDays: 134,
  photos: 268,
  audios: 110,
  stickers: 126,
  polls: 11,
  from: '1 de enero',
  to: '20 de diciembre',
} as const

export const RECORD_MONTH = { name: 'julio', messages: 770 } as const

export const RANKING = [
  { name: 'Luli', messages: 712, pct: 20.6 },
  { name: 'Valute', messages: 671, pct: 19.4 },
  { name: 'Done', messages: 591, pct: 17.1 },
] as const

export const MUNDIAL = [
  {
    date: '19/07',
    title: 'Final del Mundial · Done en el estadio',
    messages: 191,
    quotes: [
      { author: 'Valute', text: '@Done grábame a justin' },
      { author: 'Done', text: 'Por ahora solo te mando a donald' },
      { author: 'Valute', text: 'TE VI DONE' },
      { author: 'Delfi', text: 'YO LA VI A DELFI' },
    ],
  },
  {
    date: '03/07',
    title: 'Argentina vs Cabo Verde, en lo de Luli',
    messages: 152,
    quotes: [
      { author: 'Done', text: 'Chicas si Argentina pierde no viajo' },
      { author: 'Celi', text: 'no ofrezco mi casa porque no tengo tele ajaja' },
      { author: 'Valute', text: 'VIAJAS DONE' },
    ],
  },
] as const

export const HOURS = [
  { hour: '18 h', messages: 382 },
  { hour: '16 h', messages: 375 },
  { hour: '19 h', messages: 338 },
] as const

export const WEEKEND = [
  { day: 'sábados', messages: 659 },
  { day: 'domingos', messages: 637 },
] as const

export const SILENCES = [
  {
    days: 16,
    from: '09/01',
    to: '25/01',
    breaker: 'Celi',
    lines: ['hola holaaaa', 'cuando están de vuelta en BA para venir a conocer mi casitaa'],
  },
  {
    days: 15,
    from: '30/03',
    to: '14/04',
    breaker: 'Done',
    lines: ['cuando nos vemos?'],
  },
] as const

export const MOMENTS = [
  {
    emoji: '🦄',
    date: '29/03',
    title: 'Despedida sorpresa de Pauli',
    text: 'Los unicornios en acción le armaron la fiesta sorpresa a Pauli.',
    quotes: [
      { author: 'Done', text: 'el unicornio hizo lío' },
      { author: 'Celi', text: 'como chupamos lp jajajaj' },
    ],
  },
  {
    emoji: '🐾',
    date: '26/09',
    title: 'Almuerzo pet-friendly en Devoto',
    text: 'Delfi mandó unas 50 fotos y videos de golpe.',
    quotes: [{ author: 'Done', text: 'Almuerzo de bebes' }],
  },
  {
    emoji: '🏃‍♀️',
    date: '22/11',
    title: 'La carrera de Celi',
    text: 'Celi mandó la foto corriendo y el grupo opinó.',
    quotes: [{ author: 'Done', text: 'Sos una gaviota' }],
  },
  {
    emoji: '🍝',
    date: '08/05',
    title: 'Ganas de una… comida',
    text: 'Celi se quedó sin señal justo en el medio de la frase.',
    quotes: [
      { author: 'Celi', text: 'estoy con ganas de una comida' },
      { author: 'Done', text: 'pensé que querías una joda, me ilusione' },
    ],
  },
] as const

export const AWARDS = [
  {
    emoji: '👋',
    winner: 'Luli',
    title: 'Reina del “holuuu” y el “lpm”',
    detail: 'La que más mensajes mandó: 81 con “jaj”, 10 “lpm” y 14 “holuuu”.',
  },
  {
    emoji: '🎙️',
    winner: 'Valute',
    title: 'Reina de los audios, las fotos y el jajaja récord',
    detail: '34 audios y 73 fotos en el año, más el jajaja más largo.',
  },
  {
    emoji: '✈️',
    winner: 'Done',
    title: 'La viajera y el “cuando nos vemos?”',
    detail: 'Japón, la final del Mundial, Bariloche… y siempre preguntando cuándo nos vemos.',
  },
  {
    emoji: '📸',
    winner: 'Delfi',
    title: 'Campeona del photo-dump',
    detail: 'La que revive el chat: 25 arranques de conversación después de un silencio.',
  },
  {
    emoji: '📊',
    winner: 'Celi',
    title: 'Reina de las encuestas y los stickers',
    detail: 'Armó 6 de las 11 encuestas del año y mandó 35 stickers.',
  },
  {
    emoji: '💘',
    winner: 'Pauli',
    title: 'La más cariñosa',
    detail: '6 “las amo” y la que más extraña al grupo.',
  },
  {
    emoji: '🎉',
    winner: 'Sofita',
    title: 'La de las invitaciones y los eventos',
    detail: 'Siempre avisando planes, recibidas y eventos para sumarse.',
  },
  {
    emoji: '🫶',
    winner: 'Rochi',
    title: '“La próxima me sumo”',
    detail: 'Pocas apariciones, pero siempre con cariño para el grupo.',
  },
] as const

export const DICTIONARY = [
  { word: 'holuuu', count: 21, unit: 'mensajes', note: 'Luli lo usó 14 veces' },
  { word: 'holis', count: 13, unit: 'mensajes', note: 'Luli lo usó 12 veces' },
  { word: 'lpm', count: 24, unit: 'mensajes', note: 'Luli sola, 10' },
  { word: 'las amo', count: 24, unit: 'mensajes', note: 'Pauli, la más cariñosa, con 6' },
] as const

export const LAUGHS = {
  record: 'JAJAJAJAJAJJAJAJAJAJAJAJAJA',
  chars: 27,
  author: 'Valute',
  date: '15/07',
  context: 'El 15/07, cuando Argentina pasó a la final del Mundial.',
} as const

export const DINNER = {
  date: '18/12',
  text: 'Valute y Pauli se pusieron a organizar los juegos para la cena de fin de año.',
  bubbles: [
    { author: 'Valute', text: 'El grupo más motivado' },
    { author: 'Delfi', text: 'Bueno hagamos juego para reírnos' },
    { author: 'Celi', text: 'voy a armar un juego!!' },
    { author: 'Pauli', text: 'Arememos graciosos' },
  ],
} as const

export const QUIZ = [
  { quote: 'no ofrezco mi casa porque no tengo tele ajaja', answer: 'Celi' },
  { quote: 'Por ahora solo te mando a donald', answer: 'Done' },
  { quote: 'El grupo más motivado', answer: 'Valute' },
  { quote: 'Arememos graciosos', answer: 'Pauli' },
  { quote: 'Me mata la publicidad de Gardenias atrás', answer: 'Delfi' },
  { quote: 'Donellaaaaa quédate quieta', answer: 'Luli' },
  { quote: 'Sos una gaviota', answer: 'Done' },
  { quote: 'yo voy a salir por cipocityyy', answer: 'Celi' },
] as const

export const SLIDE_COUNT = 12

export type Palette = {
  bg: string
  fg: string
  accent: string
  accent2: string
  card: string
  muted: string
  shape: string
  shape2: string
}

// Warm palette for amores 🥸♥️: vino, durazno, coral, miel, terracota.
export const PALETTES: Palette[] = [
  { bg: '#3B0A24', fg: '#FFF1E6', accent: '#FFB088', accent2: '#FFD6A5', card: '#52143A', muted: '#FFC9AE', shape: '#FF8A65', shape2: '#FFD166' },
  { bg: '#FFF1E6', fg: '#4A1428', accent: '#E8553E', accent2: '#B5179E', card: '#FFFFFF', muted: '#9C3A2A', shape: '#FFB088', shape2: '#F4A261' },
  { bg: '#5A1233', fg: '#FFF6EC', accent: '#FFD166', accent2: '#FFB088', card: '#721A44', muted: '#FFDFA0', shape: '#FFD166', shape2: '#FF7F6E' },
  { bg: '#7A1F3D', fg: '#FFF3E8', accent: '#FFC8A2', accent2: '#FFE8D6', card: '#932A4C', muted: '#FFD9C2', shape: '#FF9E7A', shape2: '#FFD166' },
  { bg: '#2E1A12', fg: '#FFEFD9', accent: '#F4A261', accent2: '#FFD6A5', card: '#43281C', muted: '#F6C79A', shape: '#F4A261', shape2: '#E76F51' },
  { bg: '#4A0E2E', fg: '#FFF0F5', accent: '#FF7AA2', accent2: '#FFD1DC', card: '#641542', muted: '#FFB3C8', shape: '#FF7AA2', shape2: '#FFB088' },
  { bg: '#FFF6EC', fg: '#3B1F14', accent: '#C2410C', accent2: '#9D174D', card: '#FFFFFF', muted: '#8A3A12', shape: '#FDBA74', shape2: '#F9A8D4' },
  { bg: '#3D1230', fg: '#FFF4E0', accent: '#F7B267', accent2: '#F4845F', card: '#541B44', muted: '#F9CFA0', shape: '#F7B267', shape2: '#F4845F' },
  { bg: '#6B1D3A', fg: '#FFF7EE', accent: '#FFD6A5', accent2: '#FFAB91', card: '#842A4B', muted: '#FFE3C4', shape: '#FFAB91', shape2: '#FFD6A5' },
  { bg: '#2A0A1E', fg: '#FFEFE3', accent: '#FF9F7A', accent2: '#FFD166', card: '#3E1230', muted: '#FFC2A8', shape: '#FF9F7A', shape2: '#FFD166' },
  { bg: '#FFF1E6', fg: '#4A1428', accent: '#D6336C', accent2: '#E8553E', card: '#FFFFFF', muted: '#A61E4D', shape: '#F783AC', shape2: '#FFB088' },
  { bg: '#4A0E2E', fg: '#FFF6EC', accent: '#FFD166', accent2: '#FFB088', card: '#641542', muted: '#FFDFA0', shape: '#FFD166', shape2: '#FF7AA2' },
]

export function formatInt(value: number): string {
  return new Intl.NumberFormat('es-AR').format(Math.round(value))
}

export function formatPct(value: number, digits = 1): string {
  return `${value.toLocaleString('es-AR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}%`
}

export function quizRank(score: number): string {
  if (score === 8) return 'Amor nivel Dios'
  if (score >= 6) return 'Leés el grupo de verdad'
  if (score >= 4) return 'Vas tibia, seguí stalkeando'
  if (score >= 2) return 'Te falta leer el grupo'
  return 'Modo silencio activado'
}
