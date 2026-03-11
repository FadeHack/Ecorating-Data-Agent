/**
 * services/groq.service.js
 *
 * Groq LLM API client wrapper.
 * Provides a clean interface for the agent orchestrator
 * to make chat completion calls with tool support.
 */

import Groq from 'groq-sdk';
import config from '../config/index.js';

const groq = new Groq({ apiKey: config.groqApiKey });

/**
 * Send a chat completion request to the Groq LLM.
 *
 * @param {Array}  messages  - Conversation messages array (OpenAI format)
 * @param {Array}  tools     - Tool definitions for function calling
 * @param {string} model     - Model override (optional)
 * @returns {Promise<object>} The raw LLM response message
 */
export async function chatCompletion(messages, tools = [], model = null) {
  const selectedModel = model || config.modelName;

  try {
    const response = await groq.chat.completions.create({
      model: selectedModel,
      messages,
      tools: tools.length > 0 ? tools : undefined,
      tool_choice: tools.length > 0 ? 'auto' : undefined,
      temperature: 0.3,
      max_tokens: 1024,
    });

    return response.choices[0].message;
  } catch (err) {
    // Fallback to a smaller model if primary fails
    if (selectedModel === config.modelName && config.fallbackModelName) {
      console.warn(`[GroqService] Primary model failed, falling back to ${config.fallbackModelName}`);
      return chatCompletion(messages, tools, config.fallbackModelName);
    }
    throw err;
  }
}

export default { chatCompletion };
