import { useState } from 'react'
import { Track, formatTime } from '@/lib/mock-data'
import {
  Play,
  Pause,
  Clock,
  Pencil,
  MoreHorizontal,
  Plus,
  Trash2,
} from 'lucide-react'
import { usePlayer } from '@/contexts/PlayerContext'
import { cn } from '@/lib/utils'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { EditTrackDialog } from '@/components/EditTrackDialog'
import { AddToPlaylistDialog } from '@/components/AddToPlaylistDialog'

interface TrackListProps {
  tracks: Track[]
  contextTracks?: Track[]
  showAlbum?: boolean
  onRemoveFromPlaylist?: (trackId: string) => void
}

export function TrackList({
  tracks,
  contextTracks,
  showAlbum = true,
  onRemoveFromPlaylist,
}: TrackListProps) {
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer()
  const [editingTrack, setEditingTrack] = useState<Track | null>(null)
  const [addToPlaylistTrack, setAddToPlaylistTrack] = useState<Track | null>(
    null,
  )

  const handlePlay = (track: Track) => {
    if (currentTrack?.id === track.id) {
      togglePlay()
    } else {
      playTrack(track, contextTracks || tracks)
    }
  }

  const handleEditClick = (track: Track) => {
    setEditingTrack(track)
  }

  // Helper to determine if a track is editable (local)
  const isEditable = (track: Track) => track.id.startsWith('local-')

  return (
    <>
      <Table>
        <TableHeader className="[&_tr]:border-b-[#282828]">
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[50px] text-center">#</TableHead>
            <TableHead>Título</TableHead>
            <TableHead>Momento Ritual</TableHead>
            {showAlbum && (
              <TableHead className="hidden md:table-cell">Álbum</TableHead>
            )}
            <TableHead className="text-right">
              <Clock className="h-4 w-4 inline ml-auto" />
            </TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tracks.map((track, index) => {
            const isCurrent = currentTrack?.id === track.id
            const canEdit = isEditable(track)

            return (
              <TableRow
                key={`${track.id}-${index}`}
                className="group border-transparent hover:bg-white/5 cursor-pointer transition-colors"
                onDoubleClick={() => handlePlay(track)}
              >
                <TableCell className="text-center font-medium text-muted-foreground group-hover:text-white relative w-[50px]">
                  <span
                    className={cn(
                      'absolute inset-0 flex items-center justify-center transition-opacity',
                      isCurrent ? 'opacity-0' : 'group-hover:opacity-0',
                    )}
                  >
                    {index + 1}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handlePlay(track)
                    }}
                    className={cn(
                      'absolute inset-0 flex items-center justify-center transition-opacity',
                      isCurrent
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-100',
                    )}
                  >
                    {isCurrent && isPlaying ? (
                      <Pause
                        className={cn('h-4 w-4', isCurrent && 'text-primary')}
                      />
                    ) : (
                      <Play
                        className={cn(
                          'h-4 w-4 fill-current',
                          isCurrent && 'text-primary',
                        )}
                      />
                    )}
                  </button>
                  {isCurrent && isPlaying && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4" />
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    {!showAlbum && (
                      <div className="h-10 w-10 rounded bg-zinc-800 overflow-hidden shrink-0 hidden sm:block">
                        <img
                          src={track.cover}
                          className="h-full w-full object-cover"
                          alt=""
                        />
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span
                        className={cn(
                          'font-medium truncate',
                          isCurrent ? 'text-primary' : 'text-white',
                        )}
                      >
                        {track.title}
                      </span>
                      <span className="text-xs text-muted-foreground truncate max-w-[200px] md:max-w-[300px]">
                        {track.artist}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      'border-white/10 bg-white/5 hover:bg-white/10 text-white font-normal',
                      track.type === 'loop' &&
                        'border-blue-500/30 text-blue-400',
                    )}
                  >
                    {track.moment || 'Geral'}
                  </Badge>
                </TableCell>
                {showAlbum && (
                  <TableCell className="hidden md:table-cell text-muted-foreground truncate max-w-[200px]">
                    {track.album}
                  </TableCell>
                )}
                <TableCell className="text-right text-muted-foreground font-variant-numeric tabular-nums">
                  {formatTime(track.duration)}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="bg-zinc-900 border-zinc-800 text-white"
                    >
                      <DropdownMenuItem
                        onClick={(e) => {
                          e.stopPropagation()
                          setAddToPlaylistTrack(track)
                        }}
                        className="focus:bg-zinc-800 cursor-pointer"
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Adicionar à Playlist
                      </DropdownMenuItem>

                      {canEdit && (
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation()
                            handleEditClick(track)
                          }}
                          className="focus:bg-zinc-800 cursor-pointer"
                        >
                          <Pencil className="mr-2 h-4 w-4" />
                          Editar Detalhes
                        </DropdownMenuItem>
                      )}

                      {onRemoveFromPlaylist && (
                        <>
                          <DropdownMenuSeparator className="bg-zinc-800" />
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation()
                              onRemoveFromPlaylist(track.id)
                            }}
                            className="text-red-400 focus:bg-red-950/20 focus:text-red-300 cursor-pointer"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Remover da Playlist
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>

      <EditTrackDialog
        track={editingTrack}
        open={!!editingTrack}
        onOpenChange={(open) => !open && setEditingTrack(null)}
      />

      <AddToPlaylistDialog
        track={addToPlaylistTrack}
        open={!!addToPlaylistTrack}
        onOpenChange={(open) => !open && setAddToPlaylistTrack(null)}
      />
    </>
  )
}
