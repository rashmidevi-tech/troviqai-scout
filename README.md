# ✦ TroviqAI Scout

### AI-Powered Company Intelligence Platform

TroviqAI Scout is an AI-powered company research platform that transforms company websites into structured business insights.

The application combines web crawling and Generative AI to collect website information, generate company summaries, and present actionable insights through a role-based interface.

## 🚀 Application Preview

### 1. Homepage
![TroviqAI Scout Homepage](Screenshots/01-homepage.png)

### 2. Role Selection
![Role Selection](Screenshots/02-homepage.png)

### 3. Admin Dashboard
![Admin Dashboard](Screenshots/03-admin-dashboard.png)

### 4. User Dashboard
![User Dashboard](Screenshots/04-user-dashboard.png)

### 5. Company Research
![Company Research](Screenshots/05-company-research.png)

### 6. Research Results
![Research Results](Screenshots/06-research-result.png)

### 7. AI-Generated Insights
![AI Insights](Screenshots/07-ai-insights.png)

## ✨ Key Features

- **Role-Based Access:** Separate Admin and User experiences.
- **Admin Panel:** Manage team members and send user invitations through email.
- **Company Research:** Enter a company website URL to initiate research.
- **Web Crawling:** Extract website content using Firecrawl.
- **AI-Powered Summaries:** Generate company summaries using Google Gemini.
- **Business Insights:** Present structured research results and AI-generated insights.
- **Email Invitations:** Send invitations using Gmail SMTP.
- **Interactive UI:** Clean and responsive interface built with React.

## 🛠️ Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, JavaScript, Vite |
| Backend | Python, FastAPI |
| Web Crawling | Firecrawl |
| Generative AI | Google Gemini |
| Email Integration | Gmail SMTP, Python smtplib |
| Configuration | Python dotenv |
| API Communication | REST APIs |

## 📁 Project Structure

```text
troviqai-scout/
│
├── backend/
│   ├── services/
│   │   ├── email_service.py
│   │   └── ...
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── Screenshots/
│   ├── 01-homepage.png
│   ├── 02-homepage.png
│   ├── 03-admin-dashboard.png
│   ├── 04-user-dashboard.png
│   ├── 05-company-research.png
│   ├── 06-research-result.png
│   └── 07-ai-insights.png
│
├── .gitignore
├── DESIGN.md
├── PROMPT_LOG.md
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Python 3.10 or later
- Node.js and npm
- Git
- Firecrawl API key
- Google Gemini API key
- Gmail account with an App Password for SMTP email functionality

### 1. Clone the Repository

```bash
git clone https://github.com/rashmidevi-tech/troviqai-scout.git
cd troviqai-scout
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment on Windows:

```bash
.venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

### 3. Environment Configuration

Create a `.env` file inside the `backend` folder.

Use `.env.example` as a reference and configure the following environment variables:

```env
FIRECRAWL_API_KEY=your_firecrawl_api_key
GEMINI_API_KEY=your_gemini_api_key
SMTP_EMAIL=your_gmail_address@gmail.com
SMTP_APP_PASSWORD=your_gmail_app_password
```

**Important:** Never commit your actual `.env` file or expose API keys and email credentials in the repository.

### 4. Run the Backend

From the backend directory, execute:

```bash
python -m uvicorn main:app --reload
```

Backend URL:

```text
http://localhost:8000
```

### 5. Frontend Setup

Open a new terminal and navigate to the frontend folder:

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

```text
http://localhost:5173
```

## 🔗 Backend API

The backend exposes REST API endpoints for application functionality.

| Endpoint | Purpose |
|---|---|
| `/` | Backend root endpoint |
| `/api/company/summary` | Generate AI-powered company summaries |
| `/docs` | Explore API documentation through Swagger UI |

The complete API documentation is available at:

`http://localhost:8000/docs`

## 🔐 Security Considerations

- Sensitive credentials are maintained in environment variables.
- `.env` files are excluded from Git using `.gitignore`.
- `.env.example` provides placeholder configuration for local setup.
- Admin and User interfaces provide separate role-based experiences.

## 📚 Project Documentation

Additional project documentation:

- [Design Documentation](DESIGN.md)
- [Development and Prompt Log](PROMPT_LOG.md)

## 👩‍💻 About the Project

TroviqAI Scout demonstrates the integration of modern frontend development, Python-based backend APIs, web crawling, and Generative AI to build an AI-powered company intelligence application.

It brings together full-stack development and AI capabilities to convert publicly available company website information into meaningful business insights.

---

**TroviqAI Scout – Turning company websites into actionable business insights.**