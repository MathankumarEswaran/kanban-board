import { useState } from 'react'
import Navbar from './components/Navbar'
import Board from './components/Board'
import TaskForm from './components/TaskForm'
import TaskModal from './components/TaskModal'
import { TaskProvider, useTaskContext, type Task } from './context/TaskContext'

function AppContent() {
  const { tasks, addTask, updateTask, deleteTask, moveTask } = useTaskContext()
  const [activeTask, setActiveTask] = useState<Task | null>(null)

  const handleAddTask = (values: Omit<Task, 'id' | 'createdAt'>) => {
    addTask(values)
  }

  const handleSaveTask = (task: Task) => {
    updateTask(task)
    setActiveTask(task)
  }

  const handleDeleteTask = (taskId: string) => {
    const confirmed = window.confirm('Delete this task? This action cannot be undone.')
    if (confirmed) {
      deleteTask(taskId)
      setActiveTask(null)
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] bg-white p-6 shadow-lg">
            <div className="mb-6 space-y-3">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Create Task</p>
              <h2 className="text-3xl font-semibold text-slate-950">Add a new task</h2>
            </div>
            <TaskForm submitLabel="Create Task" onSubmit={handleAddTask} />
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-lg">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Kanban board</p>
                <h2 className="text-3xl font-semibold text-slate-950">Tasks overview</h2>
              </div>
              <p className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-medium text-slate-700">
                {tasks.length} task{tasks.length === 1 ? '' : 's'} total
              </p>
            </div>
            <Board tasks={tasks} onTaskClick={setActiveTask} onMoveTask={moveTask} />
          </div>
        </section>
      </main>

      <TaskModal
        task={activeTask}
        visible={Boolean(activeTask)}
        onClose={() => setActiveTask(null)}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
      />
    </div>
  )
}

export default function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  )
}
