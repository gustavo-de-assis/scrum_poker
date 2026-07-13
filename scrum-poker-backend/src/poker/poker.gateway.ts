import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { PokerService } from './poker.service';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class PokerGateway implements OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private readonly pokerService: PokerService) {}

  handleDisconnect(client: Socket) {
    const result = this.pokerService.removeUser(client.id);
    if (result && result.updatedRoom) {
      this.server.to(result.roomId).emit('roomUpdated', result.updatedRoom);
    }
  }

  @SubscribeMessage('joinRoom')
  handleJoinRoom(
    @MessageBody() data: { roomId: string; name: string; isSpectator: boolean },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(data.roomId);

    const updatedRoom = this.pokerService.joinRoom(data.roomId, {
      id: client.id,
      name: data.name,
      isSpectator: data.isSpectator,
    });

    this.server.to(data.roomId).emit('roomUpdated', updatedRoom);
  }

  @SubscribeMessage('castVote')
  handleCastVote(
    @MessageBody() data: { roomId: string; vote: string },
    @ConnectedSocket() client: Socket,
  ) {
    const updatedRoom = this.pokerService.castVote(
      data.roomId,
      client.id,
      data.vote,
    );
    this.server.to(data.roomId).emit('roomUpdated', updatedRoom);
  }

  @SubscribeMessage('revealVotes')
  handleRevealVotes(@MessageBody() data: { roomId: string }) {
    const updatedRoom = this.pokerService.revealVotes(data.roomId);
    this.server.to(data.roomId).emit('roomUpdated', updatedRoom);
  }

  @SubscribeMessage('resetVotes')
  handleResetVotes(@MessageBody() data: { roomId: string }) {
    const updatedRoom = this.pokerService.resetVotes(data.roomId);
    this.server.to(data.roomId).emit('roomUpdated', updatedRoom);
  }

  @SubscribeMessage('updateTaskTitle')
  handleUpdateTaskTitle(
    @MessageBody() data: { roomId: string; title: string },
  ) {
    const updatedRoom = this.pokerService.updateTaskTitle(
      data.roomId,
      data.title,
    );
    this.server.to(data.roomId).emit('roomUpdated', updatedRoom);
  }

  @SubscribeMessage('archiveTask')
  handleArchiveTask(
    @MessageBody() data: { roomId: string; finalScore: string },
  ) {
    const updatedRoom = this.pokerService.archiveTask(
      data.roomId,
      data.finalScore,
    );
    this.server.to(data.roomId).emit('roomUpdated', updatedRoom);
  }

  @SubscribeMessage('startVoting')
  handleStartVoting(@MessageBody() data: { roomId: string }) {
    const updatedRoom = this.pokerService.startVoting(data.roomId);
    this.server.to(data.roomId).emit('roomUpdated', updatedRoom);
  }
}
