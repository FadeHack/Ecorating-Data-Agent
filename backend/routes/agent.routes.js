/**
 * routes/agent.routes.js
 *
 * Express router for the AI agent endpoint.
 *
 * POST /agent/query
 * Body: { message: string, conversationId?: string }
 *
 * Returns: { response: string, toolCalls: Array, conversationId: string }
 */

import { Router } from 'express';
import crypto from 'crypto';
import { runAgent } from '../agents/agent.orchestrator.js';
import { conversationRepository } from '../repositories/conversation.repository.js';

const router = Router();

/**
 * GET /agent/conversations
 * Fetch all historical conversations for the sidebar.
 */
router.get('/conversations', (req, res) => {
  try {
    const history = conversationRepository.getAllHistory();
    res.json({ conversations: history });
  } catch (error) {
    res.status(500).json({ error: 'Database error fetching conversations.' });
  }
});

/**
 * GET /agent/conversations/:id
 * Fetch a specific conversation.
 */
router.get('/conversations/:id', (req, res) => {
  try {
    const messages = conversationRepository.getHistory(req.params.id);
    res.json({ messages });
  } catch (error) {
    res.status(500).json({ error: 'Database error loading conversation.' });
  }
});

/**
 * DELETE /agent/conversations/:id
 * Delete a specific conversation.
 */
router.delete('/conversations/:id', (req, res) => {
  try {
    const success = conversationRepository.deleteHistory(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Conversation not found.' });
    }
    res.json({ message: 'Conversation deleted successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Database error deleting conversation.' });
  }
});

/**
 * POST /agent/query
 *
 * Accepts a user message and returns the agent's response.
 * Optionally accepts a conversationId for follow-up queries
 * (conversation history will be added in Phase 4 — Conversation Memory).
 */
router.post('/query', async (req, res) => {
  const { message, conversationId } = req.body;

  // Validate input
  if (!message || typeof message !== 'string' || message.trim() === '') {
    return res.status(400).json({
      error: 'Missing or invalid "message" in request body.',
    });
  }

  console.log(`[Route] Received query: "${message.slice(0, 100)}..." (conversationId: ${conversationId || 'none'})`);

  try {
    const sessionId = conversationId || crypto.randomUUID();
    
    // Load conversation history from SQLite using conversationId
    const conversationHistory = conversationRepository.getHistory(sessionId);

    const { response, toolCalls } = await runAgent(message.trim(), conversationHistory);

    // Persist user message and agent response to SQLite
    const updatedHistory = [
      ...conversationHistory,
      { role: 'user', content: message.trim() },
      { role: 'assistant', content: response, toolCalls: toolCalls || [] }
    ];
    conversationRepository.saveHistory(sessionId, updatedHistory);

    return res.json({
      response,
      toolCalls,
      conversationId: sessionId,
    });
  } catch (err) {
    console.error('[Route] Agent error:', err);
    return res.status(500).json({
      error: 'The agent encountered an error processing your query. Please try again.',
    });
  }
});

export default router;
