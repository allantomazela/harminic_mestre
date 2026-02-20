import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useLibrary } from '@/contexts/LibraryContext'
import { PlusCircle, ListMusic } from 'lucide-react'

interface CreatePlaylistDialogProps {
  children?: React.ReactNode
  triggerClassName?: string
}

export function CreatePlaylistDialog({
  children,
  triggerClassName,
}: CreatePlaylistDialogProps) {
  const { createPlaylist } = useLibrary()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleCreate = async () => {
    if (!name.trim()) return

    setIsLoading(true)
    try {
      await createPlaylist(name, description)
      setOpen(false)
      setName('')
      setDescription('')
    } catch (error) {
      // Error handled in context
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button
            variant="ghost"
            className={triggerClassName}
            onClick={() => setOpen(true)}
          >
            <PlusCircle className="mr-2 h-4 w-4" />
            Nova Playlist
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-card border-zinc-800 text-white">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
              <ListMusic className="h-5 w-5 text-primary" />
            </div>
            <DialogTitle>Nova Playlist</DialogTitle>
          </div>
          <DialogDescription className="text-muted-foreground">
            Crie uma coleção de músicas para seus rituais.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name" className="text-white">
              Nome
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Sessão Especial"
              className="bg-zinc-900 border-zinc-800 focus:border-primary/50"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description" className="text-white">
              Descrição (Opcional)
            </Label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: Músicas para iniciação"
              className="bg-zinc-900 border-zinc-800 focus:border-primary/50"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="ghost"
            onClick={() => setOpen(false)}
            className="text-muted-foreground hover:text-white"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleCreate}
            disabled={!name.trim() || isLoading}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isLoading ? 'Criando...' : 'Criar Playlist'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
