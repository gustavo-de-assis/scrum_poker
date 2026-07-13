'use client'

import { useMemo } from 'react'
import { FormattedRoom } from './usePoker'
import { FIBONACCI_NUMBERS } from '@/app/_components/poker-room/constants'

export interface RoomStats {
  average: number
  median: number
  consensus: boolean
  lowestValue: number | null
  highestValue: number | null
  suggestedScore: string
}

export function useRoomStats(room: FormattedRoom | null): RoomStats {
  const stats = useMemo<RoomStats>(() => {
    const empty: RoomStats = {
      average: 0,
      median: 0,
      consensus: false,
      lowestValue: null,
      highestValue: null,
      suggestedScore: '?'
    }

    if (!room || !room.showVotes) return empty

    const numericVotes = room.users
      .map((u) => u.vote)
      .filter((v): v is string => !!v && !isNaN(Number(v)))
      .map(Number)

    if (numericVotes.length === 0) return empty

    const sum = numericVotes.reduce((acc, val) => acc + val, 0)
    const average = Math.round((sum / numericVotes.length) * 10) / 10

    const sorted = [...numericVotes].sort((a, b) => a - b)
    const mid = Math.floor(sorted.length / 2)
    const median =
      sorted.length % 2 !== 0
        ? sorted[mid]
        : (sorted[mid - 1] + sorted[mid]) / 2

    const activeVotes = room.users
      .filter((u) => !u.isSpectator && u.vote)
      .map((u) => u.vote)
    const consensus =
      activeVotes.length > 0 && activeVotes.every((v) => v === activeVotes[0])

    const lowestValue = Math.min(...numericVotes)
    const highestValue = Math.max(...numericVotes)

    const closest = FIBONACCI_NUMBERS.reduce((prev, curr) =>
      Math.abs(curr - average) < Math.abs(prev - average) ? curr : prev
    )
    const suggestedScore = average > 0 ? String(closest) : '?'

    return {
      average,
      median,
      consensus,
      lowestValue,
      highestValue,
      suggestedScore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [room?.showVotes, room?.users])

  return stats
}
