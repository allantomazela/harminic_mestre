/* Mock Data Layer to simulate SQLite database */

export interface Track {
  id: string
  title: string
  artist: string
  album: string
  duration: number // in seconds
  cover: string
  url: string // audio url
  type: 'loop' | 'one-shot'
  moment?: string // specific ritual moment (e.g., "Entrada")
  quote?: string // Ritual quote for presentation mode
}

export interface Ritual {
  id: string
  title: string
  description: string
  degree: 'Aprendiz' | 'Companheiro' | 'Mestre'
  cover: string
  tracks: Track[]
  totalDuration: number
}

export interface Playlist {
  id: string
  title: string
  description: string
  cover: string
  trackCount: number
}

// Helper to generate tracks
const generateTracks = (count: number, prefix: string): Track[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${prefix}-${i}`,
    title: `${prefix} - Movimento ${i + 1}`,
    artist: 'Orquestra Maçônica',
    album: 'Harmonia Sagrada Vol. 1',
    duration: 180 + Math.floor(Math.random() * 120),
    cover: `https://img.usecurling.com/p/300/300?q=classical%20instrument%20${i}`,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder MP3
    type: i % 3 === 0 ? 'loop' : 'one-shot',
    moment:
      i === 0
        ? 'Abertura'
        : i === 1
          ? 'Entrada do Pavilhão'
          : i === count - 1
            ? 'Encerramento'
            : 'Circulação',
    quote:
      i % 2 === 0
        ? 'Que a sabedoria ilumine nossos passos e a harmonia guie nossos corações.'
        : undefined,
  }))
}

export const MOCK_RITUALS: Ritual[] = [
  {
    id: 'ritual-1',
    title: 'Sessão Ordinária - Aprendiz',
    description: 'Rito Escocês Antigo e Aceito - Grau 1',
    degree: 'Aprendiz',
    cover:
      'https://img.usecurling.com/i?q=masonic%20square&color=yellow&shape=outline',
    tracks: generateTracks(8, 'Ritual Aprendiz'),
    totalDuration: 2400,
  },
  {
    id: 'ritual-2',
    title: 'Elevação - Companheiro',
    description: 'Rito Escocês Antigo e Aceito - Grau 2',
    degree: 'Companheiro',
    cover: 'https://img.usecurling.com/i?q=star&color=blue&shape=outline',
    tracks: generateTracks(10, 'Ritual Companheiro'),
    totalDuration: 3200,
  },
  {
    id: 'ritual-3',
    title: 'Exaltação - Mestre',
    description: 'Rito Escocês Antigo e Aceito - Grau 3',
    degree: 'Mestre',
    cover: 'https://img.usecurling.com/i?q=skull&color=white&shape=hand-drawn',
    tracks: generateTracks(12, 'Ritual Mestre'),
    totalDuration: 4500,
  },
  {
    id: 'ritual-4',
    title: 'Sessão Magna de Iniciação',
    description: 'Cerimônia completa de iniciação',
    degree: 'Aprendiz',
    cover: 'https://img.usecurling.com/i?q=columns&color=gray&shape=fill',
    tracks: generateTracks(15, 'Iniciação'),
    totalDuration: 5400,
  },
  {
    id: 'ritual-5',
    title: 'Banquete Ritualístico',
    description: 'Loja de Mesa',
    degree: 'Aprendiz',
    cover: 'https://img.usecurling.com/i?q=wine&color=red&shape=fill',
    tracks: generateTracks(6, 'Banquete'),
    totalDuration: 1800,
  },
]

export const MOCK_PLAYLISTS: Playlist[] = [
  {
    id: 'pl-1',
    title: 'Músicas Solenes',
    description: 'Para momentos de reflexão',
    cover: 'https://img.usecurling.com/i?q=candle&color=yellow',
    trackCount: 12,
  },
  {
    id: 'pl-2',
    title: 'Hinos Maçônicos',
    description: 'Coletânea de hinos',
    cover: 'https://img.usecurling.com/i?q=flag&color=blue',
    trackCount: 8,
  },
  {
    id: 'pl-3',
    title: 'Meditação Profunda',
    description: 'Sons ambientais',
    cover: 'https://img.usecurling.com/i?q=cloud&color=white',
    trackCount: 20,
  },
]

export const ALL_TRACKS: Track[] = MOCK_RITUALS.flatMap((r) => r.tracks)

export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`
}
