import type { TaskPriority, TaskStatus } from '../context/TaskContext'

export const TASKS_STORAGE_KEY = 'kanban_tasks'

export const BOARD_STATUSES: Array<{ id: TaskStatus; label: string }> = [
  { id: 'todo', label: 'To Do' },
  { id: 'inprogress', label: 'In Progress' },
  { id: 'done', label: 'Done' },
]

export const PRIORITY_OPTIONS: TaskPriority[] = ['High', 'Medium', 'Low']

export const priorityStyles: Record<TaskPriority, string> = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-yellow-100 text-yellow-800',
  Low: 'bg-emerald-100 text-emerald-700',
}
