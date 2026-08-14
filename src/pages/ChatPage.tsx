import { useState } from 'react'
import type { FormEvent } from 'react'
import type { ChatMessage } from '../types/chat.ts'
import ChatHeader from '../components/ChatHeader.tsx'
import MessageList from '../components/MessageList.tsx'
import ErrorBanner from '../components/ErrorBanner.tsx'
import ChatInput from '../components/ChatInput.tsx'

function ChatPage() {
  const [history, setHistory] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const text = message.trim()
    if (text === '' || loading) return

    const userMessage: ChatMessage = { id: crypto.randomUUID(), role: 'user', text }
    setHistory((previous) => [...previous, userMessage])
    setMessage('')
    setError(null)
    setLoading(true)

    try {
      // TODO: replace this mock with the Gemini API call.
      const reply = await new Promise<string>((resolve) => {
        setTimeout(() => resolve(`You said: "${text}"`), 900)
      })
      setHistory((previous) => [
        ...previous,
        { id: crypto.randomUUID(), role: 'bot', text: reply },
      ])
    } catch {
      setError('Something went wrong while sending your message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-dvh w-full justify-center bg-neutral-950 p-0 sm:p-4 md:p-6">
      <main className="flex h-full min-h-0 w-full max-w-2xl flex-col overflow-hidden bg-neutral-900 sm:rounded-3xl sm:ring-1 sm:shadow-2xl sm:ring-white/10 md:max-w-3xl md:rounded-[2rem] lg:max-w-4xl">
        <ChatHeader />
        <MessageList history={history} loading={loading} />
        {error !== null && <ErrorBanner error={error} onDismiss={() => setError(null)} />}
        <ChatInput
          message={message}
          loading={loading}
          onMessageChange={setMessage}
          onSubmit={handleSubmit}
        />
      </main>
    </div>
  )
}

export default ChatPage
