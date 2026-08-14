import { AlertTriangle, X } from 'lucide-react'

interface ErrorBannerProps {
  error: string
  onDismiss: () => void
}

function ErrorBanner({ error, onDismiss }: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="mx-3 mb-1 flex shrink-0 items-start gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200 sm:mx-6 sm:mb-2"
    >
      <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <p className="min-w-0 flex-1 break-words">{error}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss error"
        className="-mr-1 grid size-6 shrink-0 place-items-center rounded-full text-red-300 transition-colors hover:bg-red-500/20 hover:text-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
      >
        <X className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  )
}

export default ErrorBanner
