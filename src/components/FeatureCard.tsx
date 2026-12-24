import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: ReactNode
  title: string
  description: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="group relative overflow-hidden rounded-2xl bg-white/70 p-5 shadow-sm ring-1 ring-slate-200 backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-soft dark:bg-slate-900/70 dark:ring-slate-700"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-44 w-44 rounded-full bg-gradient-to-br from-blue-500/20 to-emerald-400/10 blur-2xl transition duration-300 group-hover:scale-125 group-hover:rotate-6" />
      <div className="pointer-events-none absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/40 to-transparent transition duration-700 group-hover:translate-x-[120%] dark:via-blue-200/10" />
      <div className="relative flex items-start gap-4">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm">
          {icon}
        </div>
        <div>
          <div className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</div>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

