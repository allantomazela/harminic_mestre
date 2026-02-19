import { useEffect, useState } from 'react'
import { MOCK_RITUALS, Ritual, ALL_TRACKS } from '@/lib/mock-data'
import { RitualCard } from '@/components/RitualCard'
import { TrackList } from '@/components/TrackList'

const Index = () => {
  const [greeting, setGreeting] = useState('')
  const [recentRituals, setRecentRituals] = useState<Ritual[]>([])

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting('Bom dia')
    else if (hour < 18) setGreeting('Boa tarde')
    else setGreeting('Boa noite')

    // Simulate fetching recent rituals
    setRecentRituals(MOCK_RITUALS.slice(0, 4))
  }, [])

  return (
    <div className="p-6 md:p-8 space-y-8 pb-32">
      {/* Greeting */}
      <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
        {greeting}, Ir.'. Mestre
      </h1>

      {/* Quick Access / Recent Rituals */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Rituais Recentes
          </h2>
          <button className="text-sm font-medium text-muted-foreground hover:text-primary uppercase tracking-wider transition-colors">
            Ver tudo
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {recentRituals.map((ritual) => (
            <RitualCard key={ritual.id} ritual={ritual} />
          ))}
        </div>
      </section>

      {/* Recommended for Degree */}
      <section className="bg-gradient-to-r from-primary/10 to-transparent p-6 -mx-6 md:rounded-xl md:mx-0 border-y md:border border-white/5">
        <h2 className="text-2xl font-bold text-white tracking-tight mb-4 flex items-center gap-3">
          <span className="bg-primary h-8 w-1 rounded-full block"></span>
          Recomendado para Aprendiz
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_RITUALS.filter((r) => r.degree === 'Aprendiz')
            .slice(0, 3)
            .map((ritual) => (
              <div
                key={`rec-${ritual.id}`}
                className="flex items-center gap-4 bg-card/50 hover:bg-card p-2 rounded-md transition-colors cursor-pointer group border border-transparent hover:border-white/5"
              >
                <img
                  src={ritual.cover}
                  className="h-16 w-16 rounded object-cover shadow-sm"
                  alt=""
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-white truncate group-hover:text-primary transition-colors">
                    {ritual.title}
                  </h4>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {ritual.description}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Recent Tracks */}
      <section>
        <h2 className="text-2xl font-bold text-white tracking-tight mb-4">
          Músicas Tocadas Recentemente
        </h2>
        <TrackList tracks={ALL_TRACKS.slice(0, 5)} showAlbum={false} />
      </section>
    </div>
  )
}

export default Index
