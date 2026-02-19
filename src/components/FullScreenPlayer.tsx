import { usePlayer } from '@/contexts/PlayerContext'
import { Button } from '@/components/ui/button'
import { Minimize2, Play, Pause, SkipForward, SkipBack } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'

export function FullScreenPlayer() {
  const {
    currentTrack,
    isPlaying,
    togglePlay,
    nextTrack,
    prevTrack,
    isFullScreen,
    toggleFullScreen,
    queue,
  } = usePlayer()
  const [nextTrackTitle, setNextTrackTitle] = useState<string>('')

  useEffect(() => {
    if (currentTrack && queue.length > 0) {
      const idx = queue.findIndex((t) => t.id === currentTrack.id)
      if (idx !== -1 && idx < queue.length - 1) {
        setNextTrackTitle(queue[idx + 1].moment || queue[idx + 1].title)
      } else {
        setNextTrackTitle('Fim da Sessão')
      }
    }
  }, [currentTrack, queue])

  if (!isFullScreen) return null

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-300">
      {/* Background Image with blur */}
      {currentTrack && (
        <div
          className="absolute inset-0 opacity-10 blur-3xl bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url(${currentTrack.cover})` }}
        />
      )}

      <div className="absolute top-8 right-8 z-20">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleFullScreen}
          className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white"
        >
          <Minimize2 className="h-6 w-6" />
        </Button>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl px-8 w-full">
        <div className="mb-12">
          <h3 className="text-xl md:text-2xl text-primary font-medium tracking-widest uppercase mb-4 opacity-80">
            Momento Atual
          </h3>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight drop-shadow-2xl">
            {currentTrack?.moment ||
              currentTrack?.title ||
              'Selecione um Ritual'}
          </h1>
          {currentTrack?.moment && (
            <p className="text-2xl text-muted-foreground mt-4 font-light">
              {currentTrack.title}
            </p>
          )}
        </div>

        {/* Big Controls */}
        <div className="flex items-center gap-12 mb-16">
          <Button
            variant="outline"
            size="icon"
            className="h-20 w-20 rounded-full border-white/10 bg-transparent hover:bg-white/10 hover:scale-105 transition-transform"
            onClick={prevTrack}
          >
            <SkipBack className="h-10 w-10 text-white" />
          </Button>

          <Button
            className="h-32 w-32 rounded-full bg-primary hover:bg-primary/90 shadow-[0_0_40px_rgba(30,215,96,0.4)] transition-all hover:scale-105"
            onClick={togglePlay}
          >
            {isPlaying ? (
              <Pause className="h-14 w-14 fill-primary-foreground text-primary-foreground" />
            ) : (
              <Play className="h-14 w-14 fill-primary-foreground text-primary-foreground translate-x-1" />
            )}
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="h-20 w-20 rounded-full border-white/10 bg-transparent hover:bg-white/10 hover:scale-105 transition-transform"
            onClick={nextTrack}
          >
            <SkipForward className="h-10 w-10 text-white" />
          </Button>
        </div>

        {/* Next Moment */}
        <div className="bg-white/5 rounded-2xl p-8 w-full max-w-2xl border border-white/10">
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            A Seguir
          </h4>
          <p className="text-2xl md:text-3xl text-white font-medium">
            {nextTrackTitle}
          </p>
        </div>
      </div>
    </div>
  )
}
