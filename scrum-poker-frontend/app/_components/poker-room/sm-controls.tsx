'use client'

import { FormattedRoom } from '@/hooks/usePoker'

interface SmControlsProps {
  room: FormattedRoom
  onStartVoting: () => void
  onRevealVotes: () => void
  onClear: () => void
}

export function SmControls({
  room,
  onStartVoting,
  onRevealVotes,
  onClear,
}: SmControlsProps) {
  const hasVoters = room.users.filter((u) => u.hasVoted).length > 0

  return (
    <div className="mb-6 flex flex-wrap gap-3 justify-center">
      <button
        onClick={onStartVoting}
        disabled={room.votingStarted && !room.showVotes}
        className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 disabled:opacity-40"
      >
        🚀 Liberar Votação
      </button>

      <button
        onClick={onRevealVotes}
        disabled={room.showVotes || !room.votingStarted || !hasVoters}
        className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 disabled:opacity-40"
      >
        👁️ Revelar Cartas
      </button>

      <button
        onClick={onClear}
        className="rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-semibold text-slate-300 border border-slate-700 hover:bg-slate-700"
      >
        🔄 Limpar Votos
      </button>
    </div>
  )
}
