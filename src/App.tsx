import { AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ThemeProvider } from './context/theme-provider'
import { AppRouter } from './routes/AppRouter'
import { LoadingScreen } from './components/ui/LoadingScreen'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false)
    }, 1400)

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] transition-colors duration-300">
        <AnimatePresence mode="wait">
          {isLoading ? <LoadingScreen key="loading-screen" /> : <AppRouter key="app-router" />}
        </AnimatePresence>
      </div>
    </ThemeProvider>
  )
}

export default App
