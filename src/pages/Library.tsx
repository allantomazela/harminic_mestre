import { useState, useRef } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ALL_TRACKS } from '@/lib/mock-data'
import { TrackList } from '@/components/TrackList'
import {
  Library as LibraryIcon,
  Disc,
  FolderDown,
  Upload,
  Download,
  ListMusic,
} from 'lucide-react'
import { useLibrary } from '@/contexts/LibraryContext'
import { Button } from '@/components/ui/button'
import { CreatePlaylistDialog } from '@/components/CreatePlaylistDialog'
import { useNavigate } from 'react-router-dom'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export default function Library() {
  const { localTracks, playlists, exportPlaylists, importPlaylists } =
    useLibrary()
  const navigate = useNavigate()
  const importInputRef = useRef<HTMLInputElement>(null)

  const moments = [
    { id: 'Abertura', label: 'Abertura' },
    { id: 'Entrada', label: 'Entrada' },
    { id: 'Circulação', label: 'Circulação' },
    { id: 'Encerramento', label: 'Encerramento' },
    { id: 'Geral', label: 'Geral' },
  ]

  const handleImportClick = () => {
    importInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      importPlaylists(e.target.files[0])
    }
    // Reset
    if (importInputRef.current) importInputRef.current.value = ''
  }

  return (
    <div className="p-6 md:p-8 pb-32">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <LibraryIcon className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold text-white">Sua Biblioteca</h1>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="border-white/20 text-white">
                <Download className="mr-2 h-4 w-4" />
                Backup / Restaurar
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="bg-zinc-900 border-zinc-800 text-white"
            >
              <DropdownMenuItem
                onClick={exportPlaylists}
                className="cursor-pointer focus:bg-zinc-800"
              >
                <Upload className="mr-2 h-4 w-4" />
                Exportar Playlists
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleImportClick}
                className="cursor-pointer focus:bg-zinc-800"
              >
                <Download className="mr-2 h-4 w-4" />
                Importar Playlists
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <input
            type="file"
            ref={importInputRef}
            className="hidden"
            accept=".json"
            onChange={handleFileChange}
          />
        </div>
      </div>

      <Tabs defaultValue="local" className="space-y-6">
        <TabsList className="bg-white/5 border border-white/5 text-white">
          <TabsTrigger
            value="local"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Locais ({localTracks.length})
          </TabsTrigger>
          <TabsTrigger
            value="playlists"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Playlists
          </TabsTrigger>
          <TabsTrigger
            value="songs"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Todas as Músicas
          </TabsTrigger>
          <TabsTrigger
            value="albums"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            Álbuns
          </TabsTrigger>
        </TabsList>

        <TabsContent value="local" className="space-y-6">
          {localTracks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 bg-card rounded-lg border border-border border-dashed">
              <FolderDown className="h-16 w-16 mb-4 text-primary opacity-50" />
              <h3 className="text-xl font-bold text-white mb-2">
                Sua biblioteca local está vazia
              </h3>
              <p className="text-muted-foreground max-w-md text-center">
                Importe músicas do seu computador para usar offline durante as
                sessões. Use o botão "Importar Música" no menu lateral.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {moments.map((moment) => {
                const tracksInMoment = localTracks.filter(
                  (t) => t.moment === moment.id,
                )
                if (tracksInMoment.length === 0) return null

                return (
                  <section key={moment.id} className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="h-6 w-1 bg-primary rounded-full" />
                      <h2 className="text-xl font-bold text-white">
                        {moment.label}
                      </h2>
                      <span className="text-sm text-muted-foreground ml-2">
                        ({tracksInMoment.length})
                      </span>
                    </div>
                    <TrackList
                      tracks={tracksInMoment}
                      contextTracks={localTracks}
                      showAlbum={false}
                    />
                  </section>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="playlists" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">Suas Playlists</h2>
            <CreatePlaylistDialog />
          </div>

          {playlists.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 bg-card rounded-lg border border-zinc-800 border-dashed">
              <ListMusic className="h-16 w-16 mb-4 text-zinc-600" />
              <h3 className="text-lg font-bold text-white mb-2">
                Nenhuma playlist criada
              </h3>
              <p className="text-muted-foreground mb-6">
                Crie playlists para organizar os rituais e sessões.
              </p>
              <CreatePlaylistDialog />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              <div className="bg-gradient-to-br from-primary/80 to-primary/40 p-6 rounded-md flex flex-col justify-end min-h-[200px] cursor-pointer hover:scale-[1.02] transition-transform">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Músicas Curtidas
                </h3>
                <p className="text-white/80 font-medium">0 músicas</p>
              </div>
              {playlists.map((pl) => (
                <div
                  key={pl.id}
                  className="bg-card p-4 rounded-md hover:bg-white/10 transition-colors cursor-pointer group border border-transparent hover:border-white/10"
                  onClick={() => navigate(`/playlist/${pl.id}`)}
                >
                  <div className="aspect-square bg-zinc-800 rounded-md mb-4 overflow-hidden shadow-lg flex items-center justify-center">
                    <ListMusic className="h-12 w-12 text-zinc-600 group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-bold text-white truncate group-hover:text-primary transition-colors">
                    {pl.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {pl.description || 'Sem descrição'}
                  </p>
                  <p className="text-xs text-zinc-500 mt-2">
                    {pl.trackIds.length} músicas
                  </p>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="songs">
          <TrackList tracks={ALL_TRACKS} />
        </TabsContent>

        <TabsContent value="albums">
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <Disc className="h-16 w-16 mb-4 opacity-50" />
            <p>Nenhum álbum salvo na biblioteca.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
