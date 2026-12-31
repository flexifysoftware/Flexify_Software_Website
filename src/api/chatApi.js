import { api } from './client'
import { ENDPOINTS } from './endpoints'

/**
 * Sends one message to the AI assistant.
 * @param {string} message  the visitor's question
 * @param {{ role: 'user' | 'assistant', text: string }[]} history  earlier messages (for context)
 * @returns {Promise<string>} the assistant's reply text
 */
export async function sendChatMessage(message, history = []) {
  const response = await api.post(ENDPOINTS.chat, { message, history })
  return response.data.reply
}
