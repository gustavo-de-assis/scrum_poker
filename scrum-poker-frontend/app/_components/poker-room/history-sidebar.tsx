'use client'

import { HistoryTask } from '@/hooks/usePoker'

interface HistorySidebarProps {
  history: HistoryTask[]
}

export function HistorySidebar({ history }: HistorySidebarProps) {
  return (
    <aside className="w-80 bg-slate-900/90 p-6 flex flex-col h-screen overflow-y-auto">
      <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4">
        📋 Histórico
      </h3>

      <div className="flex-1 space-y-3">
        {history.length > 0 ? (
          history.map((task) => (
            <div
              key={task.id}
              className="bg-slate-950 border border-slate-800 rounded-lg p-3 flex justify-between items-center"
            >
              <div className="truncate pr-2">
                <p className="text-sm font-semibold text-slate-200 truncate">
                  {task.title}
                </p>
                <p className="text-[10px] text-slate-500">{task.votedAt}</p>
              </div>
              <div className="h-8 w-8 min-w-[32px] rounded bg-indigo-950/60 border border-indigo-800/40 flex items-center justify-center font-bold text-sm text-indigo-400">
                {task.finalScore}
              </div>
            </div>
          ))
        ) : (
          <div className="h-32 border border-dashed border-slate-800 rounded-xl flex items-center justify-center p-4 text-center">
            <p className="text-xs text-slate-500">Nenhuma tarefa pontuada.</p>
          </div>
        )}
      </div>
    </aside>
  )
}
