export function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className={`field${error ? ' bad' : ''}`}>
      <span>{label}</span>
      {children}
      {error && <small className="msg" role="alert">{error}</small>}
    </label>
  )
}
