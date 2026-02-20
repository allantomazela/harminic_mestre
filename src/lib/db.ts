import { openDB, DBSchema } from 'idb'
import { Track } from '@/lib/mock-data'

export interface LocalTrack extends Omit<Track, 'url'> {
  file: Blob // Store the file blob
  addedAt: number
}

interface RitualPlayerDB extends DBSchema {
  tracks: {
    key: string
    value: LocalTrack
    indexes: { 'by-moment': string }
  }
}

const DB_NAME = 'ritual_player_db'
const DB_VERSION = 1

export const initDB = async () => {
  return openDB<RitualPlayerDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      const trackStore = db.createObjectStore('tracks', { keyPath: 'id' })
      trackStore.createIndex('by-moment', 'moment')
    },
  })
}

export const saveTrack = async (track: LocalTrack) => {
  const db = await initDB()
  return db.put('tracks', track)
}

export const getAllTracks = async (): Promise<LocalTrack[]> => {
  const db = await initDB()
  return db.getAll('tracks')
}

export const getTrack = async (id: string): Promise<LocalTrack | undefined> => {
  const db = await initDB()
  return db.get('tracks', id)
}

export const getTracksByMoment = async (
  moment: string,
): Promise<LocalTrack[]> => {
  const db = await initDB()
  return db.getAllFromIndex('tracks', 'by-moment', moment)
}

export const deleteTrack = async (id: string) => {
  const db = await initDB()
  return db.delete('tracks', id)
}

export const clearTracks = async () => {
  const db = await initDB()
  return db.clear('tracks')
}

// Helper to convert LocalTrack to playable Track (with ObjectURL)
export const convertLocalTrackToTrack = (localTrack: LocalTrack): Track => {
  const url = URL.createObjectURL(localTrack.file)
  return {
    ...localTrack,
    url, // Temporary URL for playback
  }
}
