import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react'
import { Track } from '@/lib/mock-data'
import {
  getAllTracks,
  saveTrack,
  getTrack,
  LocalTrack,
  convertLocalTrackToTrack,
} from '@/lib/db'
import { toast } from 'sonner'

interface LibraryContextType {
  localTracks: Track[]
  isLoading: boolean
  refreshLibrary: () => Promise<void>
  importTracks: (
    files: File[],
    metadata: { moment: string; artist: string }[],
  ) => Promise<void>
  updateTrack: (id: string, updates: Partial<Track>) => Promise<void>
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined)

export const LibraryProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [localTracks, setLocalTracks] = useState<Track[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load tracks from DB on mount
  useEffect(() => {
    refreshLibrary()

    // Cleanup object URLs to avoid memory leaks
    return () => {
      localTracks.forEach((track) => {
        if (track.url.startsWith('blob:')) {
          URL.revokeObjectURL(track.url)
        }
      })
    }
  }, [])

  const refreshLibrary = async () => {
    setIsLoading(true)
    try {
      const storedTracks = await getAllTracks()
      // Revoke old URLs
      localTracks.forEach((t) => {
        if (t.url.startsWith('blob:')) URL.revokeObjectURL(t.url)
      })

      const playableTracks = storedTracks.map(convertLocalTrackToTrack)
      setLocalTracks(playableTracks.sort((a, b) => b.id.localeCompare(a.id))) // Newest first
    } catch (error) {
      console.error('Failed to load library:', error)
      toast.error('Erro ao carregar biblioteca local')
    } finally {
      setIsLoading(false)
    }
  }

  const importTracks = async (
    files: File[],
    metadataList: { moment: string; artist: string }[],
  ) => {
    try {
      let importedCount = 0

      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const metadata = metadataList[i]

        // Basic duration estimation could happen here, but precise duration requires loading audio
        // For now we set a placeholder duration or handle it in player
        // We generate a random ID
        const id = `local-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

        const newTrack: LocalTrack = {
          id,
          title: file.name.replace(/\.[^/.]+$/, ''), // Remove extension
          artist: metadata.artist || 'Artista Desconhecido',
          album: 'Biblioteca Local',
          duration: 0, // Unknown initially
          cover: 'https://img.usecurling.com/i?q=music%20note&color=gray', // Default cover
          type: 'one-shot',
          moment: metadata.moment,
          file: file,
          addedAt: Date.now(),
        }

        await saveTrack(newTrack)
        importedCount++
      }

      await refreshLibrary()
      toast.success(`${importedCount} música(s) importada(s) com sucesso!`)
    } catch (error) {
      console.error('Import failed:', error)
      toast.error('Falha ao importar músicas')
    }
  }

  const updateTrack = async (id: string, updates: Partial<Track>) => {
    try {
      const existingTrack = await getTrack(id)
      if (!existingTrack) {
        throw new Error('Música não encontrada no banco de dados')
      }

      const updatedTrack: LocalTrack = {
        ...existingTrack,
        title: updates.title ?? existingTrack.title,
        artist: updates.artist ?? existingTrack.artist,
        album: updates.album ?? existingTrack.album,
        moment: updates.moment ?? existingTrack.moment,
      }

      await saveTrack(updatedTrack)
      await refreshLibrary()
      toast.success('Música atualizada com sucesso!')
    } catch (error) {
      console.error('Update failed:', error)
      toast.error('Falha ao atualizar música')
      throw error
    }
  }

  return (
    <LibraryContext.Provider
      value={{
        localTracks,
        isLoading,
        refreshLibrary,
        importTracks,
        updateTrack,
      }}
    >
      {children}
    </LibraryContext.Provider>
  )
}

export const useLibrary = () => {
  const context = useContext(LibraryContext)
  if (context === undefined) {
    throw new Error('useLibrary must be used within a LibraryProvider')
  }
  return context
}
