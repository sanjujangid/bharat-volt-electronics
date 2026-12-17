/** The text input look shared by every form */
export const inputClass =
  'h-11 w-full rounded-lg border border-input bg-card px-3 text-[15px] outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus:border-ring focus-visible:ring-2 focus-visible:ring-ring/40'

/** A labelled control with an optional hint and an error the control points to with aria-describedby={`${id}-error`} */
export function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium">
        {label}
        {hint && <span className="text-xs font-normal text-muted-foreground">{hint}</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
