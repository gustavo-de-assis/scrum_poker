'use client'

import { useEffect, useState, useRef } from 'react'
import { io, Socket } from 'socket.io-client'

export interface HistoryTask {
  id: string
  title: string
  finalScore: string
  votedAt: string
}

export interface FormattedUser {
  id: string
  name: string
  isSpectator: boolean
  hasVoted: boolean
  vote: string | null
}

export interface FormattedRoom {
  id: string
  name: string
  creatorId: string
  showVotes: boolean
  votingStarted: boolean
  currentTaskTitle: string
  users: FormattedUser[]
  history: HistoryTask[]
}

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL

export function usePoker(roomId: string, name: string, isSpectator: boolean) {
  const socketRef = useRef<Socket | null>(null)
  const [room, setRoom] = useState<FormattedRoom | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [mySocketId, setMySocketId] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (!roomId || !name) return

    const socket = io(SOCKET_URL)
    socketRef.current = socket

    socket.on('connect', () => {
      setIsConnected(true)
      setMySocketId(socket.id)
      socket.emit('joinRoom', { roomId, name, isSpectator })
    })

    socket.on('roomUpdated', (updatedRoom: FormattedRoom) => {
      setRoom(updatedRoom)
    })

    socket.on('disconnect', () => {
      setIsConnected(false)
      setMySocketId(undefined)
    })

    return () => {
      socket.disconnect()
    }
  }, [roomId, name, isSpectator])

  const castVote = (vote: string) => {
    socketRef.current?.emit('castVote', { roomId, vote })
  }

  const revealVotes = () => {
    socketRef.current?.emit('revealVotes', { roomId })
  }

  const resetVotes = () => {
    socketRef.current?.emit('resetVotes', { roomId })
  }

  const updateTaskTitle = (title: string) => {
    socketRef.current?.emit('updateTaskTitle', { roomId, title })
  }

  const archiveTask = (finalScore: string) => {
    socketRef.current?.emit('archiveTask', { roomId, finalScore })
  }

  const startVoting = () => {
    socketRef.current?.emit('startVoting', { roomId })
  }

  return {
    room,
    isConnected,
    castVote,
    revealVotes,
    resetVotes,
    updateTaskTitle,
    archiveTask,
    startVoting,
    mySocketId
  }
}
