type ChatRole = 'user' | 'bot'

interface ChatMessage {
  id: string
  role: ChatRole
  text: string
}

export type { ChatRole, ChatMessage }
