import { useState, useRef, ReactNode } from 'react'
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
import { Upload, Plus, Trash2, FileAudio } from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

interface ImportItem {
  id: string
  file: File
  moment: string
  artist: string
}

interface ImportWizardProps {
  children?: ReactNode
}

export function ImportWizard({ children }: ImportWizardProps) {
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<ImportItem[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { importTracks } = useLibrary()
  const [isImporting, setIsImporting] = useState(false)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files)
      const validFiles = newFiles.filter((file) =>
        file.type.startsWith('audio/'),
      )

      if (validFiles.length < newFiles.length) {
        toast.error(
          'Alguns arquivos não foram importados pois não são arquivos de áudio válidos.',
        )
      }

      const newItems = validFiles.map((file) => ({
        id: Math.random().toString(36).substr(2, 9),
        file,
        moment: 'Geral',
        artist: 'Orquestra Local',
      }))

      setItems((prev) => [...prev, ...newItems])
    }
    // Reset input to allow selecting the same file again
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

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 px-3 text-muted-foreground hover:text-white hover:bg-white/5 transition-colors group"
          >
            <Upload className="h-5 w-5 group-hover:text-primary transition-colors" />
            Importar Música
          </Button>
        )}
      </DialogTrigger>

      {/* 
        Fixed height modal with sticky header/footer and scrollable content
        - max-h-[85vh]: Viewport Constraint (85% of height) as per acceptance criteria
        - flex flex-col: Allows sticky layout for header and footer
        - overflow-hidden: Prevents outer scrolling, ensures scroll is contained
      */}
      <DialogContent className="w-[95vw] max-w-3xl max-h-[85vh] flex flex-col p-0 gap-0 bg-background border-zinc-800 text-foreground shadow-2xl overflow-hidden sm:rounded-xl">
        {/* Sticky Header */}
        <DialogHeader className="p-4 sm:p-6 border-b border-zinc-800 bg-background z-20 shrink-0">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800 shrink-0">
              <Upload className="h-5 w-5 text-primary" />
            </div>
            <div className="text-left">
              <DialogTitle className="text-xl font-bold tracking-tight text-white">
                Importar Músicas Locais
              </DialogTitle>
              <DialogDescription className="text-zinc-400 mt-0.5">
                Adicione arquivos de áudio à sua biblioteca.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Scrollable Content Area */}
        {/* flex-1 ensures it takes all available remaining space between header and footer */}
        {/* min-h-0 is crucial for nested flex scrolling */}
        <ScrollArea className="flex-1 w-full bg-background/50 min-h-0">
          <div className="p-4 sm:p-6 space-y-6">
            {/* Upload Area */}
            <div
              className={cn(
                'border-2 border-dashed border-zinc-800 rounded-xl p-6 sm:p-8 text-center transition-all duration-300 cursor-pointer group relative overflow-hidden',
                items.length > 0 ? 'py-6' : 'py-12',
              )}
              onClick={triggerFileInput}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/0 to-zinc-900/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <Input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                multiple
                className="hidden"
                onChange={handleFileSelect}
              />

              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-zinc-900 flex items-center justify-center group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-300 shadow-inner border border-zinc-800 group-hover:border-primary/30">
                  <Plus className="h-6 w-6 sm:h-7 sm:w-7 text-zinc-400 group-hover:text-primary transition-colors duration-300" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-zinc-300 group-hover:text-primary transition-colors">
                    {items.length > 0
                      ? 'Adicionar mais arquivos'
                      : 'Clique para selecionar arquivos'}
                  </p>
                  <p className="text-xs text-zinc-500">
                    MP3, WAV, OGG suportados
                  </p>
                </div>
              </div>
            </div>

            {/* Items List */}
            {items.length > 0 && (
              <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-sm font-medium text-zinc-400">
                    Arquivos Selecionados ({items.length})
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setItems([])}
                    className="h-6 text-xs text-red-400 hover:text-red-300 hover:bg-red-950/30 px-2"
                  >
                    Limpar tudo
                  </Button>
                </div>

                <div className="space-y-3">
                  {items.map((item, idx) => (
                    <div
                      key={item.id}
                      className="bg-zinc-900/40 border border-zinc-800 rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row items-start gap-4 group hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all duration-200"
                    >
                      {/* Icon */}
                      <div className="h-10 w-10 rounded-md bg-black flex items-center justify-center shrink-0 border border-zinc-800 mt-1 sm:mt-0 shadow-sm">
                        <FileAudio className="h-5 w-5 text-primary" />
                      </div>

                      {/* Content Container */}
                      <div className="flex-1 space-y-3 w-full min-w-0">
                        {/* Title and Remove Button */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-0.5 min-w-0 flex-1">
                            <p
                              className="text-sm font-medium truncate text-zinc-100"
                              title={item.file.name}
                            >
                              {item.file.name}
                            </p>
                            <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">
                              Local •{' '}
                              {(item.file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-zinc-500 hover:text-red-400 hover:bg-red-950/20 rounded-full transition-colors shrink-0 -mt-1 -mr-1 cursor-pointer"
                            onClick={() => handleRemove(idx)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Responsive Inputs Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                          <div className="space-y-1.5 w-full">
                            <Label className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase pl-0.5">
                              Artista
                            </Label>
                            <Input
                              value={item.artist}
                              onChange={(e) =>
                                updateItem(idx, 'artist', e.target.value)
                              }
                              className="h-9 text-xs bg-black border-zinc-800 focus-visible:ring-primary focus-visible:border-primary/50 text-white placeholder:text-zinc-600 w-full"
                              placeholder="Nome do artista"
                            />
                          </div>
                          <div className="space-y-1.5 w-full">
                            <Label className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase pl-0.5">
                              Momento
                            </Label>
                            <Select
                              value={item.moment}
                              onValueChange={(val) =>
                                updateItem(idx, 'moment', val)
                              }
                            >
                              <SelectTrigger className="h-9 text-xs bg-black border-zinc-800 focus:ring-primary focus:border-primary/50 text-white w-full [&>svg]:text-primary [&>svg]:opacity-100">
                                <SelectValue placeholder="Selecione" />
                              </SelectTrigger>
                              <SelectContent className="bg-black border-zinc-800 text-white z-[60]">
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
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Sticky Footer */}
        <DialogFooter className="p-4 sm:p-6 border-t border-zinc-800 bg-background z-20 shrink-0 gap-3 sm:gap-0">
          <Button
            variant="ghost"
            onClick={() => setOpen(false)}
            className="text-zinc-400 hover:text-white hover:bg-zinc-900 w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleImport}
            disabled={items.length === 0 || isImporting}
            className="bg-primary text-black hover:bg-primary/90 font-semibold shadow-[0_0_15px_rgba(34,197,94,0.15)] w-full sm:w-auto ml-0 sm:ml-2"
          >
            {isImporting ? 'Importando...' : `Importar ${items.length} músicas`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
