import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MOCK_PLAYLISTS, ALL_TRACKS } from '@/lib/mock-data'
import { TrackList } from '@/components/TrackList'
import { Music2, Library as LibraryIcon, Disc } from 'lucide-react'

export default function Library() {
  return (
    <div className="p-6 md:p-8 pb-32">
      <div className="flex items-center gap-3 mb-8">
        <LibraryIcon className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold text-white">Sua Biblioteca</h1>
      </div>

      <Tabs defaultValue="playlists" className="space-y-6">
        <TabsList className="bg-white/5 border border-white/5 text-white">
          <TabsTrigger
            value="playlists"
            className="data-[state=active]:bg-primary data-[state=active]:text-black"
          >
            Playlists
          </TabsTrigger>
          <TabsTrigger
            value="songs"
            className="data-[state=active]:bg-primary data-[state=active]:text-black"
          >
            Músicas
          </TabsTrigger>
          <TabsTrigger
            value="albums"
            className="data-[state=active]:bg-primary data-[state=active]:text-black"
          >
            Álbuns
          </TabsTrigger>
        </TabsList>

        <TabsContent value="playlists" className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            <div className="bg-gradient-to-br from-primary/80 to-primary/40 p-6 rounded-md flex flex-col justify-end min-h-[200px] cursor-pointer hover:scale-[1.02] transition-transform">
              <h3 className="text-2xl font-bold text-white mb-2">
                Músicas Curtidas
              </h3>
              <p className="text-white/80 font-medium">12 músicas</p>
            </div>
            {MOCK_PLAYLISTS.map((pl) => (
              <div
                key={pl.id}
                className="bg-[#181818] p-4 rounded-md hover:bg-[#282828] transition-colors cursor-pointer group"
              >
                <div className="aspect-square bg-zinc-800 rounded-md mb-4 overflow-hidden shadow-lg">
                  <img
                    src={pl.cover}
                    alt={pl.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-bold text-white truncate">{pl.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {pl.description}
                </p>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="songs">
          <TrackList tracks={ALL_TRACKS} />
        </TabsContent>

        <TabsContent value="albums">
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <Disc className="h-16 w-16 mb-4 opacity-50" />
            <p>Nenhum álbum salvo na biblioteca local.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
