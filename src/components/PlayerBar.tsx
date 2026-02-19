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
  Repeat1,
  Volume2,
  Volume1,
  VolumeX,
  ListMusic,
  Maximize2,
  Mic2,
  MonitorSpeaker,
  CirclePlus,
  CircleMinus,
} from 'lucide-react'
import { formatTime } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { toast } from 'sonner'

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
    isShuffle,
    repeatMode,
    toggleShuffle,
    toggleRepeat,
    addToQueue,
  } = usePlayer()

  const progress = duration ? (currentTime / duration) * 100 : 0

  const handleSeek = (value: number[]) => {
    const newTime = (value[0] / 100) * duration
    seek(newTime)
  }

  const handleVolume = (value: number[]) => {
    setVolume(value[0])
  }

  const iconBaseClass =
    'text-primary transition-all duration-200 hover:brightness-125 hover:text-primary'

  const getVolumeIcon = () => {
    const className = cn('h-5 w-5', iconBaseClass)
    if (volume === 0) return <VolumeX className={className} />
    if (volume < 0.5) return <Volume1 className={className} />
    return <Volume2 className={className} />
  }

  const handleAddToLibrary = () => {
    if (currentTrack) {
      toast.success('Adicionado à Biblioteca')
    }
  }

  const handleRemoveFromLibrary = () => {
    if (currentTrack) {
      toast.info('Removido da Biblioteca')
    }
  }

  const handleFeatureNotImplemented = (feature: string) => {
    toast(feature, {
      description: 'Esta funcionalidade será implementada em breve.',
    })
  }

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-[90px] bg-black border-t border-white/10 px-4 flex items-center justify-between z-50 select-none">
      {/* LEFT: Track Info */}
      <div className="flex items-center gap-4 w-[30%] min-w-[200px]">
        {currentTrack ? (
          <>
            <div className="relative group shrink-0">
              <img
                src={currentTrack.cover}
                alt={currentTrack.title}
                className="h-14 w-14 rounded shadow-lg object-cover bg-neutral-800"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors rounded" />
            </div>
            <div className="flex flex-col justify-center overflow-hidden mr-2">
              <span className="text-sm font-semibold text-white truncate hover:underline cursor-pointer transition-colors">
                {currentTrack.title}
              </span>
              <span className="text-xs text-neutral-400 truncate hover:text-white cursor-pointer transition-colors flex items-center gap-1">
                {currentTrack.type === 'loop' ? 'Loop' : 'Videoclipe'}
                <span className="text-primary mx-0.5">•</span>
                {currentTrack.artist}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={handleRemoveFromLibrary}
                    className={cn('hover:scale-110', iconBaseClass)}
                  >
                    <CircleMinus className="h-4 w-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Remover</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={handleAddToLibrary}
                    className={cn('hover:scale-110', iconBaseClass)}
                  >
                    <CirclePlus className="h-4 w-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Adicionar</TooltipContent>
              </Tooltip>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-4 opacity-50">
            <div className="h-14 w-14 bg-white/10 rounded animate-pulse" />
            <div className="space-y-2">
              <div className="h-4 w-32 bg-white/10 rounded animate-pulse" />
              <div className="h-3 w-20 bg-white/10 rounded animate-pulse" />
            </div>
          </div>
        )}
      </div>

      {/* CENTER: Playback Controls */}
      <div className="flex flex-col items-center justify-center gap-2 w-[40%] max-w-[722px]">
        {/* Buttons Row */}
        <div className="flex items-center gap-6">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  'h-8 w-8 transition-all duration-200 relative hover:bg-transparent',
                  iconBaseClass,
                )}
                onClick={toggleShuffle}
              >
                <Shuffle className="h-4 w-4" />
                {isShuffle && (
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary shadow-[0_0_4px_theme(colors.primary.DEFAULT)]" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>Ordem Aleatória</TooltipContent>
          </Tooltip>

          <Button
            variant="ghost"
            size="icon"
            className={cn(
              'hover:bg-transparent hover:scale-105',
              iconBaseClass,
            )}
            onClick={prevTrack}
            disabled={!currentTrack}
          >
            <SkipBack className="h-5 w-5 fill-current" />
          </Button>

          <Button
            size="icon"
            className={cn(
              'h-10 w-10 rounded-full bg-transparent border border-primary hover:bg-primary/10 shadow-[0_0_10px_rgba(50,205,50,0.2)] hover:shadow-[0_0_20px_rgba(50,205,50,0.4)] flex items-center justify-center p-0 transition-all hover:scale-105',
              iconBaseClass,
            )}
            onClick={togglePlay}
            disabled={!currentTrack}
          >
            {isPlaying ? (
              <Pause className="h-5 w-5 fill-current" />
            ) : (
              <Play className="h-5 w-5 fill-current translate-x-0.5" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className={cn(
              'hover:bg-transparent hover:scale-105',
              iconBaseClass,
            )}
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
                className={cn(
                  'h-8 w-8 transition-all duration-200 relative hover:bg-transparent',
                  iconBaseClass,
                )}
                onClick={toggleRepeat}
              >
                {repeatMode === 'one' ? (
                  <Repeat1 className="h-4 w-4" />
                ) : (
                  <Repeat className="h-4 w-4" />
                )}
                {repeatMode !== 'none' && (
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary shadow-[0_0_4px_theme(colors.primary.DEFAULT)]" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {repeatMode === 'none' && 'Não Repetir'}
              {repeatMode === 'all' && 'Repetir Tudo'}
              {repeatMode === 'one' && 'Repetir Música'}
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Progress Bar Row */}
        <div className="flex items-center gap-2 w-full group px-2">
          <span className="text-xs text-neutral-400 min-w-[35px] text-right font-variant-numeric tabular-nums">
            {formatTime(currentTime)}
          </span>
          <div className="flex-1 h-full flex items-center">
            <Slider
              value={[progress]}
              max={100}
              step={0.1}
              onValueChange={handleSeek}
              className="cursor-pointer w-full"
            />
          </div>
          <span className="text-xs text-neutral-400 min-w-[35px] text-left font-variant-numeric tabular-nums">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* RIGHT: Extra Controls */}
      <div className="flex items-center justify-end gap-3 w-[30%] min-w-[200px]">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={cn('h-8 w-8 hover:bg-transparent', iconBaseClass)}
              onClick={() => handleFeatureNotImplemented('Letras')}
            >
              <Mic2 className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Letras</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={cn('h-8 w-8 hover:bg-transparent', iconBaseClass)}
              onClick={() => handleFeatureNotImplemented('Fila de Reprodução')}
            >
              <ListMusic className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Fila de Reprodução</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={cn('h-8 w-8 hover:bg-transparent', iconBaseClass)}
              onClick={() => handleFeatureNotImplemented('Dispositivo')}
            >
              <MonitorSpeaker className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Conectar a um dispositivo</TooltipContent>
        </Tooltip>

        <div className="flex items-center gap-2 w-24 md:w-32 group">
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-transparent h-8 w-8 p-0"
            onClick={() => setVolume(volume === 0 ? 0.8 : 0)}
          >
            {getVolumeIcon()}
          </Button>
          <Slider
            value={[volume]}
            max={1}
            step={0.01}
            onValueChange={handleVolume}
            className="cursor-pointer w-full"
          />
        </div>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                'h-8 w-8 ml-1 hover:bg-transparent hover:scale-110',
                iconBaseClass,
              )}
              onClick={toggleFullScreen}
            >
              <Maximize2 className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Tela Cheia</TooltipContent>
        </Tooltip>
      </div>
    </footer>
  )
}
