'use client'

interface TaskTitleBarProps {
  value: string
  isScrumMaster: boolean
  onChange: (title: string) => void
}

export function TaskTitleBar({ value, isScrumMaster, onChange }: TaskTitleBarProps) {
  return (
    <div className="bg-slate-900/40 border-b border-slate-800 px-8 py-3 flex gap-4 items-center">
      <input
        type="text"
        disabled={!isScrumMaster}
        placeholder={
          isScrumMaster
            ? 'Aguardando você digitar o título da tarefa...'
            : 'Aguardando o Scrum Master definir a tarefa...'
        }
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed"
      />
    </div>
  )
}
