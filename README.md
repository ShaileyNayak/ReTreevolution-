# 🌳 ReTreevolution

**AI-powered reforestation monitoring and carbon credit platform.**

## Quick Start

### Prerequisites

- Node.js 18+
- Python 3.9+
- npm 9+

### 1. Install Node Dependencies

```bash
npm install
```

### 2. Set Up Python Environment (AI Serving)

```bash
cd ai-models/serving
python -m venv venv
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate
pip install -r requirements.txt
```

### 3. Run Services

```bash
# Run frontend + backend concurrently
npm run dev

# Or run individually
npm run dev:frontend   # Vite dev server → http://localhost:5173
npm run dev:backend    # Express API     → http://localhost:4000

# AI Serving (separate terminal)
cd ai-models/serving
venv\Scripts\activate
uvicorn main:app --reload --port 8000   # → http://localhost:8000
```

## Project Structure

| Directory          | Description                              |
| ------------------ | ---------------------------------------- |
| `frontend/`        | React + Vite + Tailwind CSS dashboard    |
| `backend/`         | Node.js + Express REST API (ESM)         |
| `ai-models/`       | ML microservices & FastAPI inference      |
| `mobile-app/`      | React Native / Flutter field app         |
| `blockchain/`      | Carbon credit smart contracts (Hardhat)  |
| `data-pipeline/`   | ETL & satellite/IoT data ingestion       |
| `infra/`           | Docker, Kubernetes, Terraform, CI/CD     |
| `docs/`            | Documentation & architecture diagrams    |
| `tests/`           | Integration & end-to-end tests           |

## License

See [LICENSE](./LICENSE) for details.
