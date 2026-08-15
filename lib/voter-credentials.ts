import { createHash, randomBytes } from "node:crypto";

export type VoterCredential = { id: string; grade: number; codeHash: string; used: boolean; createdAt: string };
export type VoterRegistry = { voters: VoterCredential[] };

export function hashVoterCode(code: string) { return createHash("sha256").update(code.trim().toUpperCase()).digest("hex"); }
export function generateVoterCode() { return randomBytes(6).toString("hex").toUpperCase(); }
export function eligibleGrade(grade: number) { return Number.isInteger(grade) && grade >= 6; }
export function verifyVoter(registry: VoterRegistry, code: string) {
  const voter = registry.voters.find(v => v.codeHash === hashVoterCode(code) && !v.used);
  return voter && eligibleGrade(voter.grade) ? voter : null;
}
