import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useLibrary } from '@/contexts/LibraryContext'
import { Upload, Music, X, Plus } from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

interface ImportItem {
  file: File
  moment: string
  artist: string
}

export function ImportWizard() {
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<ImportItem[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { importTracks } = useLibrary()
  const [isImporting, setIsImporting] = useState(false)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newItems = Array.from(e.target.files).map((file) => ({
        file,
        moment: 'Geral',
        artist: 'Orquestra Local',
      }))
      setItems((prev) => [...prev, ...newItems])
    }
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleRemove = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index))
  }

  const updateItem = (
    index: number,
    field: keyof ImportItem,
    value: string,
  ) => {
    setItems((prev) => {
      const newItems = [...prev]
      newItems[index] = { ...newItems[index], [field]: value }
      return newItems
    })
  }

  const handleImport = async () => {
    if (items.length === 0) return

    setIsImporting(true)
    const files = items.map((i) => i.file)
    const metadata = items.map((i) => ({ moment: i.moment, artist: i.artist }))

    await importTracks(files, metadata)

    setIsImporting(false)
    setItems([])
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 px-3 text-muted-foreground hover:text-white"
        >
          <Upload className="h-5 w-5" />
          Importar Música
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-card border-border text-white">
        <DialogHeader>
          <DialogTitle>Importar Músicas Locais</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Selecione arquivos de áudio do seu computador para adicionar à
            biblioteca.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div
            className="border-2 border-dashed border-white/10 rounded-lg p-8 text-center hover:bg-white/5 transition-colors cursor-pointer group"
            onClick={() => fileInputRef.current?.click()}
          >
            <Input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              multiple
              className="hidden"
              onChange={handleFileSelect}
            />
            <div className="flex flex-col items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/40 transition-colors">
                <Plus className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm font-medium">
                Clique para selecionar arquivos
              </p>
              <p className="text-xs text-muted-foreground">
                MP3, WAV, OGG suportados
              </p>
            </div>
          </div>

          {items.length > 0 && (
            <ScrollArea className="h-[300px] pr-4">
              <div className="space-y-3">
                {items.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 rounded p-3 flex items-start gap-3 group"
                  >
                    <div className="h-10 w-10 rounded bg-zinc-800 flex items-center justify-center shrink-0">
                      <Music className="h-5 w-5 text-muted-foreground" />
                    </div>

                    <div className="flex-1 space-y-2 min-w-0">
                      <div className="flex items-center justify-between">
                        <p
                          className="text-sm font-medium truncate pr-2"
                          title={item.file.name}
                        >
                          {item.file.name}
                        </p>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-muted-foreground hover:text-red-400"
                          onClick={() => handleRemove(idx)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <Label className="text-[10px] text-muted-foreground uppercase">
                            Artista
                          </Label>
                          <Input
                            value={item.artist}
                            onChange={(e) =>
                              updateItem(idx, 'artist', e.target.value)
                            }
                            className="h-7 text-xs bg-black/20 border-transparent focus-visible:bg-black/40"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-[10px] text-muted-foreground uppercase">
                            Momento
                          </Label>
                          <Select
                            value={item.moment}
                            onValueChange={(val) =>
                              updateItem(idx, 'moment', val)
                            }
                          >
                            <SelectTrigger className="h-7 text-xs bg-black/20 border-transparent focus:bg-black/40">
                              <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent className="bg-card border-border text-white">
                              <SelectItem value="Geral">Geral</SelectItem>
                              <SelectItem value="Abertura">Abertura</SelectItem>
                              <SelectItem value="Entrada">Entrada</SelectItem>
                              <SelectItem value="Circulação">
                                Circulação
                              </SelectItem>
                              <SelectItem value="Encerramento">
                                Encerramento
                              </SelectItem>
                              <SelectItem value="Banquete">Banquete</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            className="border-white/10 text-white hover:bg-white/10 hover:text-white"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleImport}
            disabled={items.length === 0 || isImporting}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isImporting ? 'Importando...' : `Importar ${items.length} músicas`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
