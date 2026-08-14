import type { ChatMessage } from '../types/chat.ts'

interface MessageBubbleProps {
  message: ChatMessage
}

function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={
          isUser
            ? 'max-w-[85%] rounded-2xl rounded-br-md bg-teal-500 px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words text-teal-950 sm:max-w-[75%]'
            : 'max-w-[85%] rounded-2xl rounded-bl-md bg-neutral-800 px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words text-neutral-100 ring-1 ring-inset ring-white/5 sm:max-w-[75%]'
        }
      >
        {message.text}
      </div>
    </div>
  )
}

export default MessageBubble
