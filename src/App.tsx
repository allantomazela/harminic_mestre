import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { LibraryProvider } from '@/contexts/LibraryContext'
import Layout from './components/Layout'
import Index from './pages/Index'
import RitualDetail from './pages/RitualDetail'
import Library from './pages/Library'
import Search from './pages/Search'
import NotFound from './pages/NotFound'
import PlaylistDetail from './pages/PlaylistDetail'

const App = () => (
  <BrowserRouter
    future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
  >
    <LibraryProvider>
      <TooltipProvider delayDuration={0}>
        <Toaster />
        <Sonner />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/ritual/:id" element={<RitualDetail />} />
            <Route path="/playlist/:id" element={<PlaylistDetail />} />
            <Route path="/library" element={<Library />} />
            <Route path="/search" element={<Search />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </TooltipProvider>
    </LibraryProvider>
  </BrowserRouter>
)

export default App
