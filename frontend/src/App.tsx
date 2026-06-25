import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { BarChartIcon, BellIcon, DashboardIcon, HomeIcon, MagicWandIcon, UploadIcon } from '@radix-ui/react-icons'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import DatasetUpload from './pages/DatasetUpload'
import AlertPrioritization from './pages/AlertPrioritization'
import ExplainableAI from './pages/ExplainableAI'
import type { UploadedDataset } from './types'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [uploadedDataset, setUploadedDataset] = useState<UploadedDataset | null>(null)
  const mainRef = useRef<HTMLElement | null>(null)

  const openPage = (page: string) => {
    setCurrentPage(page)
    requestAnimationFrame(() => {
      mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  const handleDatasetUploaded = (dataset: UploadedDataset) => {
    setUploadedDataset(dataset)
    openPage('dashboard')
  }

  const navItems = [
    { id: 'landing', label: 'Home', icon: HomeIcon },
    { id: 'upload', label: 'Upload Datasets', icon: UploadIcon },
    { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
    { id: 'alerts', label: 'Alert Center', icon: BellIcon },
    { id: 'explainability', label: 'Explainability', icon: MagicWandIcon }
  ]

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard uploadedDataset={uploadedDataset} />
      case 'upload': return (
        <DatasetUpload
          onUploaded={handleDatasetUploaded}
        />
      )
      case 'alerts': return <AlertPrioritization uploadedDataset={uploadedDataset} />
      case 'explainability': return <ExplainableAI />
      default: return <LandingPage onNavigate={openPage} />
    }
  }

  return (
    <div className="min-h-screen bg-cyber-dark text-slate-100 flex">
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-64 border-r border-white/10 bg-slate-950/50 backdrop-blur p-6 space-y-8 overflow-y-auto hidden lg:flex flex-col"
      >
        <div className="space-y-1">
          <h1 className="text-2xl font-bold glow-heading">SecureSight AI</h1>
          <p className="text-xs text-slate-400">Security Log Analyzer</p>
        </div>

        <nav className="space-y-2 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
            <button
              key={item.id}
              onClick={() => openPage(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition font-semibold flex items-center gap-3 ${
                currentPage === item.id
                  ? 'bg-cyber-neon/20 text-cyber-neon border border-cyber-neon'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span>{item.label}</span>
            </button>
            )
          })}
        </nav>

        <div className="pt-6 border-t border-white/10 text-xs text-slate-400">
          <p>2026 SecureSight AI</p>
          <p>Local Security Dashboard</p>
        </div>
      </motion.aside>

      <main ref={mainRef} className="flex-1 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto p-6"
        >
          {renderPage()}
        </motion.div>
      </main>
    </div>
  )
}

export default App
