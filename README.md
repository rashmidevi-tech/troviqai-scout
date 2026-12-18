# TroviqAI Scout – AI-Powered Company Intelligence Platform

TroviqAI Scout is a role-based company intelligence platform that transforms company websites into meaningful business insights using web crawling and Generative AI.

The application allows users to research companies, identify their services, discover potential buyer profiles, and generate AI-powered company summaries.

## Features

### 1. Role-Based Access

The application provides two roles:

- **Admin**
  - Access the Team Management panel.
  - Invite team members through email.
  - Access the AI Research Workspace.

- **User**
  - Access the AI Research Workspace only.

### 2. Team Management

- Add team members using their name and email address.
- Validate user inputs.
- Send invitation emails using Gmail SMTP.

### 3. AI Research Workspace

- Enter a company name or website URL.
- Crawl company websites using Firecrawl.
- Generate company summaries using Google Gemini.
- Identify company services.
- Extract potential buyer Ideal Customer Profiles (ICPs).
- Display research results and crawled website content.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, JavaScript, Vite |
| Backend | Python, FastAPI |
| Web Crawling | Firecrawl |
| Generative AI | Google Gemini |
| Email Integration | Gmail SMTP |
| Environment Configuration | python-dotenv |
| Version Control | Git and GitHub |

## Project Structure

```text
troviqai-scout/
│
├── backend/
│   ├── main.py
│   ├── services/
│   ├── .env.example
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
├── README.md
└── PROMPT_LOG.md
```

## Prerequisites

- Python installed
- Node.js and npm installed
- Firecrawl API key
- Google Gemini API key
- Gmail account with 2-Step Verification enabled and an App Password

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
cd troviqai-scout
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory using `.env.example` as a reference.

Configure the following variables:

```env
FIRECRAWL_API_KEY=your_firecrawl_api_key
GEMINI_API_KEY=your_gemini_api_key

SMTP_EMAIL=your_gmail_address@gmail.com
SMTP_APP_PASSWORD=your_gmail_app_password
```

**Important:** Never commit `.env` or expose API keys, passwords, or other credentials in the repository.

### 4. Start the Backend

From the backend directory:

```powershell
.\.venv\Scripts\python.exe -m uvicorn main:app --reload
```

Backend URL:

`http://localhost:8000`

API documentation:

`http://localhost:8000/docs`

### 5. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend health check |
| POST | `/api/company/summary` | Crawl company website and generate AI summary |
| POST | `/api/admin/invite` | Send team member invitation email |

## Security

- API keys and credentials are maintained using environment variables.
- `.env` files are excluded from Git tracking.
- `.env.example` contains placeholder configuration values only.
- Gmail App Passwords must never be committed to the repository.

## Project Documentation

Refer to `PROMPT_LOG.md` for the development history, AI-assisted implementation decisions, accepted changes, rejected suggestions, and reasoning behind technical decisions.

## Acknowledgements

Built as an AI-assisted software development case study, demonstrating frontend development, backend API integration, web crawling, Generative AI, email integration, and iterative problem-solving.
