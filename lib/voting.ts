import votingData from "../data/voting.json";

export type VotingState = {
  status: "setup" | "open" | "closed" | "finalized";
  eligibility: string;
  oneVotePerVoter: boolean;
  anonymousChoices: boolean;
  openedAt: string | null;
  closedAt: string | null;
  finalizedWinner: string;
  votes: Record<string, number>;
};

export function getVoting(): VotingState {
  return votingData as VotingState;
}

export function isVotingOpen() {
  return getVoting().status === "open";
}
