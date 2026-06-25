import { useState } from 'react'
import { motion } from 'framer-motion'
import { uploadCICIDS, uploadHDFS } from '../api'
import type { UploadedDataset } from '../types'

type DatasetUploadProps = {
  onUploaded: (dataset: UploadedDataset) => void
}

const parseCsvLine = (line: string) => line.split(',').map((value) => value.trim())
const isLabelHeader = (header: string) => ['label', 'class', 'class_label', 'attack', 'attack_type', 'attack type'].includes(header.trim().toLowerCase())

const isCsvOrTsv = (file: File) => /\.(csv|tsv)$/i.test(file.name)
const isXml = (file: File) => /\.xml$/i.test(file.name)
const isLog = (file: File) => /\.(log|txt)$/i.test(file.name)

const detectDatasetType = (file: File): 'cicids' | 'hdfs' => {
  if (isCsvOrTsv(file) || isXml(file)) return 'cicids'
  return 'hdfs'
}

const buildLocalCICIDSSummary = async (file: File) => {
  const text = await file.text()
  const separator = /\.tsv$/i.test(file.name) ? '\t' : ','
  const lines = text.split(/\r?\n/).filter(Boolean)
  const headers = lines[0]?.split(separator).map((v) => v.trim()) ?? []
  const rows = lines.slice(1)
  const labelIndex = headers.findIndex(isLabelHeader)
  const labelDistribution = rows.reduce<Record<string, number>>((counts, line) => {
    if (labelIndex < 0) return counts
    const values = line.split(separator).map((v) => v.trim())
    const label = values[labelIndex] || 'Unknown'
    counts[label] = (counts[label] || 0) + 1
    return counts
  }, {})
  const preview = rows.slice(0, 10).map((line) => {
    const values = line.split(separator).map((v) => v.trim())
    return Object.fromEntries(headers.map((header, index) => [header || `Column ${index + 1}`, values[index] || '']))
  })

  return {
    filename: file.name,
    preview,
    summary: {
      columns: headers,
      shape: [rows.length, headers.length],
      missing_values: {},
      dtypes: {},
      label_distribution: labelDistribution
    }
  }
}

const buildLocalHDFSSummary = async (file: File) => {
  const text = await file.text()
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
  const eventCounts = lines.reduce<Record<string, number>>((counts, line) => {
    const template = line.replace(/\b\d+\b/g, '<*>').slice(0, 120)
    counts[template] = (counts[template] || 0) + 1
    return counts
  }, {})

  return {
    filename: file.name,
    preview: lines.slice(0, 20).map((line) => ({ template: line, event_count: 1 })),
    templates: Object.keys(eventCounts),
    event_counts: eventCounts
  }
}

const ACCEPTED_EXTENSIONS = '.csv,.tsv,.xml,.log,.txt'
const ACCEPTED_LABEL = 'CSV, TSV, XML, LOG'

const DatasetUpload = ({ onUploaded }: DatasetUploadProps) => {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [redirecting, setRedirecting] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  const openDashboard = (dataset: UploadedDataset) => {
    setRedirecting(true)
    setTimeout(() => onUploaded(dataset), 250)
  }

  const handleUpload = async () => {
    if (!file) return
    setLoading(true)
    const type = detectDatasetType(file)
    try {
      if (type === 'cicids') {
        const data = await uploadCICIDS(file)
        openDashboard({ type: 'cicids', result: data })
      } else {
        const data = await uploadHDFS(file)
        openDashboard({ type: 'hdfs', result: data })
      }
    } catch (err) {
      console.error('Upload failed:', err)
      if (type === 'cicids') {
        const localSummary = await buildLocalCICIDSSummary(file)
        openDashboard({ type: 'cicids', result: localSummary })
      } else {
        const localSummary = await buildLocalHDFSSummary(file)
        openDashboard({ type: 'hdfs', result: localSummary })
      }
    }
    setLoading(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = e.dataTransfer.files?.[0]
    if (dropped) setFile(dropped)
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-cyber-neon font-semibold uppercase">Dataset Management</p>
        <h1 className="text-4xl font-bold glow-heading">Upload & Analyze Datasets</h1>
        {redirecting && <p className="text-sm text-cyber-neon">Opening dashboard with uploaded dataset...</p>}
      </header>

      <div className="card">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-3xl p-12 text-center transition ${
              dragOver ? 'border-cyber-neon bg-cyber-neon/5' : 'border-white/20 hover:border-cyber-neon'
            }`}
          >
            <input
              type="file"
              accept={ACCEPTED_EXTENSIONS}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="hidden"
              id="dataset-upload"
            />
            <label htmlFor="dataset-upload" className="cursor-pointer space-y-2 block">
              <p className="text-slate-300 text-lg">
                {file ? 'File selected — click to change' : 'Click to select or drag & drop a file'}
              </p>
              <p className="text-slate-500 text-sm">Accepted formats: {ACCEPTED_LABEL}</p>
              {file && (
                <p className="mt-3 text-cyber-neon text-sm font-medium">
                  {file.name} ({(file.size / 1024).toFixed(1)} KB)
                </p>
              )}
            </label>
          </div>

          <button
            onClick={handleUpload}
            disabled={!file || loading || redirecting}
            className="w-full rounded-full bg-cyber-neon px-6 py-3 font-semibold text-slate-900 hover:bg-cyan-400 disabled:opacity-50 transition"
          >
            {redirecting ? 'Opening Dashboard...' : loading ? 'Uploading...' : 'Upload Dataset'}
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default DatasetUpload
