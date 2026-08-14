import { MessageCircle } from 'lucide-react'

function ChatHeader() {
  return (
    <header className="flex shrink-0 items-center gap-3 border-b border-white/5 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
      <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-teal-500/10 text-teal-400 ring-1 ring-inset ring-teal-500/20 sm:size-12">
        <MessageCircle className="size-5 sm:size-6" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h1 className="truncate text-base font-semibold tracking-tight text-neutral-50 sm:text-lg">
          Gemini Chat
        </h1>
        <p className="truncate text-xs text-neutral-400 sm:text-sm">Your AI assistant</p>
      </div>
    </header>
  )
}

export default ChatHeader
