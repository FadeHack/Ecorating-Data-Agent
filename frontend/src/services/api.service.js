/**
 * services/api.service.js
 *
 * API client to connect the frontend to the backend Node.js server.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const agentApi = {
  /**
   * Send a query to the AI agent.
   *
   * @param {string} message - The user's question
   * @param {string|null} conversationId - Optional session ID for follow-ups
   * @returns {Promise<object>} The agent response, tool calls, and conversation ID
   */
  async submitQuery(message, conversationId = null) {
    const response = await fetch(`${API_BASE_URL}/agent/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message, conversationId }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to connect to the agent.');
    }

    return response.json();
  },

  /**
   * Fetch a list of all historical conversations.
   * @returns {Promise<Array>} Array of conversations containing ID and preview
   */
  async getConversations() {
    const response = await fetch(`${API_BASE_URL}/agent/conversations`);
    if (!response.ok) throw new Error('Failed to load conversations');
    const data = await response.json();
    return data.conversations || [];
  },

  /**
   * Fetch the full message history for a specific conversation.
   * @param {string} id - The conversation ID
   * @returns {Promise<Array>} Array of message history
   */
  async getConversation(id) {
    const response = await fetch(`${API_BASE_URL}/agent/conversations/${id}`);
    if (!response.ok) throw new Error('Failed to load conversation history');
    const data = await response.json();
    return data.messages || [];
  },

  /**
   * Deletes a specific conversation history.
   *
   * @param {string} conversationId
   * @returns {Promise<Object>} success message
   */
  async deleteConversation(conversationId) {
    const response = await fetch(`${API_BASE_URL}/agent/conversations/${conversationId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to delete conversation');
    }

    return await response.json();
  }
};
