import { useParams, useNavigate } from 'react-router-dom'
import { useLibrary } from '@/contexts/LibraryContext'
import { TrackList } from '@/components/TrackList'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Play,
  Clock,
  Music,
  Trash2,
  ChevronLeft,
  PenLine,
  Save,
  MonitorPlay,
  Download,
} from 'lucide-react'
import { usePlayer } from '@/contexts/PlayerContext'
import { formatTime } from '@/lib/mock-data'
import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'

export default function PlaylistDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const {
    playlists,
    localTracks,
    deletePlaylist,
    removeTrackFromPlaylist,
    updatePlaylist,
  } = useLibrary()
  const { playTrack, toggleFullScreen } = usePlayer()

  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState('')
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const playlist = playlists.find((p) => p.id === id)

  useEffect(() => {
    if (playlist) {
      setEditName(playlist.title)
    }
  }, [playlist])

  if (!playlist) {
    return (
      <div className="p-8 text-center text-white flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold">Playlist não encontrada</h2>
        <Button variant="outline" onClick={() => navigate('/library')}>
          Voltar para Biblioteca
        </Button>
      </div>
    )
  }

  // Resolve tracks
  const tracks = playlist.trackIds
    .map((id) => localTracks.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => !!t)

  const totalDuration = tracks.reduce((acc, curr) => acc + curr.duration, 0)

  const handlePlayAll = () => {
    if (tracks.length > 0) {
      playTrack(tracks[0], tracks)
    }
  }

  const handleRemoveTrack = async (trackId: string) => {
    if (id) {
      await removeTrackFromPlaylist(id, trackId)
    }
  }

  const handleDeletePlaylist = async () => {
    if (id) {
      await deletePlaylist(id)
      navigate('/library')
    }
  }

  const handleSaveEdit = async () => {
    if (id && editName.trim()) {
      await updatePlaylist(id, { title: editName })
      setIsEditing(false)
    }
  }

  const handlePresentationMode = () => {
    if (tracks.length > 0) {
      playTrack(tracks[0], tracks)
      setTimeout(() => toggleFullScreen(), 100)
    } else {
      toggleFullScreen()
    }
  }

  return (
    <div className="pb-32">
      {/* Header */}
      <div className="bg-gradient-to-b from-zinc-800 to-background p-6 md:p-8">
        <Button
          variant="ghost"
          className="mb-6 text-muted-foreground hover:text-white pl-0 gap-2"
          onClick={() => navigate('/library')}
        >
          <ChevronLeft className="h-4 w-4" />
          Voltar
        </Button>

        <div className="flex flex-col md:flex-row items-end gap-6">
          <div className="h-[180px] w-[180px] bg-zinc-800 shadow-2xl shrink-0 rounded-lg flex items-center justify-center border border-white/5">
            <Music className="h-20 w-20 text-zinc-600" />
          </div>

          <div className="flex flex-col gap-3 w-full">
            <span className="uppercase text-xs font-bold tracking-wider text-white/90">
              Playlist
            </span>

            {isEditing ? (
              <div className="flex items-center gap-2 max-w-md">
                <Input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="text-2xl md:text-4xl font-bold h-auto py-2 bg-black/40 border-primary/50 text-white focus-visible:ring-primary"
                  autoFocus
                />
                <Button
                  size="icon"
                  onClick={handleSaveEdit}
                  className="shrink-0"
                >
                  <Save className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setIsEditing(false)}
                  className="shrink-0"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3 group">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tighter shadow-sm">
                  {playlist.title}
                </h1>
                <Button
                  variant="ghost"
                  size="icon"
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-white"
                  onClick={() => setIsEditing(true)}
                >
                  <PenLine className="h-5 w-5" />
                </Button>
              </div>
            )}

            <p className="text-white/70 text-sm md:text-base max-w-2xl mt-1">
              {playlist.description || 'Sem descrição'}
            </p>

            <div className="flex items-center gap-4 text-xs md:text-sm text-white/70 mt-auto pt-4">
              <span className="flex items-center gap-1">
                <Music className="h-4 w-4" /> {tracks.length} músicas
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" /> {formatTime(totalDuration)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="px-6 md:px-8 py-6 flex items-center gap-4 flex-wrap">
        <Button
          size="icon"
          className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:scale-105 transition-all"
          onClick={handlePlayAll}
        >
          <Play className="h-7 w-7 fill-current" />
        </Button>

        <Button
          variant="outline"
          className="gap-2 border-white/20 hover:bg-white/10 text-white"
          onClick={handlePresentationMode}
        >
          <MonitorPlay className="h-4 w-4" />
          Modo Apresentação
        </Button>

        <div className="flex-1" />

        <Button
          variant="ghost"
          className="text-red-400 hover:text-red-300 hover:bg-red-950/20 gap-2"
          onClick={() => setShowDeleteDialog(true)}
        >
          <Trash2 className="h-4 w-4" />
          Excluir Playlist
        </Button>
      </div>

      {/* Track List */}
      <div className="px-6 md:px-8">
        <TrackList
          tracks={tracks}
          contextTracks={tracks}
          showAlbum={false}
          onRemoveFromPlaylist={handleRemoveTrack}
        />
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="bg-card border-zinc-800 text-white">
          <DialogHeader>
            <DialogTitle>Excluir Playlist?</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir "{playlist.title}"? Esta ação não
              pode ser desfeita. As músicas permanecerão na sua biblioteca.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setShowDeleteDialog(false)}
              className="text-muted-foreground"
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeletePlaylist}
              className="bg-red-600 hover:bg-red-700"
            >
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
