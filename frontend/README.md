# Ghole Tyres & Services

A professional web portal for Ghole Tyres — a tyre repair, balancing, alignment, and used tyre trading business located on Mumbai-Goa Highway, Kemburli, Mahad.

## Architecture

- **Frontend**: React (Create React App) → Deployed on **Vercel**
- **Backend**: Express.js REST API → Deployed on **Render**

## Project Structure

```
ghole-tyres/
├── frontend/        React SPA
│   ├── public/      Static assets (images, favicon, etc.)
│   └── src/
│       ├── components/   Reusable UI components
│       ├── pages/        Route-level page components
│       ├── sections/     Homepage section components
│       └── styles/       CSS stylesheets
├── backend/         Express API server
│   ├── config/      Environment and app configuration
│   ├── controllers/ Request handlers
│   ├── middleware/   Express middleware (auth, validation, errors)
│   ├── routes/      API route definitions
│   └── utils/       Shared utilities
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Frontend

```bash
cd frontend
cp .env.example .env    # Configure API URL
npm install
npm start               # http://localhost:3000
```

### Backend

```bash
cd backend
cp .env.example .env    # Configure environment
npm install
npm start               # http://localhost:5000
```

## API Endpoints

| Method | Path          | Description                  |
|--------|---------------|------------------------------|
| GET    | /api/health   | Health check                 |
| POST   | /api/book     | Submit service booking       |
| POST   | /api/sell     | Submit tyre valuation offer  |

## Environment Variables

### Frontend (`frontend/.env`)
| Variable            | Description          |
|---------------------|----------------------|
| `REACT_APP_API_URL` | Backend API base URL |

### Backend (`backend/.env`)
| Variable                 | Description                          |
|--------------------------|--------------------------------------|
| `PORT`                   | Server port (default: 5000)          |
| `CORS_ORIGIN`            | Comma-separated allowed origins      |
| `TARGET_WHATSAPP_NUMBER` | WhatsApp number for form submissions |
