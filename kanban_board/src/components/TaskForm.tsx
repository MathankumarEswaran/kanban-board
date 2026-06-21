import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import type { TaskPriority, TaskStatus } from '../context/TaskContext'
import { BOARD_STATUSES, PRIORITY_OPTIONS } from '../utils/constants'

interface TaskFormValues {
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  tags: string
}

interface Props {
  initialValues?: TaskFormValues
  onSubmit: (values: Omit<TaskFormValues, 'tags'> & { tags: string[] }) => void
  submitLabel: string
  onCancel?: () => void
}

export default function TaskForm({ initialValues, onSubmit, submitLabel, onCancel }: Props) {
  const [values, setValues] = useState<TaskFormValues>(
    initialValues ?? {
      title: '',
      description: '',
      status: 'todo',
      priority: 'Medium',
      tags: '',
    },
  )
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({})

  const tagList = useMemo(
    () => values.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean),
    [values.tags],
  )

  const handleChange = (field: keyof TaskFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: typeof errors = {}
    if (!values.title.trim()) nextErrors.title = 'Title is required.'
    if (!values.description.trim()) nextErrors.description = 'Description is required.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      status: values.status,
      priority: values.priority,
      tags: tagList,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-900">Task Title</label>
        <input
          type="text"
          value={values.title}
          onChange={(event) => handleChange('title', event.target.value)}
          className="mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          placeholder="Add a short title"
        />
        {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-900">Description</label>
        <textarea
          value={values.description}
          onChange={(event) => handleChange('description', event.target.value)}
          className="mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          rows={4}
          placeholder="Describe the task"
        />
        {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-900">Status</label>
          <select
            value={values.status}
            onChange={(event) => handleChange('status', event.target.value)}
            className="mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          >
            {BOARD_STATUSES.map((status) => (
              <option key={status.id} value={status.id}>
                {status.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900">Priority</label>
          <select
            value={values.priority}
            onChange={(event) => handleChange('priority', event.target.value)}
            className="mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          >
            {PRIORITY_OPTIONS.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-900">Tags</label>
        <input
          type="text"
          value={values.tags}
          onChange={(event) => handleChange('tags', event.target.value)}
          className="mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          placeholder="Separate tags with commas"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
