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
  LocalPlaylist,
  getAllPlaylists,
  savePlaylist,
  deletePlaylist as deletePlaylistDB,
} from '@/lib/db'
import { toast } from 'sonner'

interface LibraryContextType {
  localTracks: Track[]
  playlists: LocalPlaylist[]
  isLoading: boolean
  refreshLibrary: () => Promise<void>
  importTracks: (
    files: File[],
    metadata: { moment: string; artist: string }[],
  ) => Promise<void>
  updateTrack: (id: string, updates: Partial<Track>) => Promise<void>
  createPlaylist: (title: string, description?: string) => Promise<void>
  deletePlaylist: (id: string) => Promise<void>
  addTrackToPlaylist: (playlistId: string, trackId: string) => Promise<void>
  removeTrackFromPlaylist: (
    playlistId: string,
    trackId: string,
  ) => Promise<void>
  updatePlaylist: (id: string, updates: Partial<LocalPlaylist>) => Promise<void>
  exportPlaylists: () => void
  importPlaylists: (file: File) => Promise<void>
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined)

export const LibraryProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [localTracks, setLocalTracks] = useState<Track[]>([])
  const [playlists, setPlaylists] = useState<LocalPlaylist[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load tracks and playlists from DB on mount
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
      // Refresh Tracks
      const storedTracks = await getAllTracks()
      // Revoke old URLs
      localTracks.forEach((t) => {
        if (t.url.startsWith('blob:')) URL.revokeObjectURL(t.url)
      })
      const playableTracks = storedTracks.map(convertLocalTrackToTrack)
      setLocalTracks(playableTracks.sort((a, b) => b.id.localeCompare(a.id)))

      // Refresh Playlists
      const storedPlaylists = await getAllPlaylists()
      setPlaylists(
        storedPlaylists.sort((a, b) => b.createdAt - a.createdAt), // Newest first
      )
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

        const id = `local-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

        const newTrack: LocalTrack = {
          id,
          title: file.name.replace(/\.[^/.]+$/, ''),
          artist: metadata.artist || 'Artista Desconhecido',
          album: 'Biblioteca Local',
          duration: 0,
          cover: 'https://img.usecurling.com/i?q=music%20note&color=gray',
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

  // Playlist Functions

  const createPlaylist = async (title: string, description: string = '') => {
    try {
      const newPlaylist: LocalPlaylist = {
        id: `pl-${Date.now()}`,
        title,
        description,
        trackIds: [],
        createdAt: Date.now(),
      }
      await savePlaylist(newPlaylist)
      await refreshLibrary()
      toast.success('Playlist criada com sucesso!')
    } catch (error) {
      console.error('Create playlist failed:', error)
      toast.error('Erro ao criar playlist')
    }
  }

  const deletePlaylist = async (id: string) => {
    try {
      await deletePlaylistDB(id)
      await refreshLibrary()
      toast.success('Playlist removida')
    } catch (error) {
      console.error('Delete playlist failed:', error)
      toast.error('Erro ao remover playlist')
    }
  }

  const updatePlaylist = async (
    id: string,
    updates: Partial<LocalPlaylist>,
  ) => {
    try {
      const playlists = await getAllPlaylists()
      const playlist = playlists.find((p) => p.id === id)
      if (!playlist) throw new Error('Playlist not found')

      const updatedPlaylist = { ...playlist, ...updates }
      await savePlaylist(updatedPlaylist)
      await refreshLibrary()
      toast.success('Playlist atualizada')
    } catch (error) {
      console.error('Update playlist failed:', error)
      toast.error('Erro ao atualizar playlist')
    }
  }

  const addTrackToPlaylist = async (playlistId: string, trackId: string) => {
    try {
      const playlists = await getAllPlaylists()
      const playlist = playlists.find((p) => p.id === playlistId)
      if (!playlist) throw new Error('Playlist not found')

      if (playlist.trackIds.includes(trackId)) {
        toast.warning('Esta música já está na playlist')
        return
      }

      const updatedPlaylist = {
        ...playlist,
        trackIds: [...playlist.trackIds, trackId],
      }
      await savePlaylist(updatedPlaylist)
      await refreshLibrary()
      toast.success('Música adicionada à playlist')
    } catch (error) {
      console.error('Add to playlist failed:', error)
      toast.error('Erro ao adicionar música')
    }
  }

  const removeTrackFromPlaylist = async (
    playlistId: string,
    trackId: string,
  ) => {
    try {
      const playlists = await getAllPlaylists()
      const playlist = playlists.find((p) => p.id === playlistId)
      if (!playlist) throw new Error('Playlist not found')

      const updatedPlaylist = {
        ...playlist,
        trackIds: playlist.trackIds.filter((id) => id !== trackId),
      }
      await savePlaylist(updatedPlaylist)
      await refreshLibrary()
      toast.success('Música removida da playlist')
    } catch (error) {
      console.error('Remove from playlist failed:', error)
      toast.error('Erro ao remover música')
    }
  }

  const exportPlaylists = () => {
    try {
      const dataStr = JSON.stringify(playlists, null, 2)
      const dataUri =
        'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr)
      const exportFileDefaultName = `harmonia-playlists-${new Date().toISOString().slice(0, 10)}.json`

      const linkElement = document.createElement('a')
      linkElement.setAttribute('href', dataUri)
      linkElement.setAttribute('download', exportFileDefaultName)
      linkElement.click()
      toast.success('Playlists exportadas com sucesso!')
    } catch (error) {
      console.error('Export failed', error)
      toast.error('Erro ao exportar playlists')
    }
  }

  const importPlaylists = async (file: File) => {
    try {
      const text = await file.text()
      const importedPlaylists = JSON.parse(text) as LocalPlaylist[]

      if (!Array.isArray(importedPlaylists)) {
        throw new Error('Formato de arquivo inválido')
      }

      let count = 0
      for (const pl of importedPlaylists) {
        // Validate minimal structure
        if (pl.id && pl.title && Array.isArray(pl.trackIds)) {
          // Check if exists to avoid overwrite or generate new ID?
          // Strategy: Overwrite if ID matches, otherwise insert
          await savePlaylist(pl)
          count++
        }
      }

      await refreshLibrary()
      toast.success(`${count} playlist(s) importada(s) com sucesso!`)
    } catch (error) {
      console.error('Import failed', error)
      toast.error('Erro ao importar playlists. Verifique o arquivo.')
    }
  }

  return (
    <LibraryContext.Provider
      value={{
        localTracks,
        playlists,
        isLoading,
        refreshLibrary,
        importTracks,
        updateTrack,
        createPlaylist,
        deletePlaylist,
        addTrackToPlaylist,
        removeTrackFromPlaylist,
        updatePlaylist,
        exportPlaylists,
        importPlaylists,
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
