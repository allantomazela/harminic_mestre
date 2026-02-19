import { useState } from 'react'
import { ALL_TRACKS, Track } from '@/lib/mock-data'
import { TrackList } from '@/components/TrackList'
import { Input } from '@/components/ui/input'
import { Search as SearchIcon } from 'lucide-react'

export default function Search() {
  const [query, setQuery] = useState('')

  const filteredTracks = query
    ? ALL_TRACKS.filter(
        (t) =>
          t.title.toLowerCase().includes(query.toLowerCase()) ||
          t.artist.toLowerCase().includes(query.toLowerCase()) ||
          t.moment?.toLowerCase().includes(query.toLowerCase()),
      )
    : []

  const topResult = filteredTracks.length > 0 ? filteredTracks[0] : null

  return (
    <div className="p-6 md:p-8 pb-32">
      <div className="md:hidden relative mb-6">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="O que você quer ouvir?"
          className="pl-10 h-12 rounded bg-card border-transparent text-white placeholder:text-muted-foreground focus:ring-primary"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {!query ? (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white">
            Navegar por todas as seções
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              'Rituais',
              'Grau 1',
              'Grau 2',
              'Grau 3',
              'Banquetes',
              'Iniciação',
              'Fúnebre',
              'Instalação',
            ].map((tag, i) => (
              <div
                key={tag}
                className="aspect-video rounded-md p-4 font-bold text-xl text-white relative overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform"
                style={{
                  backgroundColor: `hsl(${141}, ${70 - i * 5}%, ${20 + i * 5}%)`,
                }} // Green variations
              >
                {tag}
                <div className="absolute -bottom-2 -right-4 bg-black/20 h-20 w-20 rounded-full blur-xl transform rotate-12" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8">
          {/* Top Result */}
          {topResult && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">
                Melhor resultado
              </h2>
              <div className="bg-card p-6 rounded-lg hover:bg-white/10 transition-colors group cursor-pointer">
                <img
                  src={topResult.cover}
                  alt={topResult.title}
                  className="h-24 w-24 rounded shadow-lg mb-4"
                />
                <h3 className="text-3xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                  {topResult.title}
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
                  <span className="bg-white/10 px-2 py-0.5 rounded-full text-white text-xs uppercase tracking-wide">
                    Música
                  </span>
                  <span>{topResult.artist}</span>
                </div>
              </div>
            </div>
          )}

          {/* Songs List */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Músicas</h2>
            <TrackList tracks={filteredTracks.slice(0, 10)} showAlbum={true} />
          </div>
        </div>
      )}
    </div>
  )
}
