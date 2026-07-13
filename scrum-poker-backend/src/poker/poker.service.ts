import { Injectable } from '@nestjs/common';
import {
  Room,
  User,
  FormattedRoom,
  FormattedUser,
} from './interfaces/poker.interface';

@Injectable()
export class PokerService {
  private rooms: Map<string, Room> = new Map();

  createRoom(roomId: string, name: string, creatorId: string): FormattedRoom {
    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, {
        id: roomId,
        name,
        creatorId,
        showVotes: false,
        votingStarted: false,
        currentTaskTitle: '',
        users: new Map(),
        history: [],
      });
    }
    return this.getRoomFormatted(roomId);
  }

  joinRoom(roomId: string, user: Omit<User, 'vote'>): FormattedRoom {
    if (!this.rooms.has(roomId)) {
      this.createRoom(roomId, `Sala de ${user.name}`, user.id);
    }
    const room = this.rooms.get(roomId)!;
    room.users.set(user.id, { ...user, vote: null });
    return this.getRoomFormatted(roomId);
  }

  removeUser(
    socketId: string,
  ): { roomId: string; updatedRoom: FormattedRoom | null } | null {
    for (const [roomId, room] of this.rooms.entries()) {
      if (room.users.has(socketId)) {
        room.users.delete(socketId);
        if (room.users.size === 0) {
          this.rooms.delete(roomId);
          return { roomId, updatedRoom: null };
        }
        return { roomId, updatedRoom: this.getRoomFormatted(roomId) };
      }
    }
    return null;
  }

  castVote(roomId: string, socketId: string, vote: string): FormattedRoom {
    const room = this.rooms.get(roomId);
    if (room) {
      const user = room.users.get(socketId);
      if (user && !user.isSpectator) {
        user.vote = vote;
      }
    }
    return this.getRoomFormatted(roomId);
  }

  startVoting(roomId: string): FormattedRoom {
    const room = this.rooms.get(roomId);
    if (room) {
      room.votingStarted = true;
      room.showVotes = false;
    }
    return this.getRoomFormatted(roomId);
  }

  revealVotes(roomId: string): FormattedRoom {
    const room = this.rooms.get(roomId);
    if (room) {
      room.showVotes = true;
    }
    return this.getRoomFormatted(roomId);
  }

  updateTaskTitle(roomId: string, title: string): FormattedRoom {
    const room = this.rooms.get(roomId);
    if (room) {
      room.currentTaskTitle = title;
    }
    return this.getRoomFormatted(roomId);
  }

  archiveTask(roomId: string, finalScore: string): FormattedRoom {
    const room = this.rooms.get(roomId);
    if (room && room.currentTaskTitle) {
      const now = new Date();
      room.history.unshift({
        id: Math.random().toString(36).substring(2, 9),
        title: room.currentTaskTitle,
        finalScore,
        votedAt: now.toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      });

      room.showVotes = false;
      room.votingStarted = false;
      room.currentTaskTitle = '';
      for (const user of room.users.values()) {
        user.vote = null;
      }
    }
    return this.getRoomFormatted(roomId);
  }

  resetVotes(roomId: string): FormattedRoom {
    const room = this.rooms.get(roomId);
    if (room) {
      room.showVotes = false;
      room.votingStarted = false;
      for (const user of room.users.values()) {
        user.vote = null;
      }
    }
    return this.getRoomFormatted(roomId);
  }

  private getRoomFormatted(roomId: string): FormattedRoom {
    const room = this.rooms.get(roomId);
    if (!room) throw new Error('Sala não encontrada');

    const usersArray: FormattedUser[] = Array.from(room.users.values()).map(
      (user) => ({
        id: user.id,
        name: user.name,
        isSpectator: user.isSpectator,
        hasVoted: !!user.vote,
        vote: room.showVotes ? user.vote : null,
      }),
    );

    return {
      id: room.id,
      name: room.name,
      creatorId: room.creatorId,
      showVotes: room.showVotes,
      votingStarted: room.votingStarted,
      currentTaskTitle: room.currentTaskTitle,
      users: usersArray,
      history: room.history,
    };
  }
}
