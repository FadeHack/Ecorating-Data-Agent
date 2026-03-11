/**
 * repositories/conversation.repository.js
 *
 * Data Access Layer for retrieving and saving conversation history.
 */

import db from './db.js';

export const conversationRepository = {
  /**
   * Retrieves conversation history.
   *
   * @param {string} id - The unique conversation ID
   * @returns {Array} Array of message objects (or empty array if not found)
   */
  getHistory(id) {
    if (!id) return [];

    try {
      const stmt = db.prepare('SELECT messages FROM conversations WHERE id = ?');
      const row = stmt.get(id);

      if (row && row.messages) {
        return JSON.parse(row.messages);
      }
    } catch (err) {
      console.error(`[ConversationRepository] Error retrieving history for ${id}:`, err);
    }

    return [];
  },

  /**
   * Saves or updates conversation history.
   *
   * @param {string} id - The unique conversation ID
   * @param {Array} messages - Full array of message objects to store
   */
  saveHistory(id, messages) {
    if (!id) return;

    try {
      const serialized = JSON.stringify(messages);
      const stmt = db.prepare(`
        INSERT INTO conversations (id, messages, updated_at)
        VALUES (?, ?, CURRENT_TIMESTAMP)
        ON CONFLICT(id) DO UPDATE SET
          messages = excluded.messages,
          updated_at = CURRENT_TIMESTAMP
      `);
      stmt.run(id, serialized);
    } catch (err) {
      console.error(`[ConversationRepository] Error saving history for ${id}:`, err);
    }
  },

  /**
   * Retrieves all conversations for the sidebar history.
   *
   * @returns {Array} List of conversations sorted by most recent
   */
  getAllHistory() {
    try {
      const stmt = db.prepare('SELECT id, messages, updated_at FROM conversations ORDER BY updated_at DESC');
      const rows = stmt.all();
      
      return rows.map(row => {
        let preview = "New Chat";
        try {
          const messages = JSON.parse(row.messages);
          const firstUserMsg = messages.find(m => m.role === 'user');
          if (firstUserMsg) {
            preview = firstUserMsg.content.substring(0, 40) + (firstUserMsg.content.length > 40 ? '...' : '');
          }
        } catch(e) {}
    
        return {
          id: row.id,
          updated_at: row.updated_at,
          preview
        };
      });
    } catch (err) {
      console.error('[ConversationRepository] Error retrieving all history:', err);
      return [];
    }
  },

  /**
   * Deletes a conversation from history.
   *
   * @param {string} id - The unique conversation ID
   */
  deleteHistory(id) {
    if (!id) return false;
    try {
      const stmt = db.prepare('DELETE FROM conversations WHERE id = ?');
      const info = stmt.run(id);
      return info.changes > 0;
    } catch (err) {
      console.error(`[ConversationRepository] Error deleting history for ${id}:`, err);
      return false;
    }
  },
};

export default conversationRepository;
