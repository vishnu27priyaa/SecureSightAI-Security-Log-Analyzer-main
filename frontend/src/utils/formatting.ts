/**
 * Format numbers with commas for display
 */
export const formatNumber = (num: number): string => {
  return num.toLocaleString()
}

/**
 * Format percentages with fixed decimals
 */
export const formatPercent = (num: number, decimals = 2): string => {
  return `${(num * 100).toFixed(decimals)}%`
}

/**
 * Get severity color based on score
 */
export const getSeverityColor = (severity: string): string => {
  switch (severity) {
    case 'High': return 'text-red-400'
    case 'Medium': return 'text-yellow-400'
    case 'Low': return 'text-green-400'
    default: return 'text-slate-400'
  }
}

/**
 * Get severity background color
 */
export const getSeverityBg = (severity: string): string => {
  switch (severity) {
    case 'High': return 'bg-red-500/20 border-red-500'
    case 'Medium': return 'bg-yellow-500/20 border-yellow-500'
    case 'Low': return 'bg-green-500/20 border-green-500'
    default: return 'bg-slate-500/20 border-slate-500'
  }
}

/**
 * Get priority badge color
 */
export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'High': return 'border-red-500 bg-red-500/10 text-red-400'
    case 'Medium': return 'border-yellow-500 bg-yellow-500/10 text-yellow-400'
    case 'Low': return 'border-green-500 bg-green-500/10 text-green-400'
    default: return 'border-slate-500 bg-slate-500/10 text-slate-400'
  }
}

/**
 * Get status color
 */
export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'Normal': return 'bg-green-500/20 border-green-500 text-green-300'
    case 'Suspicious': return 'bg-yellow-500/20 border-yellow-500 text-yellow-300'
    case 'Critical': return 'bg-red-500/20 border-red-500 text-red-300'
    default: return 'bg-slate-500/20 border-slate-500 text-slate-300'
  }
}

/**
 * Format large numbers for display (e.g., 1.2K, 1.5M)
 */
export const formatCompactNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
  return num.toString()
}

/**
 * Truncate string to max length
 */
export const truncate = (str: string, maxLength: number): string => {
  return str.length > maxLength ? str.slice(0, maxLength) + '...' : str
}

/**
 * Debounce function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void => {
  let timeout: NodeJS.Timeout | null = null
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * Sleep for specified milliseconds
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms))
}
