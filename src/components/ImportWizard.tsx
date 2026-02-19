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
          className="w-full justify-start gap-3 px-3 text-muted-foreground hover:text-white hover:bg-white/5 transition-colors group"
        >
          <Upload className="h-5 w-5 group-hover:text-primary transition-colors" />
          Importar Música
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-black border-zinc-800 text-white [&>button]:text-zinc-500 [&>button:hover]:text-primary shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold tracking-tight">
            Importar Músicas Locais
          </DialogTitle>
          <DialogDescription className="text-zinc-400">
            Selecione arquivos de áudio do seu computador para adicionar à
            biblioteca.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div
            className="border-2 border-dashed border-zinc-800 rounded-xl p-8 text-center hover:bg-zinc-900/40 hover:border-primary/50 transition-all duration-300 cursor-pointer group"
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
            <div className="flex flex-col items-center gap-3">
              <div className="h-14 w-14 rounded-full bg-zinc-900 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300 shadow-inner">
                <Plus className="h-7 w-7 text-primary group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-white group-hover:text-primary transition-colors">
                  Clique para selecionar arquivos
                </p>
                <p className="text-xs text-zinc-500">
                  MP3, WAV, OGG suportados
                </p>
              </div>
            </div>
          </div>

          {items.length > 0 && (
            <ScrollArea className="h-[300px] pr-4">
              <div className="space-y-3">
                {items.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-zinc-900/60 border border-white/5 rounded-lg p-4 flex items-start gap-4 group hover:border-white/10 transition-colors"
                  >
                    <div className="h-10 w-10 rounded-md bg-black flex items-center justify-center shrink-0 border border-white/5">
                      <Music className="h-5 w-5 text-primary" />
                    </div>

                    <div className="flex-1 space-y-3 min-w-0">
                      <div className="flex items-center justify-between gap-4">
                        <p
                          className="text-sm font-medium truncate text-zinc-100"
                          title={item.file.name}
                        >
                          {item.file.name}
                        </p>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-primary hover:text-primary/80 hover:bg-zinc-800 rounded-full transition-colors"
                          onClick={() => handleRemove(idx)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <Label className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">
                            Artista
                          </Label>
                          <Input
                            value={item.artist}
                            onChange={(e) =>
                              updateItem(idx, 'artist', e.target.value)
                            }
                            className="h-8 text-xs bg-black border-zinc-800 focus-visible:ring-primary focus-visible:border-primary/50 text-white placeholder:text-zinc-600"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">
                            Momento
                          </Label>
                          <Select
                            value={item.moment}
                            onValueChange={(val) =>
                              updateItem(idx, 'moment', val)
                            }
                          >
                            <SelectTrigger className="h-8 text-xs bg-black border-zinc-800 focus:ring-primary focus:border-primary/50 text-white [&>svg]:text-primary [&>svg]:opacity-100">
                              <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent className="bg-black border-zinc-800 text-white">
                              <SelectItem
                                value="Geral"
                                className="focus:bg-primary focus:text-black cursor-pointer"
                              >
                                Geral
                              </SelectItem>
                              <SelectItem
                                value="Abertura"
                                className="focus:bg-primary focus:text-black cursor-pointer"
                              >
                                Abertura
                              </SelectItem>
                              <SelectItem
                                value="Entrada"
                                className="focus:bg-primary focus:text-black cursor-pointer"
                              >
                                Entrada
                              </SelectItem>
                              <SelectItem
                                value="Circulação"
                                className="focus:bg-primary focus:text-black cursor-pointer"
                              >
                                Circulação
                              </SelectItem>
                              <SelectItem
                                value="Encerramento"
                                className="focus:bg-primary focus:text-black cursor-pointer"
                              >
                                Encerramento
                              </SelectItem>
                              <SelectItem
                                value="Banquete"
                                className="focus:bg-primary focus:text-black cursor-pointer"
                              >
                                Banquete
                              </SelectItem>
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

        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            variant="ghost"
            onClick={() => setOpen(false)}
            className="text-zinc-400 hover:text-white hover:bg-zinc-900"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleImport}
            disabled={items.length === 0 || isImporting}
            className="bg-primary text-black hover:bg-primary/90 font-semibold shadow-[0_0_15px_rgba(34,197,94,0.15)]"
          >
            {isImporting ? 'Importando...' : `Importar ${items.length} músicas`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
