/** What every form parser returns: the clean data, or why it was refused */
export type ParseResult<T> =
  | { ok: true; data: T }
  | { ok: false; spam?: boolean; errors?: Record<string, string> }
