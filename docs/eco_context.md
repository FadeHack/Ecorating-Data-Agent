# Eco-Rating — Sustainability Data Agent: Project Context

---

## Project Overview

This project builds a **Sustainability Data Agent** — a full-stack AI-powered platform that answers natural language questions about corporate sustainability metrics.

Users interact with the system through a **chat interface**. The backend AI agent interprets user questions using a large language model (LLM) and determines which internal tools must be executed to retrieve the required information.

### Example User Questions

- *"What were Acme Corp's CO₂ emissions in 2023?"*
- *"Compare Acme Corp's 2022 and 2023 emissions."*
- *"Give me the ESG score for supplier GreenParts Ltd."*
- *"Which supplier has the better governance score: GreenParts or EcoSource?"*

Some queries require **multiple tool calls** and **reasoning across tool results** — the agent orchestrates this process transparently.

---

## Sustainability Domain Context

### Scope 1 Emissions

**Direct** greenhouse gas (GHG) emissions from sources owned or controlled by the organization.

Examples:
- Fuel combustion in company-owned vehicles
- Manufacturing equipment emissions
- On-site fuel burning (boilers, generators)

### Scope 2 Emissions

**Indirect** GHG emissions resulting from purchased electricity, heating, cooling, or steam consumed by the organization.

Although physical emissions occur at the energy producer, they are attributed to the consuming organization under Scope 2 accounting.

> Sustainability platforms track both Scope 1 and Scope 2 emissions to calculate a complete **corporate carbon footprint**.

---

## ESG Concept

**ESG** stands for **Environmental, Social, and Governance** — a framework used to evaluate the sustainability and ethical practices of companies and suppliers.

| Pillar | Factors |
|---|---|
| **Environmental** | Carbon emissions, energy efficiency, waste management |
| **Social** | Labor practices, employee wellbeing, community impact |
| **Governance** | Corporate transparency, ethics policies, board oversight |

ESG scores are typically **normalized between 0 and 100**, where higher scores indicate stronger sustainability performance.

---

## AI Agent Architecture

### Workflow

```
User Query
  → Backend API
    → LLM Agent
      → Tool Selection
        → Tool Execution
          → Result Aggregation
            → Final Response
```

The LLM determines which tool or tools must be executed based on the user's query. The system supports **multi-step reasoning**.

**Example:**

> *"Compare Acme Corp's 2022 and 2023 emissions"*

The agent should:
1. Call `get_emissions_data("Acme Corp", 2022)`
2. Call `get_emissions_data("Acme Corp", 2023)`
3. Compare and synthesize the two results into a coherent answer

---

## Tool Definitions

### Tool 1: `get_emissions_data(company, year)`

**Purpose:** Retrieve CO₂ emissions data for a company in a specific year.

**Inputs:**

| Parameter | Type   | Description              |
|-----------|--------|--------------------------|
| `company` | string | Name of the company      |
| `year`    | number | The year to query        |

**Example Output:**
```json
{
  "company": "Acme Corp",
  "year": 2023,
  "co2_emissions": 14250,
  "unit": "metric tons CO2e"
}
```

> Values are mock data but should resemble realistic sustainability metrics.

---

### Tool 2: `get_supplier_esg_score(supplier_name)`

**Purpose:** Retrieve ESG score and category breakdown for a supplier.

**Inputs:**

| Parameter       | Type   | Description           |
|-----------------|--------|-----------------------|
| `supplier_name` | string | Name of the supplier  |

**Example Output:**
```json
{
  "supplier": "GreenParts Ltd",
  "overall_score": 82,
  "environment": 85,
  "social": 78,
  "governance": 83
}
```

> ESG scoring evaluates the sustainability performance of supply chain partners.

---

## Technology Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js

### LLM Provider
- **Provider:** Groq API (OpenAI-compatible interface)
- **Primary Model:** `llama-3.3-70b-versatile`
- **Fallback Model:** `llama-3.1-8b-instant`

### Frontend
- **Framework:** React (initialized using Vite)
- **Purpose:** Lightweight chat interface for users to ask sustainability questions and view agent responses

### Data Layer
- **Database:** SQLite — stores conversation history to support follow-up questions

---

## System Components

| Component | Responsibility |
|---|---|
| **Backend API Server** | Handles incoming user queries; orchestrates the AI agent |
| **Agent Orchestrator** | Interacts with the LLM; manages tool call loops and result aggregation |
| **Tool Layer** | Contains functions that retrieve emissions data and supplier ESG scores |
| **Conversation Store** | Persists conversation history; enables follow-up question support |
| **Frontend Chat Interface** | Allows users to interact with the agent via a browser-based chat UI |

---

## Dockerization Requirements

The final application must be **fully containerized** for portable deployment.

### Required Docker Artifacts

| File | Purpose |
|---|---|
| `backend/Dockerfile` | Containerizes the Node.js/Express backend |
| `frontend/Dockerfile` | Containerizes the React/Vite frontend |
| `docker-compose.yml` | Orchestrates all services |

### `docker-compose` Services

- `frontend` — React chat UI
- `backend` — Node.js API + Agent Orchestrator
- `db` — Persistent SQLite volume mount

> **Note:** Docker configuration is documented here for planning purposes only. Implementation will occur in a later phase.

---

## Configuration Requirements

All sensitive and environment-specific values must be managed via **environment variables**. A centralized configuration module (`backend/config/index.js` or similar) should load and export these values.

### Required Environment Variables

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | API key for authenticating with the Groq LLM service |
| `MODEL_NAME` | Primary LLM model name (e.g. `llama-3.3-70b-versatile`) |
| `DATABASE_URL` | Path or connection string for the SQLite database |
| `PORT` | Port the backend server listens on (default: `3001`) |
| `NODE_ENV` | Environment flag (`development` / `production`) |

A `.env.example` file should be provided at the root of the `backend/` directory so developers can quickly configure their local environment.

---

*Document created: 2026-03-10 | Project: EcoRatings.ai Sustainability Agent*
