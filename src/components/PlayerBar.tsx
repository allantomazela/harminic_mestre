import { usePlayer } from '@/contexts/PlayerContext'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  ListMusic,
  Maximize2,
} from 'lucide-react'
import { formatTime } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

export function PlayerBar() {
  const {
    currentTrack,
    isPlaying,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    currentTime,
    duration,
    volume,
    setVolume,
    toggleFullScreen,
  } = usePlayer()

  const progress = duration ? (currentTime / duration) * 100 : 0

  const handleSeek = (value: number[]) => {
    const newTime = (value[0] / 100) * duration
    seek(newTime)
  }

  const handleVolume = (value: number[]) => {
    setVolume(value[0])
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[90px] bg-card border-t border-border px-4 flex items-center justify-between z-50">
      {/* Track Info */}
      <div className="flex items-center gap-4 w-[30%] min-w-[200px]">
        {currentTrack ? (
          <>
            <img
              src={currentTrack.cover}
              alt={currentTrack.title}
              className="h-14 w-14 rounded shadow-md object-cover"
            />
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold text-white truncate hover:underline cursor-pointer hover:text-primary transition-colors">
                {currentTrack.title}
              </span>
              <span className="text-xs text-muted-foreground truncate hover:text-white cursor-pointer transition-colors">
                {currentTrack.artist} • {currentTrack.moment}
              </span>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 bg-white/5 rounded animate-pulse" />
            <div className="space-y-2">
              <div className="h-4 w-24 bg-white/5 rounded animate-pulse" />
              <div className="h-3 w-16 bg-white/5 rounded animate-pulse" />
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-2 w-[40%] max-w-[722px]">
        <div className="flex items-center gap-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-white h-8 w-8 hover:scale-110 transition-transform"
              >
                <Shuffle className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Ordem Aleatória</TooltipContent>
          </Tooltip>

          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-white hover:scale-110 transition-transform"
            onClick={prevTrack}
            disabled={!currentTrack}
          >
            <SkipBack className="h-5 w-5 fill-current" />
          </Button>

          <Button
            size="icon"
            className="h-8 w-8 rounded-full bg-primary text-primary-foreground hover:scale-105 transition-transform hover:bg-primary/90 shadow-md"
            onClick={togglePlay}
            disabled={!currentTrack}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current translate-x-0.5" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-white hover:scale-110 transition-transform"
            onClick={nextTrack}
            disabled={!currentTrack}
          >
            <SkipForward className="h-5 w-5 fill-current" />
          </Button>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-white h-8 w-8 hover:scale-110 transition-transform"
              >
                <Repeat className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Repetir</TooltipContent>
          </Tooltip>
        </div>

        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-muted-foreground w-10 text-right font-variant-numeric tabular-nums">
            {formatTime(currentTime)}
          </span>
          <Slider
            value={[progress]}
            max={100}
            step={0.1}
            onValueChange={handleSeek}
            className="cursor-pointer group"
          />
          <span className="text-xs text-muted-foreground w-10 text-left font-variant-numeric tabular-nums">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Extra Controls */}
      <div className="flex items-center justify-end gap-3 w-[30%] min-w-[200px]">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-white h-8 w-8"
              onClick={() => {}}
            >
              <ListMusic className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Fila de Reprodução</TooltipContent>
        </Tooltip>

        <div className="flex items-center gap-2 w-32 group">
          <Volume2 className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
          <Slider
            value={[volume]}
            max={1}
            step={0.01}
            onValueChange={handleVolume}
            className="cursor-pointer"
          />
        </div>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-white h-8 w-8 ml-2 hover:scale-110 transition-transform"
              onClick={toggleFullScreen}
            >
              <Maximize2 className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Modo Ritual (Tela Cheia)</TooltipContent>
        </Tooltip>
      </div>
    </div>
  )
}
