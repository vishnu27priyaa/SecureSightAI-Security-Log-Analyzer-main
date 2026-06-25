import React from 'react'
import { motion } from 'framer-motion'

interface FileUploadZoneProps {
  accept: string
  onFileSelect: (file: File) => void
  dragActive: boolean
  setDragActive: (active: boolean) => void
  selectedFile?: File | null
}

const FileUploadZone = ({
  accept,
  onFileSelect,
  dragActive,
  setDragActive,
  selectedFile
}: FileUploadZoneProps) => {
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(e.type === 'dragenter' || e.type === 'dragover')
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files?.[0]) {
      onFileSelect(e.dataTransfer.files[0])
    }
  }

  return (
    <motion.div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      whileHover={{ borderColor: '#38bdf8' }}
      className={`border-2 border-dashed rounded-3xl p-8 text-center transition ${
        dragActive ? 'border-cyber-neon bg-cyber-neon/10' : 'border-white/20 hover:border-cyber-neon'
      }`}
    >
      <input
        type="file"
        accept={accept}
        onChange={(e) => e.target.files?.[0] && onFileSelect(e.target.files[0])}
        className="hidden"
        id="file-upload"
      />
      <label htmlFor="file-upload" className="cursor-pointer block">
        <p className="text-slate-300 mb-2">Drag file here or click to select</p>
        {selectedFile && <p className="text-cyber-neon text-sm mt-2 font-semibold">{selectedFile.name}</p>}
      </label>
    </motion.div>
  )
}

export default FileUploadZone
