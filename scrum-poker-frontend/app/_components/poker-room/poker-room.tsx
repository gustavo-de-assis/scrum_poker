'use client'

import { FormattedRoom } from '@/hooks/usePoker'
import { RoomHeader } from './room-header'
import { TaskTitleBar } from './task-title-bar'
import { SmControls } from './sm-controls'
import { StatsPanel } from './stats-panel'
import { DivergenceLegend } from './divergence-legend'
import { UsersBoard } from './users-board'
import { CardDeck } from './card-deck'
import { HistorySidebar } from './history-sidebar'

interface PokerRoomProps {
  room: FormattedRoom
  roomId: string
  mySocketId: string | undefined
  isConnected: boolean
  isSpectator: boolean
  isScrumMaster: boolean
  selectedCard: string | null
  taskInput: string
  finalScore: string
  average: number
  median: number
  consensus: boolean
  lowestValue: number | null
  highestValue: number | null
  onLeave: () => void
  onTaskTitleChange: (title: string) => void
  onStartVoting: () => void
  onRevealVotes: () => void
  onClear: () => void
  onVote: (card: string) => void
  onFinalScoreChange: (score: string) => void
  onSaveToHistory: () => void
}

export function PokerRoom({
  room,
  roomId,
  mySocketId,
  isConnected,
  isSpectator,
  isScrumMaster,
  selectedCard,
  taskInput,
  finalScore,
  average,
  median,
  consensus,
  lowestValue,
  highestValue,
  onLeave,
  onTaskTitleChange,
  onStartVoting,
  onRevealVotes,
  onClear,
  onVote,
  onFinalScoreChange,
  onSaveToHistory
}: PokerRoomProps) {
  const isCardDeckDisabled = !!room.showVotes || !room.votingStarted

  const votingStatusText = !room.votingStarted
    ? '⏳ Aguardando o Scrum Master liberar a votação...'
    : room.showVotes
      ? '🏁 Votação encerrada para esta tarefa!'
      : '🃏 Votação liberada! Escolha a complexidade da tarefa:'

  return (
    <main className="flex min-h-screen bg-slate-950 text-slate-100 font-sans">
      <div className="flex flex-1 flex-col border-r border-slate-800">
        <RoomHeader
          roomName={room.name}
          roomId={roomId}
          isScrumMaster={isScrumMaster}
          isSpectator={isSpectator}
          isConnected={isConnected}
          onLeave={onLeave}
        />

        <TaskTitleBar
          value={taskInput}
          isScrumMaster={isScrumMaster}
          onChange={onTaskTitleChange}
        />

        <section className="flex flex-1 flex-col items-center justify-center p-8">
          {isScrumMaster && (
            <SmControls
              room={room}
              onStartVoting={onStartVoting}
              onRevealVotes={onRevealVotes}
              onClear={onClear}
            />
          )}

          {room.showVotes && (
            <StatsPanel
              average={average}
              median={median}
              consensus={consensus}
              hasTitle={!!room.currentTaskTitle}
              finalScore={finalScore}
              isScrumMaster={isScrumMaster}
              onFinalScoreChange={onFinalScoreChange}
              onSave={onSaveToHistory}
            />
          )}

          <DivergenceLegend
            show={room.showVotes && !consensus}
            lowestValue={lowestValue}
            highestValue={highestValue}
          />

          <UsersBoard
            users={room.users}
            mySocketId={mySocketId}
            creatorId={room.creatorId}
            showVotes={room.showVotes}
            consensus={consensus}
            lowestValue={lowestValue}
            highestValue={highestValue}
          />
        </section>

        <p className="mb-3 text-center text-sm font-medium text-slate-400">
          {votingStatusText}
        </p>

        {!isSpectator && (
          <CardDeck
            selectedCard={selectedCard}
            isDisabled={isCardDeckDisabled}
            onVote={onVote}
          />
        )}
      </div>

      <HistorySidebar history={room.history} />
    </main>
  )
}
