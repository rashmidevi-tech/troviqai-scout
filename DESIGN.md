# TroviqAI Scout – System Design & Architecture

## 1. Project Overview

TroviqAI Scout is an AI-powered company intelligence platform that transforms publicly available company website information into structured business insights.

The application combines web crawling, Generative AI, and a role-based user interface to simplify company research.

The platform provides two application roles:

- **Admin:** Access to Team Management and the AI Research Workspace.
- **User:** Access to the AI Research Workspace.

The application currently uses a mocked role-selection mechanism rather than production authentication.

## 2. System Architecture

### High-Level Architecture

The application follows a frontend-backend architecture.

- **Frontend:** React with Vite.
- **Backend:** Python with FastAPI.
- **Web Crawling:** Firecrawl.
- **AI Processing:** Google Gemini.
- **Email Integration:** Gmail SMTP.

### Architecture Diagram

```mermaid
flowchart TD
    A[Admin / User] --> B[React Frontend - Vite]

    B --> C{Selected Role}

    C -->|Admin| D[Admin Panel]
    C -->|User| E[AI Research Workspace]
    D --> E

    subgraph Backend[FastAPI Backend]
        F[Team Invitation API]
        G[Company Summary API]
        H[Email Service]
        I[Company Research Service]
    end

    D --> F
    E --> G

    F --> H
    H --> J[Gmail SMTP]
    J --> K[Invitation Email Delivered]

    G --> I
    I --> L[Firecrawl]
    L --> M[Website Content]
    M --> N[Google Gemini]
    N --> O[Generated Company Summary]

    O --> B

```

*Note: The diagram represents the application's main functional flows, not a production authentication or deployment architecture.*

## 3. Technology Stack

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React | User interface and interactions |
| Build Tool | Vite | Frontend development and build |
| Backend | Python, FastAPI | REST API development |
| Web Crawling | Firecrawl | Website content extraction |
| Generative AI | Google Gemini | Company summary generation |
| Email | Gmail SMTP | Invitation email delivery |
| Configuration | Python dotenv | Environment variable management |

## 4. Frontend Architecture

The frontend is developed using React and Vite.

Its primary responsibilities include:

- Displaying the application interface.
- Managing Admin and User role selection.
- Controlling panel visibility based on the selected role.
- Collecting user invitation details.
- Accepting company research input.
- Communicating with backend REST APIs.
- Displaying loading, success, and error states.
- Presenting generated company summaries and AI insights.

### Role-Based UI Behaviour

The application provides two role-based experiences.

**Admin**

- Access to Team Management.
- Access to the AI Research Workspace.
- Ability to send user invitations.

**User**

- Access to the AI Research Workspace.
- No access to the Admin Panel.

Role selection controls frontend visibility. It should not be considered a substitute for server-side authentication and authorization.

## 5. Backend Architecture

The backend is developed using Python and FastAPI.

Its responsibilities include:

- Exposing REST API endpoints.
- Validating incoming requests.
- Integrating with Firecrawl.
- Processing extracted website content.
- Communicating with Google Gemini.
- Sending invitation emails through Gmail SMTP.
- Handling external service errors.
- Returning structured responses to the frontend.

The backend separates email functionality into a dedicated email service module.

## 6. Company Research Workflow

The Company Research Workspace allows users to initiate research using company information.

### Processing Flow

1. The user enters company information in the frontend.
2. The frontend sends a request to the company summary API.
3. FastAPI validates the incoming request.
4. Firecrawl crawls the company website and extracts relevant content.
5. The extracted content is passed to Google Gemini.
6. Gemini generates a structured company summary.
7. The backend returns the generated result to the frontend.
8. The frontend displays the company information and AI-generated insights.

### Information Presented

The generated research may include:

- Company overview.
- Business activities.
- Products and services.
- Industry information.
- Location information.
- AI-generated business insights.

The availability of individual details depends on the information extracted from the source website and the AI response.

## 7. Admin Invitation Workflow

The Admin Panel provides a Team Management interface for inviting users.

### Invitation Flow

1. The Admin enters the user's name and email address.
2. The frontend validates the required fields.
3. The frontend sends the invitation request to the backend.
4. FastAPI processes the request.
5. The email service uses Gmail SMTP to send the invitation email.
6. The backend returns the operation result.
7. The frontend displays the appropriate success or error message.

### Email Integration

The email functionality is implemented using:

- Python `smtplib`.
- Python `email.message.EmailMessage`.
- Gmail SMTP.
- Gmail App Password authentication.

The SMTP credentials are maintained in environment variables.

## 8. API Design

The backend exposes the following primary endpoints.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Backend health check |
| POST | `/api/company/summary` | Crawl company information and generate an AI summary |
| POST | `/api/admin/invite` | Send user invitation emails |

### API Documentation

FastAPI provides interactive API documentation through Swagger UI.

Local development URL:

`http://localhost:8000/docs`

## 9. Error Handling

The application handles errors across frontend and backend operations.

### Company Research

Potential failure scenarios include:

- Empty or invalid company input.
- Invalid website URL.
- Firecrawl service failure.
- Website content extraction failure.
- No useful website content.
- Google Gemini API failure.
- Unexpected backend errors.

### Email Invitation

Potential failure scenarios include:

- Missing name or email.
- Invalid email address.
- Missing SMTP configuration.
- SMTP authentication failure.
- Email delivery failure.

The frontend displays appropriate feedback instead of failing silently.

## 10. Configuration and Security

Sensitive configuration values are maintained through environment variables.

The backend uses a `.env` file for local configuration.

### Environment Variables

```env
FIRECRAWL_API_KEY=your_firecrawl_api_key
GEMINI_API_KEY=your_gemini_api_key
SMTP_EMAIL=your_gmail_address@gmail.com
SMTP_APP_PASSWORD=your_gmail_app_password
```

### Security Practices

- API keys and SMTP credentials are not committed to GitHub.
- `.env` files are excluded through `.gitignore`.
- `.env.example` provides placeholder configuration.
- Sensitive credentials are accessed through environment variables.
- Gmail App Password authentication is used for SMTP.

**Important:** The current role selector is a UI-level mechanism. Production deployment would require proper authentication, server-side authorization, and additional security controls.

## 11. Development and Version Control Strategy

Git is used for source control and incremental development.

Meaningful changes are maintained through separate commits to preserve development history.

Examples include:

- Initial project setup.
- Frontend and backend implementation.
- Role-based interface.
- Company research integration.
- Gemini integration.
- Gmail SMTP migration.
- UI improvements.
- Documentation updates.

The repository maintains its development history rather than squashing all commits into one.

## 12. AI-Assisted Development

AI coding assistants were used during development to support implementation, debugging, and code improvements.

Generated suggestions were reviewed before integration.

The review process considered:

- Requirement alignment.
- Code readability and maintainability.
- API implementation and error handling.
- Security and configuration management.
- Avoiding unnecessary complexity.

The `PROMPT_LOG.md` file maintains a record of development prompts, implementation decisions, and corrections.

## 13. Testing Approach

The application was tested across its primary workflows.

### Role-Based UI

- Admin role selection.
- User role selection.
- Admin Panel visibility.
- User Workspace visibility.
- Panel expansion and collapse behaviour.

### Company Research

- Company website research.
- Firecrawl content extraction.
- Gemini summary generation.
- Display of generated results.
- Error handling for unsuccessful operations.

### Email Invitation

- Required-field validation.
- Email invitation submission.
- Gmail SMTP integration.
- Successful invitation email delivery.
- SMTP error handling.

## 14. Future Improvements

Potential improvements for future versions include:

- Implementing real authentication and authorization.
- Introducing persistent database storage.
- Adding research history and saved company profiles.
- Supporting asynchronous background research jobs.
- Adding automated backend and frontend tests.
- Implementing structured logging and monitoring.
- Improving deployment and CI/CD automation.
- Introducing more advanced AI-powered research workflows.

---

**TroviqAI Scout – Turning company websites into actionable business insights.**