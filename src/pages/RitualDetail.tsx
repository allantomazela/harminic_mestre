import { useParams } from 'react-router-dom'
import { MOCK_RITUALS, formatTime } from '@/lib/mock-data'
import { TrackList } from '@/components/TrackList'
import { Button } from '@/components/ui/button'
import { Play, Shuffle, Clock, Calendar, Upload } from 'lucide-react'
import { usePlayer } from '@/contexts/PlayerContext'
import { useToast } from '@/hooks/use-toast'
import { ImportWizard } from '@/components/ImportWizard'

export default function RitualDetail() {
  const { id } = useParams()
  const ritual = MOCK_RITUALS.find((r) => r.id === id)
  const { playTrack } = usePlayer()
  const { toast } = useToast()

  if (!ritual) {
    return (
      <div className="p-8 text-center text-white">Ritual não encontrado.</div>
    )
  }

  const handlePlayAll = () => {
    if (ritual.tracks.length > 0) {
      playTrack(ritual.tracks[0], ritual.tracks)
      toast({
        title: 'Iniciando Ritual',
        description: `Reproduzindo ${ritual.title}`,
      })
    }
  }

  const handleShuffle = () => {
    const shuffled = [...ritual.tracks].sort(() => Math.random() - 0.5)
    if (shuffled.length > 0) {
      playTrack(shuffled[0], shuffled)
      toast({
        title: 'Modo Aleatório',
        description: `Reproduzindo ${ritual.title} em ordem aleatória`,
      })
    }
  }

  return (
    <div className="pb-32">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-zinc-800 to-background p-6 md:p-8 flex flex-col md:flex-row items-end gap-6 h-[300px] md:h-[340px]">
        <div className="h-[192px] w-[192px] md:h-[232px] md:w-[232px] shadow-2xl shrink-0">
          <img
            src={ritual.cover}
            alt={ritual.title}
            className="w-full h-full object-cover rounded-md"
          />
        </div>
        <div className="flex flex-col gap-3 w-full">
          <span className="uppercase text-xs font-bold tracking-wider text-white/90">
            Ritual Maçônico
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tighter shadow-sm">
            {ritual.title}
          </h1>
          <p className="text-white/70 text-sm md:text-base max-w-2xl font-medium mt-2">
            {ritual.description}
          </p>

          <div className="flex items-center gap-4 text-xs md:text-sm text-white/70 mt-auto pt-2">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" /> Rito Escocês
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" /> {formatTime(ritual.totalDuration)}{' '}
              aprox.
            </span>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="px-6 md:px-8 py-6 flex items-center gap-4">
        <Button
          size="icon"
          className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:scale-105 transition-all"
          onClick={handlePlayAll}
        >
          <Play className="h-7 w-7 fill-current" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10 text-muted-foreground hover:text-white"
          onClick={handleShuffle}
        >
          <Shuffle className="h-6 w-6" />
        </Button>
        <ImportWizard>
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 text-muted-foreground hover:text-white"
          >
            <Upload className="h-6 w-6" />
          </Button>
        </ImportWizard>
      </div>

      {/* Track List */}
      <div className="px-6 md:px-8">
        <TrackList
          tracks={ritual.tracks}
          contextTracks={ritual.tracks}
          showAlbum={false}
        />
      </div>
    </div>
  )
}
