import { NavLink, useNavigate } from 'react-router-dom'
import {
  Home,
  Search,
  Library,
  PlusCircle,
  Compass,
  Scroll,
  Star,
  ListMusic,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { ImportWizard } from '@/components/ImportWizard'
import { useLibrary } from '@/contexts/LibraryContext'
import { CreatePlaylistDialog } from '@/components/CreatePlaylistDialog'

export function Sidebar() {
  const { playlists } = useLibrary()
  const navigate = useNavigate()

  return (
    <div className="w-60 flex-col fixed left-0 top-0 bottom-[90px] bg-black border-r border-border hidden md:flex z-20">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8 px-2">
          <Compass className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            Harmonia
          </h1>
        </div>

        <div className="space-y-1">
          <NavLink
            to="/"
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 text-sm font-bold rounded-md transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-white',
              )
            }
          >
            <Home className="h-5 w-5" />
            Início
          </NavLink>
          <NavLink
            to="/search"
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 text-sm font-bold rounded-md transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-white',
              )
            }
          >
            <Search className="h-5 w-5" />
            Buscar
          </NavLink>
          <NavLink
            to="/library"
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 text-sm font-bold rounded-md transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-white',
              )
            }
          >
            <Library className="h-5 w-5" />
            Sua Biblioteca
          </NavLink>
        </div>
      </div>

      <Separator className="bg-border mx-6 w-auto opacity-50" />

      <ScrollArea className="flex-1 px-6 py-4">
        <div className="space-y-4">
          <div className="px-3 py-2">
            <h2 className="mb-2 px-0 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Gerenciar
            </h2>
            <div className="space-y-1">
              <ImportWizard />
            </div>
          </div>

          <div className="px-3 py-2">
            <h2 className="mb-2 px-0 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Rituais
            </h2>
            <div className="space-y-1">
              <button className="flex items-center gap-2 w-full text-left px-0 py-1.5 text-sm font-medium text-muted-foreground hover:text-white transition-colors group">
                <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center group-hover:bg-primary/40 transition-colors">
                  <Star className="h-3 w-3 text-primary" />
                </div>
                Grau 1 - Aprendiz
              </button>
              <button className="flex items-center gap-2 w-full text-left px-0 py-1.5 text-sm font-medium text-muted-foreground hover:text-white transition-colors group">
                <div className="h-6 w-6 rounded bg-blue-900/40 flex items-center justify-center group-hover:bg-blue-900/60 transition-colors">
                  <Scroll className="h-3 w-3 text-blue-400" />
                </div>
                Grau 2 - Companheiro
              </button>
              <button className="flex items-center gap-2 w-full text-left px-0 py-1.5 text-sm font-medium text-muted-foreground hover:text-white transition-colors group">
                <div className="h-6 w-6 rounded bg-purple-900/40 flex items-center justify-center group-hover:bg-purple-900/60 transition-colors">
                  <Compass className="h-3 w-3 text-purple-400" />
                </div>
                Grau 3 - Mestre
              </button>
            </div>
          </div>

          <div className="px-3">
            <h2 className="mb-2 px-0 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Suas Playlists
            </h2>
            <div className="space-y-1">
              <CreatePlaylistDialog triggerClassName="flex items-center gap-3 w-full text-left py-2 text-sm font-medium text-muted-foreground hover:text-white transition-colors justify-start px-0" />

              {playlists.map((pl) => (
                <NavLink
                  key={pl.id}
                  to={`/playlist/${pl.id}`}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-2 w-full text-left px-0 py-1.5 text-sm font-medium transition-colors truncate',
                      isActive
                        ? 'text-white'
                        : 'text-muted-foreground hover:text-white',
                    )
                  }
                >
                  <ListMusic className="h-4 w-4 shrink-0" />
                  <span className="truncate">{pl.title}</span>
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
