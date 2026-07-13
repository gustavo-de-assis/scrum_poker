'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { usePoker } from '@/hooks/usePoker'
import { useRoomStats } from '@/hooks/useRoomStats'
import { JoinForm } from '@/app/_components/join-form/join-form'
import { PokerRoom } from '@/app/_components/poker-room/poker-room'

function PokerContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const roomId = searchParams.get('roomId') || ''
  const userName = searchParams.get('name') || ''
  const isSpectator = searchParams.get('spectator') === 'true'

  const {
    room,
    isConnected,
    castVote,
    revealVotes,
    resetVotes,
    updateTaskTitle,
    archiveTask,
    startVoting,
    mySocketId
  } = usePoker(roomId, userName, isSpectator)

  const {
    average,
    median,
    consensus,
    lowestValue,
    highestValue,
    suggestedScore
  } = useRoomStats(room)

  const [selectedCard, setSelectedCard] = useState<string | null>(null)
  const [taskInput, setTaskInput] = useState('')
  const [finalScore, setFinalScore] = useState('?')

  const isScrumMaster = room?.creatorId === mySocketId

  useEffect(() => {
    if (room?.currentTaskTitle !== undefined) {
      setTaskInput(room.currentTaskTitle)
    }
  }, [room?.currentTaskTitle])

  useEffect(() => {
    if (room?.votingStarted === true && !room?.showVotes) {
      setSelectedCard(null)
    }
  }, [room?.votingStarted, room?.showVotes])

  useEffect(() => {
    setFinalScore(suggestedScore)
  }, [suggestedScore])

  const handleJoin = (id: string, name: string, spectator: boolean) => {
    router.push(
      `/?roomId=${id}&name=${encodeURIComponent(name)}&spectator=${spectator}`
    )
  }

  const handleTaskTitleChange = (title: string) => {
    setTaskInput(title)
    updateTaskTitle(title)
  }

  const handleVoteClick = (card: string) => {
    setSelectedCard(card)
    castVote(card)
  }

  const handleSaveToHistory = () => {
    archiveTask(finalScore)
    setSelectedCard(null)
  }

  const handleClear = () => {
    setSelectedCard(null)
    resetVotes()
  }

  if (!roomId || !userName) {
    return <JoinForm onJoin={handleJoin} />
  }

  if (!room) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-slate-400">
        <p className="animate-pulse text-sm">⚡ Conectando à sala...</p>
      </main>
    )
  }

  return (
    <PokerRoom
      room={room}
      roomId={roomId}
      mySocketId={mySocketId}
      isConnected={isConnected}
      isSpectator={isSpectator}
      isScrumMaster={isScrumMaster}
      selectedCard={selectedCard}
      taskInput={taskInput}
      finalScore={finalScore}
      average={average}
      median={median}
      consensus={consensus}
      lowestValue={lowestValue}
      highestValue={highestValue}
      onLeave={() => router.push('/')}
      onTaskTitleChange={handleTaskTitleChange}
      onStartVoting={startVoting}
      onRevealVotes={revealVotes}
      onClear={handleClear}
      onVote={handleVoteClick}
      onFinalScoreChange={setFinalScore}
      onSaveToHistory={handleSaveToHistory}
    />
  )
}

export default function PokerHome() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-slate-400">
          <p className="animate-pulse text-sm">Carregando Scrum Poker...</p>
        </main>
      }
    >
      <PokerContent />
    </Suspense>
  )
}
