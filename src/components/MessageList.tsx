import { useEffect, useRef } from 'react'
import { MessageCircle } from 'lucide-react'
import type { ChatMessage } from '../types/chat.ts'
import MessageBubble from './MessageBubble.tsx'
import TypingIndicator from './TypingIndicator.tsx'

interface MessageListProps {
  history: ChatMessage[]
  loading: boolean
}

function MessageList({ history, loading }: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = scrollRef.current
    if (element === null) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollTo({ top: element.scrollHeight, behavior: reduced ? 'auto' : 'smooth' })
  }, [history, loading])

  const isEmpty = history.length === 0 && !loading

  return (
    <div
      ref={scrollRef}
      role="log"
      aria-live="polite"
      aria-relevant="additions text"
      aria-label="Conversation"
      tabIndex={0}
      className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-4 py-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-400 sm:gap-4 sm:px-6 sm:py-6"
    >
      {isEmpty ? (
        <div className="m-auto flex max-w-xs flex-col items-center gap-3 px-4 text-center sm:max-w-sm">
          <span className="grid size-14 place-items-center rounded-2xl bg-teal-500/10 text-teal-400 ring-1 ring-inset ring-teal-500/20 sm:size-16">
            <MessageCircle className="size-7 sm:size-8" aria-hidden="true" />
          </span>
          <p className="text-base font-medium text-neutral-200 sm:text-lg">
            Start the conversation
          </p>
          <p className="text-sm text-neutral-500">
            Ask a question below and your assistant will reply.
          </p>
        </div>
      ) : (
        <>
          {history.map((item) => (
            <MessageBubble key={item.id} message={item} />
          ))}
          {loading && <TypingIndicator />}
        </>
      )}
    </div>
  )
}

export default MessageList
