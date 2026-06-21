import { useMemo } from 'react'
import { useDraggable } from '@dnd-kit/core'
import type { Task } from '../context/TaskContext'
import { priorityStyles } from '../utils/constants'

interface Props {
  task: Task
  onOpen: (task: Task) => void
}

export default function TaskCard({ task, onOpen }: Props) {
  const priorityClass = useMemo(() => priorityStyles[task.priority], [task.priority])
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: task.id })
  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    opacity: isDragging ? 0.65 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onClick={() => onOpen(task)}
      className="group cursor-grab rounded-3xl border border-slate-200 bg-white p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <h3 className="text-base font-semibold text-slate-900">{task.title}</h3>
          <p className="mt-2 max-h-[3rem] overflow-hidden text-sm leading-6 text-slate-600 text-ellipsis">{task.description}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityClass}`}>
          {task.priority}
        </span>
      </div>
      {task.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {task.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
