# 🌳 ReTreevolution

**AI-powered environmental monitoring platform for reforestation, carbon tracking, and impact measurement.**

[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-Latest-blue.svg)](https://react.dev/)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Installation](#installation)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)

---

## 🌍 Overview

ReTreevolution is an AI-powered environmental monitoring platform designed to revolutionize reforestation efforts and carbon credit management. By combining satellite imagery analysis, IoT sensor data, and machine learning, the platform provides real-time monitoring, impact assessment, and transparent carbon credit tracking through blockchain technology.

**Mission:** Leverage AI and blockchain to make environmental monitoring accessible, transparent, and impactful for organizations and communities worldwide.

---

## ✨ Key Features

### 🤖 AI-Powered Monitoring
- **Satellite Image Analysis**: Computer vision models detect tree growth, forest health, and carbon sequestration
- **ML-Based Predictions**: Forecast reforestation success rates and carbon offset potential
- **Real-time Alerts**: Receive notifications for environmental anomalies and opportunities

### 📊 Dashboard & Analytics
- **Interactive Web Dashboard**: Track reforestation projects in real-time
- **Performance Metrics**: Monitor tree survival rates, carbon credits, and ROI
- **Data Visualization**: Geospatial mapping and time-series analytics

### ⛓️ Blockchain Integration
- **Smart Contracts**: Transparent carbon credit issuance and trading
- **Immutable Records**: Tamper-proof environmental impact documentation
- **Token Economics**: Native token for incentivizing participation

### 📱 Mobile Application
- **Field Data Collection**: On-site tree planting and monitoring
- **Offline Capabilities**: Work in remote areas without connectivity
- **Real-time Sync**: Automatic data synchronization when online

### 🔐 Enterprise Features
- **Role-Based Access Control**: Granular permission management
- **JWT Authentication**: Secure API access
- **Stripe Integration**: Support donations and carbon credit purchases

### 🔄 Data Pipeline
- **ETL Services**: Extract, transform, and load satellite & IoT data
- **Real-time Processing**: Stream data from field sensors
- **Analytics Engine**: Generate actionable insights from raw data

---

## 🛠 Technology Stack

| Component | Technologies |
|-----------|--------------|
| **Frontend** | React 18, Vite, Tailwind CSS, Mapbox GL, Chart.js |
| **Backend** | Node.js (ESM), Express, Prisma, PostgreSQL |
| **AI/ML** | Python, FastAPI, TensorFlow/PyTorch, scikit-learn |
| **Mobile** | React Native / Flutter |
| **Blockchain** | Solidity, Hardhat, Ethereum |
| **DevOps** | Docker, Docker Compose, Kubernetes, Terraform |
| **CI/CD** | GitHub Actions, automated testing |
| **Cloud** | AWS/GCP support via Terraform |

---

## 📁 Project Structure

```
ReTreevolution-/
├── frontend/                 # React + Vite web application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom React hooks
│   │   └── styles/          # Tailwind CSS configuration
│   └── package.json
│
├── backend/                  # Node.js Express API
│   ├── src/
│   │   ├── routes/          # API endpoints
│   │   ├── controllers/     # Business logic
│   │   ├── middleware/      # Auth, error handling
│   │   ├── models/          # Prisma schemas
│   │   └── services/        # Database & external services
│   ├── prisma/
│   │   ├── schema.prisma    # Database schema
│   │   └── seed.js          # Seed data
│   └── package.json
│
├── ai-models/                # Machine Learning services
│   ├── serving/
│   │   ├── main.py          # FastAPI application
│   │   ├── models/          # ML model definitions
│   │   ├── utils/           # Helper utilities
│   │   └── requirements.txt
│   └── notebooks/           # Jupyter notebooks for experimentation
│
├── mobile-app/              # React Native / Flutter field application
│   ├── src/
│   └── package.json
│
├── blockchain/              # Smart contracts & Web3 integration
│   ├── contracts/           # Solidity smart contracts
│   ├── scripts/             # Deployment & interaction scripts
│   ├── test/                # Contract tests
│   └── hardhat.config.js
│
├── data-pipeline/           # ETL & data ingestion
│   ├── src/
│   │   ├── ingestion/       # Data collectors (satellite, IoT)
│   │   ├── processing/      # Transformation logic
│   │   └── loaders/         # Database loaders
│   └── requirements.txt
│
├── infra/                   # Infrastructure as Code
│   ├── docker-compose.yml   # Local development services
│   ├── kubernetes/          # K8s manifests
│   └── terraform/           # Cloud infrastructure
│
├── tests/                   # Integration & E2E tests
│   ├── integration/
│   └── e2e/
│
├── docs/                    # Documentation
│   ├── ARCHITECTURE.md      # System design
│   ├── API.md               # API reference
│   └── diagrams/            # Architecture diagrams
│
└── package.json             # Root workspace configuration
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18 or higher
- **Python** 3.9 or higher
- **npm** 9 or higher
- **Docker** and **Docker Compose** (for database & services)
- **Git**

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/ShaileyNayak/ReTreevolution-.git
cd ReTreevolution-
```

#### 2. Install Node Dependencies

```bash
npm install
```

#### 3. Set Up Python Environment (AI Services)

```bash
cd ai-models/serving
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
```

#### 4. Configure Environment Variables

Create `.env` files in relevant directories:

**`backend/.env`:**
```env
DATABASE_URL="postgresql://user:password@localhost:5432/retrevolution_dev"
JWT_SECRET="your-secret-key-here"
NODE_ENV="development"
STRIPE_SECRET_KEY="your-stripe-key"
```

**`ai-models/serving/.env`:**
```env
MODEL_PATH="/models"
LOG_LEVEL="INFO"
```

---

## 🔧 Development

### Running All Services

```bash
# Start PostgreSQL and Redis (from infra directory)
cd infra
docker-compose up -d

# Return to root and start all services concurrently
cd ..
npm run dev
```

This will start:
- **Frontend**: http://localhost:5173 (Vite dev server)
- **Backend**: http://localhost:4000 (Express API)
- **AI Service**: http://localhost:8000 (FastAPI)

### Running Services Individually

**Frontend:**
```bash
npm run dev:frontend
```

**Backend:**
```bash
npm run dev:backend
```

**AI Service (separate terminal):**
```bash
cd ai-models/serving
source venv/bin/activate  # or venv\Scripts\activate on Windows
uvicorn main:app --reload --port 8000
```

### Database Management

```bash
# Apply Prisma migrations
npm run db:migrate

# Generate Prisma client
npm run db:generate

# Seed database with sample data
npm run db:seed

# Open Prisma Studio
npm run db:studio
```

### Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run integration tests
npm run test:integration

# Run E2E tests
npm run test:e2e
```

### Building for Production

```bash
# Build frontend
npm run build:frontend

# Build backend
npm run build:backend

# Build Docker images
docker-compose -f infra/docker-compose.prod.yml build
```

---

## 📚 Documentation

- **[Architecture Guide](./docs/ARCHITECTURE.md)** - System design and component interactions
- **[API Documentation](./docs/API.md)** - REST API endpoints and schema
- **[Deployment Guide](./docs/DEPLOYMENT.md)** - Production deployment instructions
- **[Contributing Guide](./CONTRIBUTING.md)** - Development workflow and standards

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork** the repository
2. **Create a feature branch**: `git checkout -b feature/your-feature-name`
3. **Make your changes** and add tests
4. **Commit** with descriptive messages: `git commit -m "Add feature: description"`
5. **Push** to your fork: `git push origin feature/your-feature-name`
6. **Open a Pull Request** with a clear description

### Development Standards

- Follow ESLint and Prettier configurations
- Write unit tests for new features (minimum 80% coverage)
- Update documentation for API changes
- Add descriptive commit messages

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- Satellite data providers: USGS, ESA, NASA
- Open-source community for amazing tools and libraries
- Our team and all contributors

---

## 📧 Contact & Support

For questions, issues, or contributions, please:

- **Open an Issue**: Report bugs or request features
- **Start a Discussion**: Ask questions and share ideas
- **Email**: [contact information if available]

---

**Made with 🌱 for a greener planet.**
