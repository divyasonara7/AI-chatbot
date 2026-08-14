import { Send } from 'lucide-react'
import type { FormEvent } from 'react'

interface ChatInputProps {
  message: string
  loading: boolean
  onMessageChange: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

function ChatInput({ message, loading, onMessageChange, onSubmit }: ChatInputProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex shrink-0 items-center gap-2 border-t border-white/5 px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:gap-3 sm:px-6 sm:py-4"
    >
      <label htmlFor="chat-message" className="sr-only">
        Message
      </label>
      <input
        id="chat-message"
        name="message"
        type="text"
        autoComplete="off"
        placeholder="Type your message..."
        value={message}
        disabled={loading}
        onChange={(event) => onMessageChange(event.target.value)}
        className="min-w-0 flex-1 rounded-full border border-neutral-700 bg-neutral-800 px-4 py-3 text-base text-neutral-100 transition-colors placeholder:text-neutral-500 hover:border-neutral-600 focus-visible:border-teal-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 disabled:cursor-not-allowed disabled:opacity-60 sm:px-5"
      />
      <button
        type="submit"
        aria-label="Send message"
        disabled={loading || message.trim().length === 0}
        className="grid size-11 shrink-0 place-items-center rounded-full bg-teal-500 text-teal-950 transition-colors hover:bg-teal-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 active:scale-95 disabled:cursor-not-allowed disabled:bg-teal-500/40 disabled:text-teal-950/50 disabled:active:scale-100 sm:size-12"
      >
        <Send className="size-5" aria-hidden="true" />
      </button>
    </form>
  )
}

export default ChatInput
