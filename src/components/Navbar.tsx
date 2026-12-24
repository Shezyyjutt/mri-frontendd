import { BrainCircuit, Moon, Sparkles, Sun, Upload } from 'lucide-react'
import { Button } from './Button'
import { Container } from './Container'

function scrollToId(id: string) {
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Navbar({
  theme,
  onToggleTheme,
}: {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}) {
  return (
    <div className="sticky top-0 z-40 border-b border-white/40 bg-white/40 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-950/60">
      <Container className="flex items-center justify-between py-3">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('home')
          }}
          className="group inline-flex items-center gap-2 rounded-xl px-2 py-1 text-sm font-semibold text-slate-900 hover:bg-white/60 dark:text-slate-100 dark:hover:bg-slate-800/70"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-soft">
            <BrainCircuit size={18} />
          </span>
          <span className="hidden sm:inline">
            Cloud-Based MRI Enhancement
          </span>
          <span className="sm:hidden">MRI Enhance</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          <a
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-white/60 dark:text-slate-300 dark:hover:bg-slate-800/70"
            href="#features"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('features')
            }}
          >
            Features
          </a>
          <a
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-white/60 dark:text-slate-300 dark:hover:bg-slate-800/70"
            href="#upload"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('upload')
            }}
          >
            Upload
          </a>
          <a
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-white/60 dark:text-slate-300 dark:hover:bg-slate-800/70"
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('about')
            }}
          >
            About
          </a>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-11 min-w-[118px] items-center justify-center gap-2 rounded-xl bg-white text-slate-800 ring-2 ring-blue-200 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-600"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            <span
              className={[
                'inline-flex h-7 w-7 items-center justify-center rounded-lg transition',
                theme === 'light'
                  ? 'bg-amber-100 text-amber-700'
                  : 'text-slate-400 dark:text-slate-300',
              ].join(' ')}
            >
              <Sun size={16} />
            </span>
            <span
              className={[
                'inline-flex h-7 w-7 items-center justify-center rounded-lg transition',
                theme === 'dark'
                  ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/25 dark:text-indigo-200'
                  : 'text-slate-400',
              ].join(' ')}
            >
              <Moon size={16} />
            </span>
          </button>
          <Button
            variant="ghost"
            className="hidden sm:inline-flex"
            onClick={() => scrollToId('results')}
          >
            <Sparkles size={16} />
            Results
          </Button>
          <Button onClick={() => scrollToId('upload')}>
            <Upload size={16} />
            Upload MRI
          </Button>
        </div>
      </Container>
    </div>
  )
}

