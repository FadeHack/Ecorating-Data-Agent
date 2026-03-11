# EcoRatings AI Agent

![EcoRatings](frontend/public/ecoratinglogo_bg.png)

A fully autonomous, full-stack AI orchestrator designed for environmental data analysis. The system features a custom inference engine powered by **Groq** (LLeMA-3.1-8b) and intelligent server-side tool execution, wrapped in a beautiful, enterprise-grade React frontend matching the official EcoRatings purple aesthetics.

## Features
*   **Multi-Step Agentic Reasoning**: The backend orchestrator intelligently determines when to call internal tools or when to respond with natural language.
*   **Persistent SQLite Memory**: Chat conversations, complete with their internal system tool calls, are permanently stored in a lightweight SQLite database.
*   **Reasoning Panel Drawer**: A sleek, collapsable right-side overlay in the UI exposes the raw arguments and JSON outputs for every tool executed by the LLM, providing full architectural transparency.
*   **Dynamic Tool Ecosystem**: 
    1.  `get_emissions_data`: Fetches Scope 1, 2, and 3 footprint data by region/year.
    2.  `get_supplier_esg_score`: Evaluates supplier risk profiles and returns compliance scores.
    3.  `check_compliance`: Audits regulatory criteria (e.g., CBAM, CSRD).
    4.  `get_current_weather`: Live climate data utility.
*   **Dark Mode Glassmorphism UI**: Tailwind CSS interface customized to precisely match the `#A259FF` brand color palette. Responsive sidebar, smooth animations, and Markdown-rendered intelligent answers.

## Tech Stack
*   **Frontend**: React (Vite), Tailwind CSS, React-Markdown, React-Icons
*   **Backend**: Node.js, Express, Better-SQLite3
*   **LLM Provider**: Groq API (`llama-3.1-8b-instant`)

---

## 🚀 Getting Started

You can run the application either directly on your machine using Node.js or via our automated Docker setup.

### Option A: Local Development (Node.js)

**1. Acquire API Key**
You must obtain a free API key from Groq to power the central intelligence orchestrator.
1. Sign up/log in at [https://console.groq.com](https://console.groq.com)
2. Generate a new API key from the "API Keys" section.

**2. Setup Environment Variables**
Create `.env` files in both the `frontend` and `backend` directories.

*In `backend/.env`:*
```env
# Essential Setup
PORT=3001
GROQ_API_KEY=gsk_your_api_key_here

# Core LLM Definitions
MODEL_NAME=llama-3.3-70b-versatile
FALLBACK_MODEL_NAME=llama-3.1-8b-instant

# Path to the persistent memory SQLite file
DATABASE_URL=./data/eco_rating.db
```

*In `frontend/.env.development`:*
```env
VITE_API_URL=http://localhost:3001
```

**3. Start the Backend**
```bash
cd backend
npm install
npm run dev
```

**3. Start the Frontend**
```bash
cd frontend
npm install
npm run dev
```
Navigate to `http://localhost:5173` in your browser.

---

### Option B: Docker Deployment

The fastest way to spin up the entire application stack is via Docker Compose.

**1. Set up your Root Environment Variable**
Ensure you have a `.env` in the `backend/` folder containing your `GROQ_API_KEY`. The Docker Compose file automatically exposes this to the backend container.

**2. Build and Run**
From the root directory of the project, run:
```bash
docker-compose up --build
```
This will automatically:
1. Build the Node.js backend API image (exposing port 3001).
2. Build the Vite React frontend image (exposing port 5173).

Navigate to `http://localhost:5173` and start analyzing!

---

## 🧠 Architecture & Decisions

### 1. Technical Choices
*   **Architecture Pattern (MVCS)**: The backend follows a strict Model-View-Controller-Service pattern (with React acting as the View). Logic is cleanly isolated into HTTP `routes`, specialized business `services`, LLM `agents`, and database `repositories`. This makes testing and expanding the API trivial.
*   **Separation of Concerns**: Kept the frontend (Vite/React) strictly focused on presentation and state, while the backend (Express/Node.js) handles orchestration and data. This decoupled approach ensures either side can scale or be swapped independently.
*   **Custom Agent Orchestrator**: Instead of using heavy, opinionated frameworks like LangChain, I built a lightweight `while()` loop orchestrator using Groq's native tool-calling. This gives us total control over the reasoning loop and easily handles multi-step queries (e.g., comparing emissions across different years).
*   **Transparent Reasoning Layer**: To build trust with sustainability analysts, I added an interactive "Reasoning Drawer." The backend pipes raw JSON inputs and outputs for every tool directly to the frontend so users can verify exactly where the AI sourced its data.
*   **Persistent State**: Integrated `better-sqlite3` to natively track conversation histories. This allows for dynamic retrieval and maintains tight context for follow-up questions across sessions.

### 2. Tradeoffs
*   **SQLite vs. Managed DB**: To keep the repository lightweight and portable, I opted for a local SQLite file. For a production deployment serving multiple organizations, I'd migrate this to PostgreSQL with row-level security.
*   **REST vs. WebSockets**: The agent query endpoint operates over standard HTTP POST. While structurally simpler, upgrading to WebSockets or Server-Sent Events (SSE) in the future would provide a better UX by streaming the LLM's response token-by-token.
*   **Mock Tooling**: The current tool registry relies on hardcoded data maps. They mimic real-world external APIs but bypass actual network latency.

### 3. Future Roadmap
*   **Response Streaming (SSE)**: Implement real-time token streaming to make the chat feel instantaneous.
*   **Authentication**: Wrap routes in JWT-based login (e.g., Auth0) and link conversation tables to distinct user IDs.
*   **Document RAG**: Add native Retrieval-Augmented Generation tools to let the agent natively parse and query PDF Sustainability Reports (CSRD docs).
*   **Production Hardening**: Introduce Winston/Morgan logging, robust rate-limiting, and an automated CI/CD pipeline for the Docker containers.
