import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(todo.title)

  function startEditing() {
    setTitle(todo.title)
    setEditing(true)
  }

  async function handleSave(e) {
    e.preventDefault()
    const next = title.trim()
    if (!next) return
    const saved = await onEdit(todo, next)
    if (saved) setEditing(false)
  }

  if (editing) {
    return (
      <li className="px-4 py-3">
        <form onSubmit={handleSave} className="flex items-center gap-2">
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label={`Change the text of ${todo.title}`}
            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-1.5 focus:border-indigo-500 focus:outline-none"
          />
          <button className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700">
            Save
          </button>
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
        </form>
      </li>
    )
  }

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo)}
        className="size-5 accent-indigo-600"
      />
      <span className={`flex-1 ${todo.done ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
        {todo.title}
      </span>
      <button onClick={startEditing} className="text-sm text-slate-400 hover:text-indigo-600">
        Edit
      </button>
      <button
        onClick={() => onDelete(todo)}
        className="text-sm text-slate-400 hover:text-red-600"
        aria-label={`Delete ${todo.title}`}
      >
        Delete
      </button>
    </li>
  )
}
