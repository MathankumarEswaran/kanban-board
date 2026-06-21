import { useMemo } from 'react'
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core'
import type { Task } from '../context/TaskContext'
import { BOARD_STATUSES } from '../utils/constants'
import Column from './Column'
import TaskCard from './TaskCard'

interface Props {
  tasks: Task[]
  onTaskClick: (task: Task) => void
  onMoveTask: (id: string, status: Task['status']) => void
}

export default function Board({ tasks, onTaskClick, onMoveTask }: Props) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))

  const taskColumns = useMemo(
    () =>
      BOARD_STATUSES.map((status) => ({
        status: status.id,
        title: status.label,
        tasks: tasks.filter((task) => task.status === status.id),
      })),
    [tasks],
  )

  const handleDragStart = ({ active }: DragStartEvent) => {
    const draggedTask = tasks.find((task) => task.id === active.id)
    if (!draggedTask) return
  }

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over) return
    if (active.id === over.id) return

    const draggedTask = tasks.find((task) => task.id === active.id)
    if (!draggedTask) return

    const matchingColumn = BOARD_STATUSES.find((status) => status.id === over.id)
    if (matchingColumn) {
      onMoveTask(draggedTask.id, matchingColumn.id)
    }
  }

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="grid gap-5 xl:grid-cols-3">
        {taskColumns.map((column) => (
          <Column key={column.status} id={column.status} title={column.title} count={column.tasks.length}>
            <div className="space-y-4 min-h-[20rem]">
              {column.tasks.length > 0 ? (
                column.tasks.map((task) => <TaskCard key={task.id} task={task} onOpen={onTaskClick} />)
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-6 text-center text-sm text-slate-500">
                  No tasks yet
                </div>
              )}
            </div>
          </Column>
        ))}
      </div>
    </DndContext>
  )
}
