/**
 * tools/esg.tool.js
 *
 * Tool: get_supplier_esg_score(supplier_name)
 *
 * Returns mock ESG scores for a given supplier.
 * Scores are normalized 0–100 across Environmental, Social, Governance pillars.
 */

// Mock ESG database — simulates a real supplier scoring platform
const ESG_DATA = {
  'greenparts ltd': {
    overall_score: 82,
    environment: 85,
    social: 78,
    governance: 83,
    rating: 'A',
    last_assessed: '2024-Q3',
  },
  'ecosource': {
    overall_score: 76,
    environment: 72,
    social: 80,
    governance: 76,
    rating: 'B+',
    last_assessed: '2024-Q2',
  },
  'acme corp': {
    overall_score: 61,
    environment: 54,
    social: 68,
    governance: 61,
    rating: 'B-',
    last_assessed: '2024-Q1',
  },
  'techforge industries': {
    overall_score: 48,
    environment: 40,
    social: 55,
    governance: 49,
    rating: 'C+',
    last_assessed: '2023-Q4',
  },
};

/**
 * Retrieve ESG score breakdown for a supplier.
 *
 * @param {string} supplier_name - Supplier name
 * @returns {object} ESG scores or an error object
 */
export function get_supplier_esg_score({ supplier_name }) {
  const key = supplier_name.toLowerCase().trim();
  const data = ESG_DATA[key];

  if (!data) {
    return {
      error: true,
      message: `No ESG data found for "${supplier_name}". Available suppliers: GreenParts Ltd, EcoSource, Acme Corp, TechForge Industries.`,
    };
  }

  return {
    supplier: supplier_name,
    overall_score: data.overall_score,
    environment: data.environment,
    social: data.social,
    governance: data.governance,
    rating: data.rating,
    last_assessed: data.last_assessed,
    score_range: '0–100 (higher is better)',
  };
}

/** OpenAI-compatible tool definition for the LLM */
export const esgToolDefinition = {
  type: 'function',
  function: {
    name: 'get_supplier_esg_score',
    description:
      'Retrieve the ESG (Environmental, Social, Governance) score and breakdown for a supplier. Use this when the user asks about a supplier\'s ESG rating, sustainability score, governance score, environmental performance, or social responsibility metrics.',
    parameters: {
      type: 'object',
      properties: {
        supplier_name: {
          type: 'string',
          description: 'The name of the supplier (e.g. "GreenParts Ltd")',
        },
      },
      required: ['supplier_name'],
    },
  },
};
