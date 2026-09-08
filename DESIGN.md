# Design Note – TroviqAI Scout Case Study

## 1. Objective

Build a small feature set for TroviqAI Scout with role-based panel visibility and an AI-generated company summary.

The application will support two mocked roles:

- Admin
- User

Admin users can access both the Admin Panel and Workspace Panel.

User users can access only the Workspace Panel.

## 2. Technology Choices

### Frontend

React will be used to build the user interface.

The frontend will be responsible for:

- Role selection
- Panel visibility
- Adding users
- Company input
- Displaying loading, success, and error states
- Displaying the generated company summary

### Backend

Python with FastAPI will be used for backend API endpoints.

The backend will handle:

- Company crawling through Firecrawl
- AI summary generation
- Sending invitation emails through SendGrid
- Validation and error handling

## 3. Role Handling

Real authentication is not required for this case study.

A mocked role selector will be used to switch between:

- Admin
- User

The selected role will determine which panels are displayed.

Admin:

- Admin Panel
- Workspace Panel

User:

- Workspace Panel

## 4. Admin Panel

The Admin Panel will provide an Add User form.

The form will collect:

- Name
- Email

These fields are sufficient for sending an invitation email to the user.

The Send action will call the backend invitation API, which will use SendGrid to send the email.

## 5. Workspace Panel – Stage 1

The Workspace Panel will allow the user to enter either:

- A company name
- A company URL

The application will send the input to the backend.

The backend will:

1. Validate the input.
2. Use Firecrawl to crawl the company website.
3. Extract the relevant company information.
4. Send the crawled content to an LLM for summarization.
5. Return the structured summary to the frontend.

The summary will cover:

- What the company does
- Services
- Industry
- Location

The frontend will display the generated summary in a clear format.

Stage 1 will be completed and verified before proceeding with additional functionality.

## 6. API Design

The initial API structure will contain:

### POST /api/invitations

Request:

- Name
- Email

Purpose:

Send an invitation email using SendGrid.

### POST /api/company/summary

Request:

- Company name or URL

Purpose:

Crawl the company information using Firecrawl and generate an AI summary.

No authentication endpoint is required because authentication is mocked for this case study.

## 7. Error Handling

The application will handle common failure cases such as:

- Empty company input
- Invalid input
- Firecrawl failure
- No useful website content
- LLM failure
- SendGrid failure

The frontend will show appropriate loading and error messages instead of failing silently.

## 8. Secrets and Configuration

API keys and other sensitive configuration values will not be committed to GitHub.

Environment variables will be used for:

- Firecrawl API key
- SendGrid API key
- LLM configuration

A `.env` file will be ignored through `.gitignore`.

A `.env.example` file may be provided to document the required configuration without exposing secret values.

## 9. Git Strategy

Development will be performed using incremental commits.

Each meaningful feature or change will have its own commit.

Examples:

- Add initial design note
- Set up React frontend
- Add FastAPI backend
- Add role selection
- Add Admin Panel
- Add company summary flow
- Add error handling
- Fix company summary validation

The commit history will not be squashed so that the development progression remains visible.

## 10. AI Coding Assistant Usage

An AI coding assistant will be used during development.

Generated code will be reviewed before being accepted.

I will verify:

- Whether the generated implementation matches the requirements
- Whether the code is understandable
- Whether API and error handling are correct
- Whether secrets are protected
- Whether the implementation introduces unnecessary complexity

Any incorrect or problematic AI-generated code will be identified and fixed manually.

A separate prompt log will record the prompts used, whether the suggestions were accepted, rejected, or edited, and the reason for the decision.

## 11. Testing Approach

Stage 1 will be tested with:

- Valid company URL
- Company name
- Empty input
- Invalid input
- Firecrawl failure
- LLM failure
- Successful summary generation
- Admin role visibility
- User role visibility
- Successful invitation
- Invitation failure

## 12. Assumptions

- Real authentication is not required.
- A database is not required for the initial implementation.
- User data can remain in application memory for this case study.
- The application will focus on completing Stage 1 correctly before implementing additional functionality.
- External API credentials will be supplied through environment variables.
