import { useMemo, useRef, useState } from 'react'
import { ImagePlus, UploadCloud, X } from 'lucide-react'
import { Button } from './Button'

function formatBytes(bytes: number) {
  const units = ['B', 'KB', 'MB', 'GB']
  let i = 0
  let v = bytes
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024
    i++
  }
  return `${v.toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

export function UploadDropzone({
  file,
  previewSrc,
  onPickFile,
  onClear,
  disabled,
}: {
  file: File | null
  previewSrc: string | null
  onPickFile: (file: File) => void
  onClear: () => void
  disabled?: boolean
}) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const accept = useMemo(
    () => ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'],
    [],
  )

  function pick() {
    inputRef.current?.click()
  }

  function handleFile(f: File | null | undefined) {
    if (!f) return
    if (!accept.includes(f.type)) return
    onPickFile(f)
  }

  return (
    <div className="rounded-2xl bg-white/75 p-5 ring-1 ring-slate-300 backdrop-blur dark:bg-slate-900/75 dark:ring-slate-600">
      <input
        ref={inputRef}
        type="file"
        accept={accept.join(',')}
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
        disabled={disabled}
      />

      <div
        onDragEnter={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setIsDragging(true)
        }}
        onDragOver={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setIsDragging(true)
        }}
        onDragLeave={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setIsDragging(false)
        }}
        onDrop={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setIsDragging(false)
          const dropped = e.dataTransfer.files?.[0]
          handleFile(dropped)
        }}
        className={[
          'relative overflow-hidden rounded-2xl border border-dashed p-5 transition',
          isDragging
            ? 'border-blue-500 bg-blue-50/80 shadow-glow dark:bg-blue-900/25'
            : 'border-slate-300 hover:border-slate-400 dark:border-slate-600 dark:hover:border-slate-500',
        ].join(' ')}
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-gradient-to-br from-blue-500/25 to-indigo-500/10 blur-2xl" />

        {!previewSrc ? (
          <div className="relative flex flex-col items-center justify-center gap-3 py-6 text-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm">
              <UploadCloud size={20} />
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Drag & drop an MRI image here
            </div>
            <div className="text-xs text-slate-700 dark:text-slate-300">
              PNG/JPG/WEBP up to a few MB is ideal for fast demo.
            </div>
            <Button type="button" variant="secondary" onClick={pick} disabled={disabled}>
              <ImagePlus size={16} />
              Choose file
            </Button>
          </div>
        ) : (
          <div className="relative grid gap-4 lg:grid-cols-[1fr,220px] lg:items-start">
            <div className="overflow-hidden rounded-xl bg-slate-950/5 ring-1 ring-slate-300 dark:ring-slate-600">
              <img
                src={previewSrc}
                alt="Original MRI preview"
                className="h-[260px] w-full object-contain sm:h-[320px]"
              />
            </div>

            <div className="flex flex-col gap-3">
              <div className="rounded-xl bg-white/75 p-4 ring-1 ring-slate-300 dark:bg-slate-900/75 dark:ring-slate-600">
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">Selected file</div>
                <div className="mt-1 break-all text-sm text-slate-800 dark:text-slate-200">
                  {file?.name ?? '—'}
                </div>
                <div className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                  {file ? formatBytes(file.size) : ''}
                </div>
              </div>
              <Button type="button" variant="ghost" onClick={onClear} disabled={disabled}>
                <X size={16} />
                Remove
              </Button>
              <div className="text-xs text-slate-700 dark:text-slate-300">
                Tip: use a brain MRI slice for best visual comparison.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

