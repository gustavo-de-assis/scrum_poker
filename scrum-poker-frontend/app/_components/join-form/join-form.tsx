'use client'

import { useState } from 'react'

interface JoinFormProps {
  onJoin: (roomId: string, name: string, spectator: boolean) => void
}

export function JoinForm({ onJoin }: JoinFormProps) {
  const [inputName, setInputName] = useState('')
  const [inputRoomId, setInputRoomId] = useState('')
  const [isSpec, setIsSpec] = useState(false)
  const [isCreating, setIsCreating] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputName.trim() || !inputRoomId.trim()) return
    const spectator = isCreating ? true : isSpec
    onJoin(inputRoomId.trim(), inputName.trim(), spectator)
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-900 p-6 text-slate-100">
      <div className="w-full max-w-md rounded-2xl bg-slate-800 p-8 shadow-xl border border-slate-700">
        <h1 className="mb-6 text-center text-3xl font-bold tracking-tight text-emerald-400">
          ♠️ Scrum Poker
        </h1>

        <div className="flex border-b border-slate-700 mb-6">
          <button
            onClick={() => setIsCreating(true)}
            className={`flex-1 pb-3 text-sm font-semibold transition-colors ${
              isCreating
                ? 'text-emerald-400 border-b-2 border-emerald-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            👑 Criar como SM
          </button>
          <button
            onClick={() => setIsCreating(false)}
            className={`flex-1 pb-3 text-sm font-semibold transition-colors ${
              !isCreating
                ? 'text-emerald-400 border-b-2 border-emerald-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🚪 Entrar na Sala
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Seu Nome
            </label>
            <input
              type="text"
              required
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              placeholder={
                isCreating ? 'Ex: Scrum Master Gustavo' : 'Ex: Dev Silva'
              }
              className="w-full rounded-lg bg-slate-700 px-4 py-2.5 text-slate-100 border border-slate-600 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              ID da Sala
            </label>
            <input
              type="text"
              required
              value={inputRoomId}
              onChange={(e) => setInputRoomId(e.target.value)}
              placeholder="Ex: squad-financeiro"
              className="w-full rounded-lg bg-slate-700 px-4 py-2.5 text-slate-100 border border-slate-600 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {!isCreating && (
            <div className="flex items-center space-x-2 pt-2">
              <input
                type="checkbox"
                id="spectator"
                checked={isSpec}
                onChange={(e) => setIsSpec(e.target.checked)}
                className="h-4 w-4 rounded bg-slate-700 border-slate-600 text-emerald-500"
              />
              <label
                htmlFor="spectator"
                className="text-sm font-medium text-slate-300 cursor-pointer select-none"
              >
                Entrar apenas como espectador (Ex: PO / Stakeholder)
              </label>
            </div>
          )}

          <button
            type="submit"
            className="w-full mt-4 rounded-lg bg-emerald-500 py-3 font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
          >
            {isCreating ? 'Criar e Iniciar Sessão' : 'Entrar na Sala'}
          </button>
        </form>
      </div>
    </main>
  )
}
