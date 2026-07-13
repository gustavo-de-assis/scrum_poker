'use client'

interface RoomHeaderProps {
  roomName: string | undefined
  roomId: string
  isScrumMaster: boolean
  isSpectator: boolean
  isConnected: boolean
  onLeave: () => void
}

export function RoomHeader({
  roomName,
  roomId,
  isScrumMaster,
  isSpectator,
  isConnected,
  onLeave,
}: RoomHeaderProps) {
  const roleLabel = isScrumMaster
    ? '👑 Scrum Master'
    : isSpectator
      ? '👀 Espectador'
      : '🛠️ Desenvolvedor'

  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-8 py-4">
      <div>
        <h2 className="text-xl font-bold text-emerald-400">
          ♣️ {roomName || 'Carregando...'}
        </h2>
        <p className="text-xs text-slate-400">
          ID da Sala:{' '}
          <span className="font-mono bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">
            {roomId}
          </span>
        </p>
      </div>

      <div className="flex items-center space-x-4">
        <span className="text-xs bg-slate-800 px-2.5 py-1 rounded text-slate-300 border border-slate-700">
          Papel: {roleLabel}
        </span>

        <span
          className={`h-2.5 w-2.5 rounded-full ${
            isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'
          }`}
        />

        <button
          onClick={onLeave}
          className="rounded bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700"
        >
          Sair
        </button>
      </div>
    </header>
  )
}
