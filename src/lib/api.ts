export interface EnhanceMetrics {
  psnr: number
  ssim: number
  mse: number
  snr: number
  cnr: number
  inference_time_ms: number
  total_time_ms: number
}

export interface EnhanceGains {
  psnr_gain_db: number
  ssim_gain_percent: number
  ssim_gain_raw: number
  noise_reduction_percent: number
  cnr_improvement_percent: number
  snr_gain_db: number
  summary_badge: string
}

export interface EnhanceResponse {
  success: boolean
  original_image: string
  enhanced_image: string
  metrics: EnhanceMetrics
  gains?: EnhanceGains
  dimensions: {
    width: number
    height: number
  }
  filename?: string
}

export interface ModelInfo {
  architecture: string
  parameters: string
  noise_model: string
  loss_function: string
  test_benchmarks?: Record<string, any>
}

// const API_BASE_URL = 'http://127.0.0.1:8000'
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

export async function checkBackendHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/health`, { method: 'GET' })
    return res.ok
  } catch {
    return false
  }
}

export async function fetchModelInfo(): Promise<ModelInfo | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/model-info`)
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

export async function enhanceImageWithModel(file: File): Promise<EnhanceResponse> {
  const formData = new FormData()
  formData.append('file', file)

  const res = await fetch(`${API_BASE_URL}/api/enhance`, {
    method: 'POST',
    body: formData,
  })

  if (!res.ok) {
    let errorMsg = 'Failed to enhance image via AI model.'
    try {
      const err = await res.json()
      if (err.detail) errorMsg = err.detail
    } catch {
      // ignore
    }
    throw new Error(errorMsg)
  }

  return await res.json()
}
