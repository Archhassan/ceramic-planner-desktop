import { useState, useEffect } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from '@/components/ui/toaster'
import { TooltipProvider } from '@/components/ui/tooltip'
import Home from './pages/Home'
import Editor from './pages/Editor'
import { useProjects } from './hooks/useProjects'

const queryClient = new QueryClient()

function Router() {
  const [currentPage, setCurrentPage] = useState<'home' | 'editor'>('home')
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id)
    setCurrentPage('editor')
  }

  const handleBackToHome = () => {
    setSelectedProjectId(null)
    setCurrentPage('home')
  }

  return (
    <>
      {currentPage === 'home' ? (
        <Home onSelectProject={handleSelectProject} />
      ) : (
        <Editor projectId={selectedProjectId} onBack={handleBackToHome} />
      )}
    </>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  )
}

export default App
