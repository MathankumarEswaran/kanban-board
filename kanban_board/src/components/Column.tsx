import type { ReactNode } from 'react'
import { useDroppable } from '@dnd-kit/core'

interface Props {
  id: string
  title: string
  count: number
  children: ReactNode
}

export default function Column({ id, title, count, children }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <section
      ref={setNodeRef}
      className={`rounded-[2rem] border border-slate-200 bg-slate-50 p-5 shadow-sm transition ${
        isOver ? 'bg-slate-100 shadow-lg' : ''
      }`}
    >
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">{title}</p>
          <p className="mt-2 text-4xl font-semibold text-slate-950">{count}</p>
        </div>
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  )
}
