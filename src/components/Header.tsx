import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  User,
  Search as SearchIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useLocation } from 'react-router-dom'
import { Input } from '@/components/ui/input'

export function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const isSearchPage = location.pathname === '/search'

  return (
    <header className="h-16 flex items-center justify-between px-6 sticky top-0 z-10 bg-background/50 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-black/20 hover:bg-black/40 text-white h-8 w-8"
            onClick={() => navigate(-1)}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-black/20 hover:bg-black/40 text-white h-8 w-8"
            onClick={() => navigate(1)}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {isSearchPage && (
          <div className="relative w-[360px] ml-4">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="O que você quer ouvir?"
              className="pl-10 h-10 rounded-full bg-white/10 border-transparent text-white placeholder:text-muted-foreground focus-visible:ring-offset-0 focus-visible:bg-white/15"
            />
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          className="rounded-full h-8 px-3 py-1 bg-black/40 hover:bg-black/60 hover:scale-105 transition-all text-sm font-medium text-white border border-white/5"
        >
          <User className="h-4 w-4 mr-2" />
          Ir.'. Mestre de Harmonia
        </Button>
        <Avatar className="h-9 w-9 border-2 border-primary/20">
          <AvatarImage src="https://img.usecurling.com/ppl/thumbnail?gender=male&seed=33" />
          <AvatarFallback>MH</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
