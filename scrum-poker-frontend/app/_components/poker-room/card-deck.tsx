'use client'

import { FIBONACCI_CARDS } from './constants'

interface CardDeckProps {
  selectedCard: string | null
  isDisabled: boolean
  onVote: (card: string) => void
}

export function CardDeck({ selectedCard, isDisabled, onVote }: CardDeckProps) {
  return (
    <footer className="border-t border-slate-800 bg-slate-900/60 px-6 py-5 backdrop-blur-sm">
      <div className="flex flex-wrap justify-center gap-2.5">
        {FIBONACCI_CARDS.map((card) => {
          const isSelected = selectedCard === card

          return (
            <button
              key={card}
              disabled={isDisabled}
              onClick={() => onVote(card)}
              className={`h-14 w-11 rounded-xl border text-base font-bold transition-all ${
                isDisabled
                  ? 'opacity-25 cursor-not-allowed bg-slate-900 border-slate-800 text-slate-600'
                  : 'hover:-translate-y-1'
              } ${
                isSelected && !isDisabled
                  ? 'border-emerald-400 bg-emerald-500 text-slate-950 font-black'
                  : 'border-slate-700 bg-slate-800 text-slate-200'
              }`}
            >
              {card}
            </button>
          )
        })}
      </div>
    </footer>
  )
}
