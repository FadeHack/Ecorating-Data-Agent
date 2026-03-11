/**
 * agents/agent.orchestrator.js
 *
 * AI Agent Orchestrator.
 *
 * Manages the full agentic loop:
 *   1. Build messages with system prompt + conversation history + user query
 *   2. Call the LLM with available tools
 *   3. If the LLM requests tool calls → execute them → append results → loop
 *   4. Return the final natural language response
 *
 * Supports multi-step reasoning (e.g. compare emissions across two years).
 */

import { chatCompletion } from '../services/groq.service.js';
import { TOOL_DEFINITIONS, executeTool } from '../tools/tool.registry.js';
import { SYSTEM_PROMPT } from '../prompts/agent.prompt.js';

const MAX_TOOL_ITERATIONS = 5; // Safety cap to prevent infinite loops
const MAX_HISTORY_MESSAGES = 10; // Prevent context window overflow

/**
 * Run the agent for a single user query.
 *
 * @param {string} userMessage        - The user's natural language question
 * @param {Array}  conversationHistory - Previous messages from the conversation store
 * @returns {Promise<{response: string, toolCalls: Array}>}
 */
export async function runAgent(userMessage, conversationHistory = []) {
  // Truncate history and strip out custom UI properties like toolCalls
  // to perfectly conform to the OpenAI/Groq API message standard.
  const recentHistory = conversationHistory
    .slice(-MAX_HISTORY_MESSAGES)
    .map(({ role, content }) => ({ role, content }));

  // Build the full messages array
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...recentHistory,
    { role: 'user', content: userMessage },
  ];

  const executedToolCalls = []; // Track which tools were called (for transparency)
  let iterations = 0;

  // Agentic loop
  while (iterations < MAX_TOOL_ITERATIONS) {
    iterations++;

    console.log(`[Agent] Iteration ${iterations} — calling LLM with ${messages.length} messages`);

    const responseMessage = await chatCompletion(messages, TOOL_DEFINITIONS);

    // If no tool calls → LLM has a final answer
    if (!responseMessage.tool_calls || responseMessage.tool_calls.length === 0) {
      console.log('[Agent] Final response generated after', iterations, 'iteration(s)');
      return {
        response: responseMessage.content,
        toolCalls: executedToolCalls,
      };
    }

    // Append the assistant's message (with tool_calls) to messages
    messages.push(responseMessage);

    // Execute each tool the LLM requested
    for (const toolCall of responseMessage.tool_calls) {
      const toolName = toolCall.function.name;
      const toolArgs = JSON.parse(toolCall.function.arguments);

      console.log(`[Agent] Executing tool: ${toolName}`, toolArgs);

      const toolResult = executeTool(toolName, toolArgs);

      executedToolCalls.push({
        tool: toolName,
        args: toolArgs,
        result: toolResult,
      });

      // Append the tool result to messages so the LLM can reason over it
      messages.push({
        role: 'tool',
        tool_call_id: toolCall.id,
        content: JSON.stringify(toolResult),
      });
    }
    // Loop: LLM will now process the tool results and either call more tools or respond
  }

  // If we hit the iteration cap, return a safe fallback
  console.warn('[Agent] Hit max tool iteration limit');
  return {
    response: 'I was unable to complete this query within the allowed reasoning steps. Please try rephrasing your question.',
    toolCalls: executedToolCalls,
  };
}
