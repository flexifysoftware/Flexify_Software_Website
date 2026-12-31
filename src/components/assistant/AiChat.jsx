import { useEffect, useRef, useState } from 'react'
import { sendChatMessage } from '@/api/chatApi'
import Icon from '@/components/ui/Icon'
import { chatWelcomeMessage, quickPrompts } from '@/data/chatbot'
import { cn } from '@/utils/cn'

let nextId = 1
const createMessage = (role, text) => ({ id: nextId++, role, text })

/** Chat view inside the AI Assist panel. Replies come from POST /chat (src/api/chatApi.js). */
export default function AiChat() {
  const [messages, setMessages] = useState(() => [createMessage('assistant', chatWelcomeMessage)])
  const [input, setInput] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const logRef = useRef(null)

  // Keep the newest message in view.
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [messages, isThinking])

  async function ask(question) {
    const text = question.trim()
    if (!text || isThinking) return

    const history = messages.map(({ role, text: messageText }) => ({ role, text: messageText }))
    setMessages((previous) => [...previous, createMessage('user', text)])
    setInput('')
    setIsThinking(true)

    try {
      const reply = await sendChatMessage(text, history)
      setMessages((previous) => [...previous, createMessage('assistant', reply)])
    } catch {
      setMessages((previous) => [
        ...previous,
        createMessage(
          'assistant',
          'Sorry, the assistant is unavailable right now. Please switch to Support to reach our team directly.',
        ),
      ])
    } finally {
      setIsThinking(false)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    ask(input)
  }

  return (
    <div className="p-4 flex flex-col gap-3">
      <div ref={logRef} className="flex flex-col gap-2.5 max-h-56 overflow-y-auto pr-1" aria-live="polite">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              'p-2.5 rounded-md text-body-sm',
              message.role === 'user'
                ? 'bg-primary-container text-on-primary-container self-end max-w-[85%]'
                : 'bg-surface-container border border-outline-variant text-on-surface self-start max-w-[90%]',
            )}
          >
            {message.text}
          </div>
        ))}
        {isThinking && (
          <div className="p-2.5 rounded-md bg-surface-container border border-outline-variant text-body-sm text-on-surface-variant self-start">
            Thinking…
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {quickPrompts.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => ask(item.prompt)}
            disabled={isThinking}
            className="px-2.5 py-1 rounded-full bg-surface-container border border-outline-variant hover:border-tertiary text-label-sm text-on-surface-variant hover:text-tertiary transition-colors disabled:opacity-60"
          >
            {item.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask a quick question..."
          aria-label="Ask Flexify AI Assistant"
          maxLength={500}
          className="flex-1 min-w-0 px-3 py-2 bg-surface-container border border-outline-variant text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-tertiary focus-visible:ring-2 focus-visible:ring-primary"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={isThinking || !input.trim()}
          className="w-9 h-9 bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary inline-flex items-center justify-center shrink-0 transition-colors disabled:opacity-60"
        >
          <Icon name="send" className="text-title-md" />
        </button>
      </form>
    </div>
  )
}
