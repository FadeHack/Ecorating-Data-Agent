/**
 * tools/emissions.tool.js
 *
 * Tool: get_emissions_data(company, year)
 *
 * Returns mock CO₂ emissions data for a given company and year.
 * Values are realistic sustainability metrics (metric tons CO2e).
 */

// Mock emissions database — simulates a real data store
const EMISSIONS_DATA = {
  'acme corp': {
    2021: { scope1: 8400, scope2: 4100, total: 12500 },
    2022: { scope1: 8900, scope2: 4200, total: 13100 },
    2023: { scope1: 9600, scope2: 4650, total: 14250 },
  },
  'greenparts ltd': {
    2021: { scope1: 1200, scope2: 980, total: 2180 },
    2022: { scope1: 1100, scope2: 870, total: 1970 },
    2023: { scope1: 950,  scope2: 740, total: 1690 },
  },
  'ecosource': {
    2021: { scope1: 2300, scope2: 1600, total: 3900 },
    2022: { scope1: 2100, scope2: 1450, total: 3550 },
    2023: { scope1: 1950, scope2: 1280, total: 3230 },
  },
  'techforge industries': {
    2021: { scope1: 15200, scope2: 7800, total: 23000 },
    2022: { scope1: 14800, scope2: 7200, total: 22000 },
    2023: { scope1: 13500, scope2: 6800, total: 20300 },
  },
};

/**
 * Retrieve CO₂ emissions data for a company in a specific year.
 *
 * @param {string} company - Company name
 * @param {number} year    - Year to query
 * @returns {object}       Emissions data or an error object
 */
export function get_emissions_data({ company, year }) {
  const key = company.toLowerCase().trim();
  const companyData = EMISSIONS_DATA[key];

  if (!companyData) {
    return {
      error: true,
      message: `No emissions data found for "${company}". Available companies: Acme Corp, GreenParts Ltd, EcoSource, TechForge Industries.`,
    };
  }

  const yearData = companyData[Number(year)];

  if (!yearData) {
    const availableYears = Object.keys(companyData).join(', ');
    return {
      error: true,
      message: `No emissions data for ${company} in ${year}. Available years: ${availableYears}.`,
    };
  }

  return {
    company,
    year: Number(year),
    scope1_emissions: yearData.scope1,
    scope2_emissions: yearData.scope2,
    co2_emissions: yearData.total,
    unit: 'metric tons CO2e',
  };
}

/** OpenAI-compatible tool definition for the LLM */
export const emissionsToolDefinition = {
  type: 'function',
  function: {
    name: 'get_emissions_data',
    description:
      'Retrieve Scope 1, Scope 2, and total CO₂ emissions data for a company in a given year. Use this when the user asks about a company\'s carbon emissions, CO₂ output, or carbon footprint.',
    parameters: {
      type: 'object',
      properties: {
        company: {
          type: 'string',
          description: 'The name of the company (e.g. "Acme Corp")',
        },
        year: {
          type: 'number',
          description: 'The year for which to retrieve emissions data (e.g. 2023)',
        },
      },
      required: ['company', 'year'],
    },
  },
};
