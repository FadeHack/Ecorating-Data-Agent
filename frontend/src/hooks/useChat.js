/**
 * hooks/useChat.js
 *
 * Custom React hook to manage the chat state, message history,
 * loading status, and interaction with the backend API.
 */

import { useState } from 'react';
import { agentApi } from '../services/api.service.js';

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [conversationId, setConversationId] = useState(null);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    // Immediately add user message to UI
    const userMessage = { role: 'user', content: text, id: Date.now() };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const result = await agentApi.submitQuery(text, conversationId);
      
      // Save new conversation ID if provided
      if (result.conversationId && !conversationId) {
        setConversationId(result.conversationId);
      }

      // Add agent response to UI
      const agentMessage = {
        role: 'assistant',
        content: result.response,
        toolCalls: result.toolCalls || [], // Array of tools used during reasoning
        id: Date.now() + 1,
      };

      setMessages((prev) => [...prev, agentMessage]);
    } catch (err) {
      console.error('Chat error:', err);
      setError(err.message || 'An error occurred while fetching the response.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadConversation = async (id) => {
    setIsLoading(true);
    setError(null);
    try {
      const history = await agentApi.getConversation(id);
      
      // Map backend message format to frontend format
      const formattedHistory = history.map((msg, idx) => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content,
        toolCalls: msg.toolCalls || [],
        id: Date.now() + idx,
      }));

      setMessages(formattedHistory);
      setConversationId(id);
    } catch (err) {
      console.error('Failed to load conversation:', err);
      setError('Failed to load conversation history.');
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setConversationId(null);
    setError(null);
  };

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearChat,
    loadConversation,
    conversationId
  };
}
