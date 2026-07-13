'use client'

interface DiverkgenceLegendProps {
  show: boolean
  lowestValue: number | null
  highestValue: number | null
}

export function DivergenceLegend({
  show,
  lowestValue,
  highestValue,
}: DiverkgenceLegendProps) {
  if (!show || lowestValue === null || highestValue === null) return null

  return (
    <div className="mb-4 flex gap-4 text-xs">
      <span className="text-red-400 font-medium bg-red-950/20 px-2 py-1 rounded border border-red-900/30">
        🔴 Menor ({lowestValue})
      </span>
      <span className="text-cyan-400 font-medium bg-cyan-950/20 px-2 py-1 rounded border border-cyan-900/30">
        🔵 Maior ({highestValue})
      </span>
    </div>
  )
}
