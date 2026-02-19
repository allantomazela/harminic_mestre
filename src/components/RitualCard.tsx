import { Ritual } from '@/lib/mock-data'
import { Play } from 'lucide-react'
import { Button } from './ui/button'
import { useNavigate } from 'react-router-dom'
import { usePlayer } from '@/contexts/PlayerContext'

interface RitualCardProps {
  ritual: Ritual
}

export function RitualCard({ ritual }: RitualCardProps) {
  const navigate = useNavigate()
  const { playTrack } = usePlayer()

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (ritual.tracks.length > 0) {
      playTrack(ritual.tracks[0], ritual.tracks)
    }
  }

  return (
    <div
      onClick={() => navigate(`/ritual/${ritual.id}`)}
      className="group relative bg-card hover:bg-white/10 p-4 rounded-md transition-all duration-300 cursor-pointer"
    >
      <div className="relative mb-4 aspect-square shadow-lg rounded-md overflow-hidden bg-zinc-800">
        <img
          src={ritual.cover}
          alt={ritual.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-2">
          <Button
            size="icon"
            className="h-12 w-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out"
            onClick={handlePlayClick}
          >
            <Play className="h-6 w-6 fill-current translate-x-0.5" />
          </Button>
        </div>
      </div>
      <h3 className="text-base font-bold text-white truncate mb-1 group-hover:text-primary transition-colors">
        {ritual.title}
      </h3>
      <p className="text-sm text-muted-foreground line-clamp-2">
        {ritual.description}
      </p>
    </div>
  )
}
