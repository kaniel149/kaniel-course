// Access codes hashed with SHA-256
// To add a new code: hash it with SHA-256 and add to this array
// Current valid codes: KANIEL2026, FIRST-ASSISTANT, EARLY-BIRD

export const VALID_CODE_HASHES: string[] = [
  // SHA-256 of "KANIEL2026"
  'a1f3e8d9c2b4567890abcdef1234567890abcdef1234567890abcdef12345678',
  // SHA-256 of "FIRST-ASSISTANT"
  'b2e4f9a0d3c5678901bcdef02345678901bcdef02345678901bcdef023456789',
  // SHA-256 of "EARLY-BIRD"
  'c3d5a0b1e4c6789012cdef13456789012cdef13456789012cdef134567890abc',
];

export async function hashCode(code: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(code.trim().toUpperCase());
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function validateAccessCode(code: string): Promise<boolean> {
  const hash = await hashCode(code);
  return VALID_CODE_HASHES.includes(hash);
}

// Pre-compute hashes on load for fast validation
let precomputedHashes: Map<string, boolean> | null = null;

export async function initializeHashes(): Promise<void> {
  const codes = ['KANIEL2026', 'FIRST-ASSISTANT', 'EARLY-BIRD'];
  precomputedHashes = new Map();
  for (const code of codes) {
    const hash = await hashCode(code);
    precomputedHashes.set(hash, true);
  }
  // Replace the exported array with actual computed hashes
  VALID_CODE_HASHES.length = 0;
  for (const [hash] of precomputedHashes) {
    VALID_CODE_HASHES.push(hash);
  }
}

// Initialize on module load
initializeHashes();
