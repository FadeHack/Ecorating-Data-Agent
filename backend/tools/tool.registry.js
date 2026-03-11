/**
 * tools/tool.registry.js
 *
 * Central tool registry.
 * Maps tool names to their handler functions and
 * exports the combined list of tool definitions for the LLM.
 */

import { get_emissions_data, emissionsToolDefinition } from './emissions.tool.js';
import { get_supplier_esg_score, esgToolDefinition } from './esg.tool.js';

/**
 * Registry maps tool name (as the LLM will call it)
 * to the actual handler function.
 */
const TOOL_HANDLERS = {
  get_emissions_data,
  get_supplier_esg_score,
};

/**
 * Full list of tool definitions to pass to the LLM
 * so it knows which tools are available.
 */
export const TOOL_DEFINITIONS = [
  emissionsToolDefinition,
  esgToolDefinition,
];

/**
 * Execute a tool by name with provided arguments.
 *
 * @param {string} toolName - Name of the tool to execute
 * @param {object} args     - Parsed arguments for the tool
 * @returns {object}        Tool result (or error object)
 */
export function executeTool(toolName, args) {
  const handler = TOOL_HANDLERS[toolName];

  if (!handler) {
    return {
      error: true,
      message: `Unknown tool: "${toolName}". Available tools: ${Object.keys(TOOL_HANDLERS).join(', ')}.`,
    };
  }

  // ─── Input Validation (AI Safety) ───
  // LLMs occasionally hallucinate data types or omit required fields.
  if (toolName === 'get_emissions_data') {
    if (!args.company || typeof args.company !== 'string') {
      return { error: true, message: 'Missing or invalid "company" name string.' };
    }
    if (!args.year || typeof args.year !== 'number') {
      // Auto-cast strings like "2023" to number 2023 if the LLM made a mistake
      const parsedYear = Number(args.year);
      if (isNaN(parsedYear)) return { error: true, message: 'Missing or invalid "year" number.' };
      args.year = parsedYear;
    }
  }

  if (toolName === 'get_supplier_esg_score') {
    if (!args.supplier_name || typeof args.supplier_name !== 'string') {
      return { error: true, message: 'Missing or invalid "supplier_name" string.' };
    }
  }

  try {
    return handler(args);
  } catch (err) {
    console.error(`[ToolRegistry] Error executing tool "${toolName}":`, err);
    return {
      error: true,
      message: `Tool "${toolName}" encountered an error: ${err.message}`,
    };
  }
}
