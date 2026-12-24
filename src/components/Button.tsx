import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

export function Button({
  children,
  className = '',
  variant = 'primary',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: Variant
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-300 ' +
    'focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 ' +
    'disabled:opacity-60 disabled:cursor-not-allowed hover:-translate-y-0.5'

  const styles: Record<Variant, string> = {
    primary:
      'relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-soft hover:from-blue-500 hover:to-indigo-500 hover:shadow-[0_14px_28px_rgba(37,99,235,0.35)] active:translate-y-[1px] dark:shadow-[0_12px_24px_rgba(59,130,246,0.25)]',
    secondary:
      'bg-white/70 text-slate-900 ring-1 ring-slate-200 shadow-sm hover:bg-white hover:shadow-md active:translate-y-[1px] dark:bg-slate-900/70 dark:text-slate-100 dark:ring-slate-700 dark:hover:bg-slate-800',
    ghost:
      'text-slate-700 hover:bg-white/60 ring-1 ring-transparent hover:ring-slate-200 dark:text-slate-300 dark:hover:bg-slate-900/60 dark:hover:ring-slate-700',
  }

  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

