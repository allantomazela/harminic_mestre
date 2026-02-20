import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Track } from '@/lib/mock-data'
import { useLibrary } from '@/contexts/LibraryContext'
import { Pencil, Save, Music, Mic, Disc, Clock } from 'lucide-react'

interface EditTrackDialogProps {
  track: Track | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EditTrackDialog({
  track,
  open,
  onOpenChange,
}: EditTrackDialogProps) {
  const { updateTrack } = useLibrary()
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    album: '',
    moment: 'Geral',
  })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (track) {
      setFormData({
        title: track.title,
        artist: track.artist,
        album: track.album,
        moment: track.moment || 'Geral',
      })
    }
  }, [track, open])

  const handleSave = async () => {
    if (!track) return

    setIsSaving(true)
    try {
      await updateTrack(track.id, formData)
      onOpenChange(false)
    } catch (error) {
      // Error handled in context
    } finally {
      setIsSaving(false)
    }
  }

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (!track) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-lg max-h-[85vh] flex flex-col p-0 gap-0 bg-background border-zinc-800 text-foreground overflow-hidden sm:rounded-xl">
        <DialogHeader className="p-6 border-b border-zinc-800 bg-background z-20 shrink-0">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
              <Pencil className="h-5 w-5 text-primary" />
            </div>
            <div className="text-left">
              <DialogTitle className="text-xl font-bold tracking-tight text-white">
                Editar Música
              </DialogTitle>
              <DialogDescription className="text-zinc-400 mt-0.5">
                Atualize as informações da música.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="flex-1 w-full bg-background/50 min-h-0">
          <div className="p-6 space-y-5">
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                <Music className="h-3.5 w-3.5" />
                Título
              </Label>
              <Input
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                className="bg-zinc-900/50 border-zinc-800 focus:border-primary/50 focus:ring-primary/20"
                placeholder="Nome da música"
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                <Mic className="h-3.5 w-3.5" />
                Artista
              </Label>
              <Input
                value={formData.artist}
                onChange={(e) => handleChange('artist', e.target.value)}
                className="bg-zinc-900/50 border-zinc-800 focus:border-primary/50 focus:ring-primary/20"
                placeholder="Nome do artista"
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                <Disc className="h-3.5 w-3.5" />
                Álbum
              </Label>
              <Input
                value={formData.album}
                onChange={(e) => handleChange('album', e.target.value)}
                className="bg-zinc-900/50 border-zinc-800 focus:border-primary/50 focus:ring-primary/20"
                placeholder="Nome do álbum"
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                <Clock className="h-3.5 w-3.5" />
                Momento Ritual
              </Label>
              <Select
                value={formData.moment}
                onValueChange={(val) => handleChange('moment', val)}
              >
                <SelectTrigger className="bg-zinc-900/50 border-zinc-800 focus:border-primary/50 focus:ring-primary/20">
                  <SelectValue placeholder="Selecione o momento" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-950 border-zinc-800">
                  <SelectItem value="Geral">Geral</SelectItem>
                  <SelectItem value="Abertura">Abertura</SelectItem>
                  <SelectItem value="Entrada">Entrada</SelectItem>
                  <SelectItem value="Circulação">Circulação</SelectItem>
                  <SelectItem value="Encerramento">Encerramento</SelectItem>
                  <SelectItem value="Banquete">Banquete</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className="p-6 border-t border-zinc-800 bg-background z-20 shrink-0 gap-3 sm:gap-0">
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            disabled={isSaving}
            className="text-zinc-400 hover:text-white hover:bg-zinc-900 w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-primary text-black hover:bg-primary/90 font-semibold shadow-[0_0_15px_rgba(34,197,94,0.15)] w-full sm:w-auto ml-0 sm:ml-2"
          >
            {isSaving ? (
              <span className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                Salvando...
              </span>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Salvar Alterações
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
