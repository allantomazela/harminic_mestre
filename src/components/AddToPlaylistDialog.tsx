import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useLibrary } from '@/contexts/LibraryContext'
import { Track } from '@/lib/mock-data'
import { ListMusic, Check, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CreatePlaylistDialog } from './CreatePlaylistDialog'

interface AddToPlaylistDialogProps {
  track: Track | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddToPlaylistDialog({
  track,
  open,
  onOpenChange,
}: AddToPlaylistDialogProps) {
  const { playlists, addTrackToPlaylist } = useLibrary()

  if (!track) return null

  const handleSelect = async (playlistId: string) => {
    await addTrackToPlaylist(playlistId, track.id)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-card border-zinc-800 text-white">
        <DialogHeader>
          <DialogTitle>Adicionar à Playlist</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Escolha uma playlist para adicionar "{track.title}"
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[300px] -mx-6 px-6">
          <div className="space-y-1 mt-2">
            <CreatePlaylistDialog
              triggerClassName={cn(
                'w-full justify-start text-left font-normal h-auto py-3 px-4 rounded-md',
                'hover:bg-primary/10 hover:text-primary transition-colors border border-dashed border-zinc-700 hover:border-primary/50 mb-4',
              )}
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded bg-zinc-800 flex items-center justify-center">
                  <Plus className="h-5 w-5" />
                </div>
                <span>Nova Playlist</span>
              </div>
            </CreatePlaylistDialog>

            {playlists.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                Nenhuma playlist encontrada.
              </div>
            ) : (
              playlists.map((playlist) => {
                const isAdded = playlist.trackIds.includes(track.id)
                return (
                  <Button
                    key={playlist.id}
                    variant="ghost"
                    className={cn(
                      'w-full justify-between text-left font-normal h-auto py-3 px-4 rounded-md',
                      isAdded
                        ? 'opacity-50 cursor-default'
                        : 'hover:bg-white/10',
                    )}
                    onClick={() => !isAdded && handleSelect(playlist.id)}
                    disabled={isAdded}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="h-10 w-10 rounded bg-zinc-800 flex items-center justify-center shrink-0">
                        <ListMusic className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="flex flex-col overflow-hidden">
                        <span className="font-medium truncate">
                          {playlist.title}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {playlist.trackIds.length} músicas
                        </span>
                      </div>
                    </div>
                    {isAdded && <Check className="h-4 w-4 text-primary" />}
                  </Button>
                )
              })
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
