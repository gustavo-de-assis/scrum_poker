'use client'

import { FormattedUser } from '@/hooks/usePoker'
import { UserCard } from './user-card'

interface UsersBoardProps {
  users: FormattedUser[]
  mySocketId: string | undefined
  creatorId: string
  showVotes: boolean
  consensus: boolean
  lowestValue: number | null
  highestValue: number | null
}

export function UsersBoard({
  users,
  mySocketId,
  creatorId,
  showVotes,
  consensus,
  lowestValue,
  highestValue,
}: UsersBoardProps) {
  return (
    <div className="grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
      {users.map((user) => {
        const isMe = user.id === mySocketId
        const isUserSM = creatorId === user.id

        const userNumericVote =
          user.vote && !isNaN(Number(user.vote)) ? Number(user.vote) : null

        const isLowest =
          showVotes &&
          !consensus &&
          lowestValue !== null &&
          userNumericVote === lowestValue

        const isHighest =
          showVotes &&
          !consensus &&
          highestValue !== null &&
          userNumericVote === highestValue

        return (
          <UserCard
            key={user.id}
            user={user}
            isMe={isMe}
            isUserSM={isUserSM}
            isLowest={isLowest}
            isHighest={isHighest}
            showVotes={showVotes}
          />
        )
      })}
    </div>
  )
}
