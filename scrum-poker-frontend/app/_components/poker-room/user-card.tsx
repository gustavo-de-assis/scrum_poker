'use client'

import { FormattedUser } from '@/hooks/usePoker'

interface UserCardProps {
  user: FormattedUser
  isMe: boolean
  isUserSM: boolean
  isLowest: boolean
  isHighest: boolean
  showVotes: boolean
}

export function UserCard({
  user,
  isMe,
  isUserSM,
  isLowest,
  isHighest,
  showVotes
}: UserCardProps) {
  const cardBorder = isLowest
    ? 'border-red-500 bg-slate-900/40'
    : isHighest
      ? 'border-cyan-500 bg-slate-900/40'
      : isMe
        ? 'border-emerald-500/40 bg-slate-900/60'
        : 'border-slate-800 bg-slate-900/20'

  const voteBorder = isLowest
    ? 'border-red-500 text-red-400'
    : isHighest
      ? 'border-cyan-500 text-cyan-400'
      : user.hasVoted && !showVotes
        ? 'bg-indigo-950/40 border-indigo-500'
        : 'bg-slate-950 border-slate-800'

  const statusLabel = isUserSM
    ? 'Facilitador'
    : user.isSpectator
      ? 'Espectador'
      : isLowest
        ? 'Voto mais baixo'
        : isHighest
          ? 'Voto mais alto'
          : user.hasVoted
            ? 'Votou'
            : 'Pensando'

  return (
    <div
      className={`flex flex-col items-center justify-between rounded-xl border p-4 transition-all duration-200 relative overflow-hidden ${cardBorder}`}
    >
      {isUserSM && (
        <span className="absolute top-0 right-0 bg-amber-500 text-[8px] font-black text-slate-950 px-1.5 py-0.5 rounded-bl uppercase">
          👑 SM
        </span>
      )}
      {isLowest && !isUserSM && (
        <span className="absolute top-0 right-0 bg-red-500 text-[8px] font-bold text-white px-1.5 py-0.5 rounded-bl uppercase">
          Menor
        </span>
      )}
      {isHighest && !isUserSM && (
        <span className="absolute top-0 right-0 bg-cyan-500 text-[8px] font-bold text-white px-1.5 py-0.5 rounded-bl uppercase">
          Maior
        </span>
      )}

      <span className="text-sm font-medium text-slate-300 truncate w-full text-center px-2">
        {user.name}{' '}
        {isMe && (
          <span className="text-xs text-emerald-400 font-normal">(Você)</span>
        )}
      </span>

      <div
        className={`my-3 flex h-20 w-14 items-center justify-center rounded-lg border-2 text-2xl font-bold transition-all ${voteBorder}`}
      >
        {user.isSpectator ? (
          <span className="text-xs text-slate-400 font-normal">
            {isUserSM ? '👑' : '👀'}
          </span>
        ) : showVotes ? (
          <span>{user.vote || '-'}</span>
        ) : user.hasVoted ? (
          <span className="text-indigo-400 text-xl animate-pulse">🃏</span>
        ) : (
          <span className="text-slate-700 font-normal text-sm">...</span>
        )}
      </div>

      <span className="text-xs text-slate-500">{statusLabel}</span>
    </div>
  )
}
