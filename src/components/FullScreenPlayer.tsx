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
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-300">
      {/* Background Image with blur */}
      {currentTrack && (
        <div
          className="absolute inset-0 opacity-20 blur-3xl bg-cover bg-center pointer-events-none"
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

      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl px-8 w-full h-full justify-center">
        <div className="flex-1 flex flex-col justify-center items-center w-full">
          {/* Moment Label */}
          <h3 className="text-xl md:text-3xl text-primary font-bold tracking-[0.2em] uppercase mb-8 opacity-90 animate-fade-in-down">
            {currentTrack?.moment || 'Reproduzindo Agora'}
          </h3>

          {/* Main Title / Quote */}
          {currentTrack?.quote ? (
            <div className="max-w-4xl space-y-8 animate-fade-in-up">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight drop-shadow-2xl">
                "{currentTrack.quote}"
              </h1>
              <p className="text-2xl text-muted-foreground font-light italic">
                — {currentTrack.title}
              </p>
            </div>
          ) : (
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight drop-shadow-2xl animate-fade-in-up">
              {currentTrack?.title || 'Selecione um Ritual'}
            </h1>
          )}

          {/* Artist Info if no quote */}
          {!currentTrack?.quote && currentTrack?.moment && (
            <p className="text-3xl text-muted-foreground mt-6 font-light animate-fade-in-up delay-100">
              {currentTrack.artist}
            </p>
          )}
        </div>

        {/* Big Controls */}
        <div className="flex items-center gap-16 mb-20 scale-125">
          <Button
            variant="outline"
            size="icon"
            className="h-20 w-20 rounded-full border-white/20 bg-transparent hover:bg-white/10 hover:scale-105 transition-transform"
            onClick={prevTrack}
          >
            <SkipBack className="h-10 w-10 text-white" />
          </Button>

          <Button
            className="h-32 w-32 rounded-full bg-primary hover:bg-primary/90 shadow-[0_0_50px_rgba(30,215,96,0.5)] transition-all hover:scale-105"
            onClick={togglePlay}
          >
            {isPlaying ? (
              <Pause className="h-16 w-16 fill-primary-foreground text-primary-foreground" />
            ) : (
              <Play className="h-16 w-16 fill-primary-foreground text-primary-foreground" />
            )}
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="h-20 w-20 rounded-full border-white/20 bg-transparent hover:bg-white/10 hover:scale-105 transition-transform"
            onClick={nextTrack}
          >
            <SkipForward className="h-10 w-10 text-white" />
          </Button>
        </div>

        {/* Footer Info */}
        <div className="absolute bottom-12 left-0 right-0 flex justify-center">
          <div className="bg-zinc-900/80 backdrop-blur-md px-8 py-4 rounded-full border border-white/10">
            <span className="text-zinc-400 uppercase text-sm tracking-wider font-semibold mr-3">
              A SEGUIR
            </span>
            <span className="text-white text-lg font-bold">
              {nextTrackTitle}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
