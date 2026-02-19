import { Outlet } from 'react-router-dom';
import { PlayerProvider } from '@/contexts/PlayerContext';
import { Sidebar } from '@/components/Sidebar';
import { PlayerBar } from '@/components/PlayerBar';
import { FullScreenPlayer } from '@/components/FullScreenPlayer';
import { Header } from '@/components/Header';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function Layout() {
  return (
    <PlayerProvider>
      <div className="flex h-screen w-full overflow-hidden bg-black text-foreground font-sans selection:bg-primary/30 selection:text-primary-foreground">
        <Sidebar />
        
        <main className="flex-1 flex flex-col relative md:ml-60 h-full overflow-hidden bg-gradient-to-b from-[#121212] to-black">
          <Header />
          <ScrollArea className="flex-1 h-full w-full">
            <Outlet />
          </ScrollArea>
        </main>

        <PlayerBar />
        <FullScreenPlayer />
      </div>
    </PlayerProvider>
  );
}
