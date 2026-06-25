// Type definitions for the application

export interface Prediction {
  src_ip: string
  dst_ip: string
  attack_type: string
  confidence: number
  severity: 'Low' | 'Medium' | 'High'
}

export interface AnomalyResult {
  log_template: string
  frequency: number
  anomaly_score: number
  status: 'Normal' | 'Suspicious' | 'Critical'
}

export interface Alert {
  alert_id: string
  event_type: string
  risk_score: number
  priority: 'Low' | 'Medium' | 'High'
  status: string
}

export interface DashboardStats {
  total_logs_processed: number
  total_threats_detected: number
  total_anomalies_detected: number
  high_risk_alerts: number
  threat_trend: number[]
  attack_distribution: Record<string, number>
  alert_severity_distribution: Record<string, number>
  anomaly_timeline: number[]
}

export interface ModelMetrics {
  accuracy: number
  precision: number
  recall: number
  f1_score: number
  roc_auc: number
  confusion_matrix: number[][]
}

export interface TrainingResponse {
  model_type: string
  metrics: ModelMetrics
}

export interface AnomalyStats {
  total_events: number
  anomalies_detected: number
  mean_score: number
}

export interface UploadResponse {
  filename: string
  preview: any[]
  summary?: Record<string, any>
  templates?: string[]
  event_counts?: Record<string, number>
}

export interface UploadedDataset {
  type: 'cicids' | 'hdfs'
  result: UploadResponse
}

export interface FileUploadError {
  detail: string
}
