import { useState, useCallback } from 'react'
import { FileUploadError } from '../types'

export const useFileUpload = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<FileUploadError | null>(null)

  const uploadFile = useCallback(async (
    file: File,
    uploadFn: (file: File) => Promise<any>
  ) => {
    setLoading(true)
    setError(null)
    try {
      const result = await uploadFn(file)
      return result
    } catch (err: any) {
      const errorMsg = err.response?.data || { detail: 'Upload failed' }
      setError(errorMsg)
      throw errorMsg
    } finally {
      setLoading(false)
    }
  }, [])

  return { uploadFile, loading, error, setError }
}
