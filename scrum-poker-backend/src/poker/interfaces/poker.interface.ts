export interface HistoryTask {
  id: string;
  title: string;
  finalScore: string;
  votedAt: string;
}

export interface User {
  id: string;
  name: string;
  vote: string | null;
  isSpectator: boolean;
}

export interface Room {
  id: string;
  name: string;
  creatorId: string;
  showVotes: boolean;
  votingStarted: boolean;
  currentTaskTitle: string;
  users: Map<string, User>;
  history: HistoryTask[];
}
export interface FormattedUser {
  id: string;
  name: string;
  isSpectator: boolean;
  hasVoted: boolean;
  vote: string | null;
}

export interface FormattedRoom {
  id: string;
  name: string;
  creatorId: string;
  showVotes: boolean;
  votingStarted: boolean;
  currentTaskTitle: string;
  users: FormattedUser[];
  history: HistoryTask[];
}
