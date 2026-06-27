export async function hashPassword(password: string): Promise<string> {
  const salt = 'seed-static-salt-bv2025' // Standardized salt matching the seed script
  const encoder = new TextEncoder()
  const data = encoder.encode(password + salt)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return `${salt}:${hashArray.map(b => b.toString(16).padStart(2, '0')).join('')}`
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const computedHash = await hashPassword(password)
  return computedHash === hash
}

export function generateSessionToken(): string {
  return crypto.randomUUID()
}
