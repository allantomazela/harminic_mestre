import React, {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  ReactNode,
} from 'react'
import { Track } from '@/lib/mock-data'
import { toast } from 'sonner'

type RepeatMode = 'none' | 'all' | 'one'

interface PlayerContextType {
  currentTrack: Track | null
  isPlaying: boolean
  playTrack: (track: Track, contextTracks?: Track[]) => void
  togglePlay: () => void
  nextTrack: () => void
  prevTrack: () => void
  seek: (time: number) => void
  setVolume: (volume: number) => void
  currentTime: number
  duration: number
  volume: number
  queue: Track[]
  isFullScreen: boolean
  toggleFullScreen: () => void
  addToQueue: (track: Track) => void
  isShuffle: boolean
  repeatMode: RepeatMode
  toggleShuffle: () => void
  toggleRepeat: () => void
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined)

export const PlayerProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [queue, setQueue] = useState<Track[]>([])
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolumeState] = useState(0.8)
  const [isFullScreen, setIsFullScreen] = useState(false)
  const [isShuffle, setIsShuffle] = useState(false)
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('none')

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const nextTrackRef = useRef<() => void>(() => {})

  // Initialize audio element
  useEffect(() => {
    audioRef.current = new Audio()
    audioRef.current.volume = volume

    const audio = audioRef.current

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration || 0)
    const handleEnded = () => nextTrackRef.current()
    const handleError = (e: Event) => {
      console.error('Audio error:', e)
      setIsPlaying(false)
      if (audio.src) {
        toast.error('Erro ao carregar o áudio. Verifique sua conexão.')
      }
    }

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('error', handleError)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('error', handleError)
      audio.pause()
      audio.src = ''
    }
  }, [])

  // Sync isPlaying state with audio element
  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      if (isPlaying) {
        if (audio.src) {
          const playPromise = audio.play()
          if (playPromise !== undefined) {
            playPromise.catch((error) => {
              if (error.name !== 'AbortError') {
                console.error('Playback failed', error)
                setIsPlaying(false)
              }
            })
          }
        }
      } else {
        audio.pause()
      }
    }
  }, [isPlaying, currentTrack])

  // Volume control
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const playTrack = (track: Track, contextTracks?: Track[]) => {
    if (contextTracks) {
      setQueue(contextTracks)
    } else if (queue.length === 0) {
      setQueue([track])
    }

    setCurrentTrack(track)
    if (audioRef.current) {
      audioRef.current.src = track.url
      audioRef.current.currentTime = 0
    }
    setIsPlaying(true)
  }

  const togglePlay = () => {
    if (!currentTrack) return
    setIsPlaying(!isPlaying)
  }

  const nextTrack = () => {
    if (!currentTrack || queue.length === 0) return

    // Repeat One logic
    if (repeatMode === 'one' && audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play()
      return
    }

    const currentIndex = queue.findIndex((t) => t.id === currentTrack.id)

    // Shuffle logic (simplified: random next track)
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * queue.length)
      playTrack(queue[randomIndex])
      return
    }

    if (currentIndex < queue.length - 1) {
      playTrack(queue[currentIndex + 1])
    } else if (repeatMode === 'all') {
      playTrack(queue[0]) // Loop back to start
    } else {
      setIsPlaying(false)
      if (audioRef.current) audioRef.current.currentTime = 0
    }
  }

  // Update the ref whenever nextTrack changes
  useEffect(() => {
    nextTrackRef.current = nextTrack
  }, [nextTrack, repeatMode, isShuffle, queue, currentTrack])

  const prevTrack = () => {
    if (!currentTrack || queue.length === 0) return
    const currentIndex = queue.findIndex((t) => t.id === currentTrack.id)

    if (currentTime > 3) {
      if (audioRef.current) audioRef.current.currentTime = 0
      return
    }

    if (currentIndex > 0) {
      playTrack(queue[currentIndex - 1])
    } else if (repeatMode === 'all') {
      playTrack(queue[queue.length - 1])
    }
  }

  const seek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  const setVolume = (vol: number) => {
    setVolumeState(vol)
  }

  const toggleFullScreen = () => {
    setIsFullScreen(!isFullScreen)
  }

  const addToQueue = (track: Track) => {
    setQueue((prev) => [...prev, track])
    toast.success('Adicionado à fila de reprodução')
  }

  const toggleShuffle = () => {
    setIsShuffle(!isShuffle)
    toast(isShuffle ? 'Modo aleatório desativado' : 'Modo aleatório ativado')
  }

  const toggleRepeat = () => {
    setRepeatMode((current) => {
      if (current === 'none') return 'all'
      if (current === 'all') return 'one'
      return 'none'
    })

    // Toast handled in effect or component if needed, but return value used for immediate feedback
  }

  useEffect(() => {
    if (repeatMode === 'all') toast('Repetir tudo')
    else if (repeatMode === 'one') toast('Repetir uma')
    else if (repeatMode === 'none' && !isShuffle && queue.length > 0) {
      // Only show if user interacted (simulated by checking if queue exists)
      // toast("Repetição desativada");
    }
  }, [repeatMode])

  return (
    <PlayerContext.Provider
      value={{
        currentTrack,
        isPlaying,
        playTrack,
        togglePlay,
        nextTrack,
        prevTrack,
        seek,
        setVolume,
        currentTime,
        duration,
        volume,
        queue,
        isFullScreen,
        toggleFullScreen,
        addToQueue,
        isShuffle,
        repeatMode,
        toggleShuffle,
        toggleRepeat,
      }}
    >
      {children}
    </PlayerContext.Provider>
  )
}

export const usePlayer = () => {
  const context = useContext(PlayerContext)
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider')
  }
  return context
}
