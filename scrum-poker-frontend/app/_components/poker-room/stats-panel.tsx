'use client'

interface StatsPanelProps {
  average: number
  median: number
  consensus: boolean
  hasTitle: boolean
  finalScore: string
  isScrumMaster: boolean
  onFinalScoreChange: (score: string) => void
  onSave: () => void
}

export function StatsPanel({
  average,
  median,
  consensus,
  hasTitle,
  finalScore,
  isScrumMaster,
  onFinalScoreChange,
  onSave
}: StatsPanelProps) {
  return (
    <div className="w-full max-w-4xl mb-6 bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col gap-4 animate-fadeIn">
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="border-r border-slate-800">
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
            Média
          </p>
          <p className="text-2xl font-bold text-indigo-400">{average}</p>
        </div>

        <div className="border-r border-slate-800">
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
            Mediana
          </p>
          <p className="text-2xl font-bold text-teal-400">{median}</p>
        </div>

        <div>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
            Consenso?
          </p>
          <p
            className={`text-2xl font-bold ${
              consensus ? 'text-emerald-400' : 'text-amber-500'
            }`}
          >
            {consensus ? '🎉 Sim!' : '⚖️ Divergência'}
          </p>
        </div>
      </div>

      {hasTitle && (
        <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-end sm:items-center justify-between gap-4 text-left">
          <div className="flex-1 w-full">
            <label className="block text-xs text-slate-400 font-medium mb-1.5">
              {isScrumMaster
                ? 'Defina a pontuação final acordada (Livre):'
                : 'Pontuação sendo definida pelo SM:'}
            </label>
            <input
              type="text"
              disabled={!isScrumMaster}
              value={finalScore}
              onChange={(e) => onFinalScoreChange(e.target.value)}
              placeholder="Ex: 11..."
              className="w-full max-w-xs bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 font-bold focus:outline-none focus:border-indigo-500 disabled:opacity-70"
            />
          </div>

          {isScrumMaster && (
            <button
              onClick={onSave}
              disabled={!finalScore.trim()}
              className="w-full sm:w-auto whitespace-nowrap bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm px-5 py-2.5 rounded-lg transition-colors shadow-md disabled:opacity-40"
            >
              💾 Confirmar Pontuação ({finalScore || '?'}) & Próxima
            </button>
          )}
        </div>
      )}
    </div>
  )
}
