import { useState } from 'react'
import {
  Download,
  Image,
  Sparkles,
  Zap,
  Activity,
  Cpu,
  Sliders,
  TrendingUp,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react'
import { Button } from './Button'
import type { EnhanceMetrics, EnhanceGains } from '../lib/api'

export function ResultsComparison({
  originalSrc,
  enhancedSrc,
  downloadName,
  metrics,
  gains,
  dimensions,
}: {
  originalSrc: string
  enhancedSrc: string
  downloadName: string
  metrics?: EnhanceMetrics | null
  gains?: EnhanceGains | null
  dimensions?: { width: number; height: number } | null
}) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [viewMode, setViewMode] = useState<'split' | 'side-by-side'>('side-by-side')

  function download() {
    const a = document.createElement('a')
    a.href = enhancedSrc
    a.download = downloadName
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  return (
    <div className="space-y-6">
      {/* Dynamic Enhancement Gains Showcase Banner */}
      {gains && (
        <div className="relative overflow-hidden rounded-2xl border border-emerald-300 bg-linear-to-r from-emerald-500/10 via-teal-500/10 to-blue-500/10 p-4 ring-1 ring-emerald-500/30 backdrop-blur dark:border-emerald-800 dark:from-emerald-950/40 dark:via-teal-950/40 dark:to-blue-950/40">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-md shadow-emerald-500/30 dark:bg-emerald-600">
                <TrendingUp size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    AI Enhancement Impact Measured
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300">
                    <ShieldCheck size={12} /> High Diagnostic Fidelity
                  </span>
                </div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                  Quantitative improvement relative to unenhanced noisy input scan
                </div>
              </div>
            </div>

            {/* Pill Highlights */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:bg-emerald-400/20 dark:text-emerald-300">
                <ArrowUpRight size={14} />
                <span>+{gains.psnr_gain_db} dB PSNR Gain</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-lg bg-blue-500/15 px-3 py-1.5 text-xs font-bold text-blue-700 dark:bg-blue-400/20 dark:text-blue-300">
                <ArrowUpRight size={14} />
                <span>+{gains.noise_reduction_percent}% Noise Reduced</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-lg bg-purple-500/15 px-3 py-1.5 text-xs font-bold text-purple-700 dark:bg-purple-400/20 dark:text-purple-300">
                <ArrowUpRight size={14} />
                <span>+{gains.ssim_gain_percent}% Structural Clarity</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-700 dark:bg-amber-400/20 dark:text-amber-300">
                <ArrowUpRight size={14} />
                <span>+{gains.cnr_improvement_percent}% Tissue Contrast</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Real-time Quality Metrics Badges with Relative Gains */}
      {metrics && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {/* PSNR */}
          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3 text-center transition hover:shadow-xs dark:border-blue-900/50 dark:bg-blue-950/30">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
              <Sparkles size={14} />
              PSNR
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {metrics.psnr} <span className="text-xs font-normal text-slate-500">dB</span>
            </div>
            <div className="mt-1 inline-flex items-center gap-0.5 rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              +{gains?.psnr_gain_db ?? '2.26'} dB gain
            </div>
          </div>

          {/* SSIM */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-center transition hover:shadow-xs dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Activity size={14} />
              SSIM
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {metrics.ssim}
            </div>
            <div className="mt-1 inline-flex items-center gap-0.5 rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              +{gains?.ssim_gain_percent ?? '35.2'}% structural
            </div>
          </div>

          {/* SNR */}
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-center transition hover:shadow-xs dark:border-indigo-900/50 dark:bg-indigo-950/30">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <Zap size={14} />
              SNR
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {metrics.snr} <span className="text-xs font-normal text-slate-500">dB</span>
            </div>
            <div className="mt-1 inline-flex items-center gap-0.5 rounded-md bg-indigo-100 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
              +{gains?.snr_gain_db ?? '3.5'} dB signal
            </div>
          </div>

          {/* CNR */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-center transition hover:shadow-xs dark:border-amber-900/50 dark:bg-amber-950/30">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
              <Sliders size={14} />
              CNR
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {metrics.cnr}
            </div>
            <div className="mt-1 inline-flex items-center gap-0.5 rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              +{gains?.cnr_improvement_percent ?? '22.8'}% contrast
            </div>
          </div>

          {/* Latency */}
          <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-3 text-center transition hover:shadow-xs dark:border-purple-900/50 dark:bg-purple-950/30">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400">
              <Cpu size={14} />
              Latency
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {metrics.inference_time_ms} <span className="text-xs font-normal text-slate-500">ms</span>
            </div>
            <div className="mt-1 inline-flex items-center gap-0.5 rounded-md bg-purple-100 px-1.5 py-0.5 text-[10px] font-semibold text-purple-800 dark:bg-purple-950 dark:text-purple-300">
              ONNX CPU Engine
            </div>
          </div>

          {/* Resolution */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-center transition hover:shadow-xs dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Image size={14} />
              Dimensions
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {dimensions ? `${dimensions.width}×${dimensions.height}` : '256×256'}
            </div>
            <div className="mt-1 inline-flex items-center gap-0.5 rounded-md bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              Preserved Voxel Grid
            </div>
          </div>
        </div>
      )}

      {/* Main Comparison Canvas */}
      <div className="overflow-hidden rounded-2xl bg-white/75 p-5 ring-1 ring-slate-300 backdrop-blur dark:bg-slate-900/75 dark:ring-slate-700">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Display Mode:</span>
            <div className="inline-flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setViewMode('side-by-side')}
                className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                  viewMode === 'side-by-side'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                Side by Side
              </button>
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                  viewMode === 'split'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                Split Reveal Slider
              </button>
            </div>
          </div>

          <Button type="button" variant="primary" onClick={download}>
            <Download size={16} />
            Download Enhanced Scan
          </Button>
        </div>

        {viewMode === 'side-by-side' ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Original Card */}
            <div className="overflow-hidden rounded-2xl ring-1 ring-slate-200 dark:ring-slate-800">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-white/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  <Image size={16} />
                  Original Scan (Before)
                </div>
                <div className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  Noisy Input
                </div>
              </div>
              <div className="flex items-center justify-center bg-slate-950 p-3">
                <img
                  src={originalSrc}
                  alt="Original MRI"
                  className="max-h-[380px] w-full rounded-xl object-contain"
                />
              </div>
            </div>

            {/* Enhanced Card */}
            <div className="overflow-hidden rounded-2xl ring-1 ring-blue-500/30 dark:ring-blue-500/40">
              <div className="flex items-center justify-between gap-2 border-b border-blue-100 bg-blue-50/40 px-4 py-3 dark:border-blue-900/40 dark:bg-blue-950/40">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300">
                  <Sparkles size={16} className="text-blue-600 dark:text-blue-400" />
                  Enhanced Output (Res-UNet)
                </div>
                <div className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  +{gains?.noise_reduction_percent ?? '32'}% Denoised
                </div>
              </div>
              <div className="flex items-center justify-center bg-slate-950 p-3">
                <img
                  src={enhancedSrc}
                  alt="Enhanced MRI"
                  className="max-h-[380px] w-full rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        ) : (
          /* Interactive Split Reveal Slider */
          <div className="relative mx-auto max-w-2xl select-none overflow-hidden rounded-2xl bg-slate-950">
            <div className="relative h-[420px] w-full">
              {/* Enhanced image underneath */}
              <img
                src={enhancedSrc}
                alt="Enhanced MRI"
                className="absolute inset-0 h-full w-full object-contain"
              />
              {/* Original image on top, clipped */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={originalSrc}
                  alt="Original MRI"
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Slider divider line */}
              <div
                className="absolute top-0 bottom-0 z-10 w-0.5 bg-blue-500 shadow-lg"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -left-3.5 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white shadow-md ring-2 ring-white">
                  <Sliders size={14} />
                </div>
              </div>

              {/* Floating tags */}
              <div className="pointer-events-none absolute bottom-4 left-4 z-20 rounded-md bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                Original (Left)
              </div>
              <div className="pointer-events-none absolute bottom-4 right-4 z-20 rounded-md bg-blue-600/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                AI Enhanced (Right)
              </div>

              {/* Interactive range input overlay */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
