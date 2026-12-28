// Issue covers are drawn in code. June 2026 is burgundy and August 2026 is
// teal; later issues rotate through this list.
const INKS = ["#164A58", "#5B2A33", "#2C4A3A", "#28385E", "#4A2F52", "#67481F", "#3B474D"];

export function coverInk(year: number, volumeNumber: number, issueNumber: number): string {
  if (year === 2026) return issueNumber === 2 ? INKS[0] : INKS[1];
  return INKS[(volumeNumber * 2 + issueNumber) % INKS.length];
}
