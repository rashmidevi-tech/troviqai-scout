# AI-Assisted Development Log – TroviqAI Scout

## 1. Overview

This document records the AI-assisted development process followed while building **TroviqAI Scout**, an AI-powered company intelligence platform.

It captures the prompts, implementation recommendations, technical decisions, changes made, challenges encountered, and verification performed during development.

An AI coding assistant was used to support implementation and troubleshooting. All recommendations were reviewed before being accepted or modified.

The development approach focused on:

- Keeping the implementation simple and maintainable.
- Introducing features incrementally.
- Separating frontend and backend responsibilities.
- Protecting API keys and sensitive configuration.
- Testing functionality before moving to the next feature.
- Avoiding unnecessary dependencies and architectural complexity.

---

## 2. Technology Stack

### Frontend
- React
- JavaScript
- Vite
- CSS

### Backend
- Python
- FastAPI
- Pydantic

### AI and External Integrations
- Firecrawl – Website crawling and company information extraction.
- Google Gemini – AI-generated company intelligence.
- Gmail SMTP – Invitation email delivery.

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Python virtual environment
- npm

---

## 3. Development History

### Prompt 1 – React Frontend Setup

**Objective**

Set up a minimal React frontend using Vite.

**Requirements**
- Create the frontend inside a folder named `frontend`.
- Use React with JavaScript.
- Keep the initial setup minimal.
- Do not introduce application features, authentication, routing, or backend functionality.

**Recommendation**

The coding assistant recommended using the Vite React JavaScript template.

**Implementation**
- Created the `frontend` folder.
- Scaffolded the React application using Vite.
- Installed the required npm dependencies.
- Enabled ESLint during setup.

**Verification**
- Started the Vite development server successfully.
- Verified the application at `http://localhost:5173/`.

**Decision:** Accepted.

**Git Commit:** `feat: scaffold React frontend`

---

### Prompt 2 – Mocked Admin/User Role Selection

**Objective**

Implement a role selector with two options: Admin and User.

**Requirements**
- Store the selected role using React state.
- Admin should have access to the Admin Panel and Workspace Panel.
- User should have access only to the Workspace Panel.
- Do not introduce real authentication or routing.

**Recommendation**

The coding assistant proposed modifying:
- `frontend/src/App.jsx`
- `frontend/src/App.css`

It recommended using React `useState` to manage the selected role and conditional rendering to control panel visibility.

**Implementation**
- Added Admin and User role selection.
- Implemented conditional panel visibility.
- Kept authentication and routing outside the scope.

**Verification**
- Admin selection displayed both panels.
- User selection displayed only the Workspace Panel.

**Decision:** Accepted.

**Git Commit:** `feat: add role selection`

---

### Prompt 3 – Admin Panel UI

**Objective**

Create an Add User form in the Admin Panel.

**Requirements**
- Name field.
- Email field.
- Send button.
- Basic client-side validation.
- Local success message only; no backend or email integration yet.

**Recommendation**

The coding assistant proposed updating the existing React component and stylesheet.

**Implementation**
- Added the Add User form.
- Implemented required-field validation.
- Added basic email format validation.
- Added local submission success feedback.

**Verification**
- Empty Name: validation displayed.
- Empty Email: validation displayed.
- Invalid Email: validation displayed.
- Valid Name and Email: success message displayed.
- Confirmed that no API request or email was sent.

**Decision:** Accepted.

---

### Prompt 4 – Improve Admin Panel Validation

**Objective**

Improve Name and Email validation after identifying issues during testing.

**Issues Identified**
- The Name field accepted numeric values.
- Name and Email fields accepted leading and trailing whitespace.

**Requirements**

Name:
- Required.
- No leading or trailing whitespace.
- Accept letters and spaces.
- Reject numbers and inappropriate special characters.

Email:
- Required.
- No leading or trailing whitespace.
- Maintain basic email format validation.

**Recommendation**

The coding assistant recommended updating only the `validate()` function in `frontend/src/App.jsx`.

It identified that trimming input before checking whitespace would hide the issue. Therefore, the original input needed to be checked against its trimmed value.

**Implementation**
- Added leading/trailing whitespace validation.
- Added name character validation.
- Preserved existing email format validation.

**Verification**
- Leading whitespace in Name: rejected.
- Trailing whitespace in Name: rejected.
- Leading whitespace in Email: rejected.
- Trailing whitespace in Email: rejected.
- Numeric Name: rejected.
- Special characters in Name: rejected.
- Valid name such as `Rashmi Devi`: accepted.
- Invalid email format: rejected.
- Valid email: accepted.

**Decision:** Accepted.

---

### Prompt 5 – Workspace Panel UI and State Isolation

**Objective**

Implement the Workspace Panel and improve the Admin/User panel experience.

**Requirements**
- No role selected initially.
- Display a message asking the user to select a role.
- User should see only the Workspace Panel.
- Admin should see Admin Panel and Workspace Panel.
- Workspace should accept a company name or URL.
- Add basic input validation.
- Initially demonstrate submission locally without calling an API.
- Keep workspace state isolated between roles.

**Initial Recommendation**

The coding assistant proposed:
- A reusable Card component.
- Separate Admin and Workspace cards.
- Local company input and submission state.
- Role-based conditional rendering.

**Additional Issues Identified During Testing**
- Panels were not initially collapsed as expected.
- Workspace data was carrying over between roles.
- A role was selected automatically on initial load.
- The User Workspace Panel was automatically expanded.
- Clicking an expanded card should collapse it.

**Final Implementation**

The UI was updated to:
- Initialize role state as `null`.
- Keep Admin cards collapsed initially.
- Allow only one Admin card to be expanded at a time.
- Allow an expanded card to collapse when clicked again.
- Keep the User Workspace Panel collapsed initially.
- Reset workspace state when switching roles.
- Use `key={role}` to create a fresh Workspace Panel instance when the selected role changes.

**Verification**
- Initial page load: no role selected.
- No panels displayed before role selection.
- Admin: both cards displayed and initially collapsed.
- Admin Panel expands and collapses correctly.
- Workspace Panel expands and collapses correctly.
- Only one Admin card remains expanded at a time.
- User: only Workspace Panel displayed.
- User Workspace Panel expands and collapses correctly.
- Workspace data does not carry over between roles.
- Existing Admin Panel validation continues to work.
- Existing Workspace validation continues to work.

**Decision:** Accepted.

---

### Prompt 6 – FastAPI Backend and Company Summary API

**Objective**

Create the initial backend API structure for the Workspace Panel.

**Requirements**
- Use FastAPI.
- Create `POST /api/company/summary`.
- Accept a company name or URL.
- Use a Pydantic request model.
- Reject empty and whitespace-only input.
- Return a temporary placeholder response.
- Configure CORS for the local React frontend.
- Do not implement Firecrawl or Gemini yet.

**Recommendation**

The coding assistant proposed modifying:
- `backend/main.py`
- `frontend/src/App.jsx`

It recommended keeping the request and response models in `main.py` to avoid unnecessary files.

**Implementation**
- Added `CompanySummaryRequest`.
- Added `CompanySummaryResponse`.
- Added `POST /api/company/summary`.
- Added validation for empty company input.
- Configured CORS for `http://localhost:5173`.
- Integrated the frontend using the native `fetch()` API.
- Added basic frontend API error handling.

**Setup Issue**

During backend setup, files were initially created without the required extensions:
- `main`
- `requirements`

The issue was corrected by renaming them to:
- `main.py`
- `requirements.txt`

Dependency installation then completed successfully.

**Verification**

1. Backend health check:
   - `GET /health`
   - HTTP 200.
   - Response: `{"status": "ok"}`.

2. Company summary API:
   - Submitted `Microsoft`.
   - Received the expected placeholder response.

3. Backend validation:
   - Whitespace-only input returned HTTP 422.

4. Frontend integration:
   - React successfully called the FastAPI endpoint.
   - API response was displayed in the Workspace Panel.

5. Backend unavailable:
   - Frontend displayed an appropriate server connection error.

**Decision:** Accepted.

---

### Prompt 7 – Firecrawl Integration

**Objective**

Integrate Firecrawl into the existing company research flow.

**Requirements**
- Support company URLs and company names.
- Use Firecrawl to retrieve company website information.
- Keep Firecrawl-specific logic separate from the FastAPI route.
- Do not implement AI summarization yet.

**Implementation**
- Added the Firecrawl Python dependency.
- Added `python-dotenv`.
- Configured `FIRECRAWL_API_KEY` through the backend environment.
- Added `.env` to the backend Git ignore configuration.
- Created `backend/.env.example`.
- Created `backend/services/firecrawl_service.py`.
- Updated `backend/main.py` to call the Firecrawl service.
- Added support for URL scraping and company-name search.
- Returned crawled Markdown content for verification.
- Updated the frontend to display crawled content.
- Improved frontend error handling using the backend `detail` field.

**Verification**
- Firecrawl dependency installation: passed.
- Backend startup: passed.
- Health endpoint: passed.
- Direct URL test using `https://www.firecrawl.dev`: passed.
- Company-name test using `Microsoft`: passed.
- Company-name test using `Google`: passed.
- Frontend crawled-content display: passed.
- Missing API key error handling: passed.
- Existing application functionality remained intact.

**Decision:** Accepted.

---

### Prompt 8 – LLM-Based Company Summary

**Objective**

Extend the company research flow by passing crawled website content to an LLM and generating a factual company summary.

**Expected Flow**

Company Name / URL → FastAPI → Firecrawl → Crawled Website Content → LLM → AI-Generated Company Summary → React UI

**Initial Architecture**

A separate `backend/services/llm_service.py` was recommended to keep LLM-specific logic independent of the FastAPI route and Firecrawl service.

#### Initial Provider – Anthropic

The initial implementation used Anthropic.

It included:
- API key configuration through environment variables.
- Separate LLM service logic.
- Crawled-content validation.
- Input length limitation.
- Instructions for generating a concise factual summary.
- Generic error handling.

**Testing Result**

Firecrawl successfully retrieved website content, but the Anthropic API request failed because the account did not have sufficient available credits.

**Decision**

Rather than adding paid credits, a no-cost alternative suitable for the project was selected.

#### Migration to Google Gemini

Google Gemini was selected as the replacement provider.

**Implementation**
- Added the `google-genai` SDK.
- Replaced Anthropic configuration with `GEMINI_API_KEY`.
- Removed the Anthropic dependency.
- Kept the Gemini key in the local backend `.env`.
- Updated `.env.example` with a placeholder only.
- Implemented Gemini communication in `backend/services/llm_service.py`.

#### Gemini Model and API Issue

The initial Gemini implementation used `gemini-2.5-flash`.

Testing indicated that the model was unavailable to new users and recommended a newer model and the Interactions API.

The implementation was updated to use:
- `gemini-3.6-flash`.
- `client.interactions.create(...)`.
- `interaction.output_text` for retrieving the response.

The first successful request returned a truncated summary.

#### Investigation and Resolution

The issue was investigated without making unrelated changes.

The investigation identified that the generation output budget was limited to 400 tokens.

The generation configuration was updated to:
- `max_output_tokens`: 2000.
- `thinking_level`: low.

No additional dependencies were installed.

**Final Verification**
- Firecrawl retrieved company content successfully.
- Gemini API communication succeeded.
- Gemini Interactions API worked.
- `interaction.output_text` returned the generated response.
- The truncated response issue was resolved.
- A complete approximately four-sentence summary was generated.
- Empty crawled content was validated.
- Input sent to the LLM was limited to 8,000 characters.
- Generic LLM error handling was retained.
- Empty LLM responses were handled.
- API keys remained in environment configuration.
- Existing Firecrawl functionality remained intact.

**Decision:** Accepted.

---

### Prompt 9 – Display AI-Generated Company Summary in React

**Objective**

Display the AI-generated `summary` returned by the backend in the existing Workspace Panel.

**Requirements**
- Reuse the existing API call and response handling.
- Display the summary clearly.
- Keep crawled-content display working.
- Preserve loading and error handling.
- Avoid unnecessary state or dependencies.
- Do not modify the backend.

**Recommendation**

The coding assistant recommended reusing the existing `result` state because the complete backend response was already stored there.

No additional API call or separate state was necessary.

**Implementation**
- Updated the existing Workspace Panel result area.
- Displayed `result.summary` above the crawled-content preview.
- Added a check for missing or empty summary content.
- Preserved the existing validation, API error handling, and role behavior.

**Verification**
- Successful company URL submission displayed the AI-generated summary.
- Empty input displayed the existing validation message.
- Backend unavailable displayed the existing connection error.
- Backend `detail` errors were displayed correctly.
- Admin/User role behavior remained unchanged.
- Workspace state isolation remained intact.
- `npm run build` completed successfully.

**Decision:** Accepted.

---

### Prompt 10 – Invitation Email Integration

**Objective**

Connect the Admin Panel Send action to a backend email invitation service.

**Initial Requirement**

The planned provider was SendGrid.

The proposed architecture included:
- A dedicated email service.
- A FastAPI invitation endpoint.
- Pydantic request and response models.
- Environment-based API key configuration.
- Frontend success and error handling.

**Initial SendGrid Implementation**
- Created `backend/services/sendgrid_service.py`.
- Added `POST /api/admin/invite`.
- Added `InviteRequest` and `InviteResponse`.
- Configured `SENDGRID_API_KEY` and `SENDGRID_FROM_EMAIL`.
- Added SendGrid to `requirements.txt`.
- Updated the Admin Panel to call the backend.
- Kept the SendGrid key on the backend.

**Testing**

The SendGrid sender identity was verified and the API key was configured.

An initial request returned HTTP 403. After investigating the configuration, a subsequent request returned HTTP 200.

The invitation email was successfully received in the test inbox.

The React → FastAPI → SendGrid → Email flow was verified.

The API key was not exposed to the frontend or returned in API responses.

Temporary debugging output used during investigation was removed.

**Decision:** Accepted initially.

#### Subsequent Migration from SendGrid to Gmail SMTP

The SendGrid free trial expired, and API requests began returning HTTP 401 Unauthorized errors.

To continue supporting invitation emails without a paid subscription, Gmail SMTP was selected as an alternative.

**Changes Implemented**
- Replaced SendGrid with Gmail SMTP.
- Used Google's App Password authentication.
- Renamed `sendgrid_service.py` to `email_service.py`.
- Updated the service exception to `EmailServiceError`.
- Updated imports and exception handling in `backend/main.py`.
- Removed SendGrid from `backend/requirements.txt`.
- Updated `backend/.env.example` with:
  - `SMTP_EMAIL`
  - `SMTP_APP_PASSWORD`
- Kept the actual Gmail App Password in the local backend `.env`.

**Verification**
- Backend restarted successfully.
- Admin invitation email was successfully sent.
- The invitation email was received using Gmail SMTP.
- Existing Firecrawl and Gemini functionality remained unchanged.

**Final Decision:** Accepted Gmail SMTP as the email delivery solution.

---

### Prompt 11 – Stage 2: Buyer Role and Buyer Segment

**Objective**

Extend the AI-generated company summary to identify the likely buyer role and buyer segment.

**Requirements**

The summary should cover:
- What the company does.
- Services.
- Industry.
- Location.
- Buyer role.
- Buyer segment.

The buyer role should identify the likely decision-maker or person involved in purchasing the company's product or service.

The buyer segment should identify the relevant type of customer or company segment.

The output must remain factual and grounded in crawled website content. The model must not invent buyer information when it cannot be determined confidently.

**Recommendation**

The coding assistant recommended changing only the `SYSTEM_PROMPT` in:

`backend/services/llm_service.py`

No changes were required to:
- Firecrawl.
- API response models.
- Frontend rendering.
- Admin Panel.
- Gmail SMTP.

**Implementation**
- Updated the Gemini system prompt.
- Added buyer role and buyer segment requirements.
- Added instructions against unsupported assumptions.
- Increased the suggested summary length from approximately 3–5 sentences to approximately 5–7 sentences.

**Verification**

Test 1: `https://www.firecrawl.dev`
- Existing company information remained available.
- Buyer role was identified.
- Buyer segment was identified.
- The model did not invent a company location when it was not mentioned.

Test 2: `https://example.com`
- The model recognized insufficient company information.
- It did not invent company details, buyer role, or buyer segment.
- It explicitly indicated that the required information could not be determined.

**Decision:** Accepted.

---

### Prompt 12 – Stage 3: Overview Strip with Service and Buyer ICP Counts

**Objective**

Add an overview strip above the AI-generated summary displaying:
- Number of services.
- Number of buyer ICPs.

**Technical Consideration**

The existing summary was unstructured text. Counting services and buyer ICPs by parsing that text would be unreliable because the wording and formatting could vary.

The coding assistant recommended using structured Gemini output.

**Recommended Structure**

The structured output would contain:
- `summary`
- `services`
- `buyer_icps`

The backend would calculate the counts using the lengths of the returned lists.

**Implementation**

`backend/services/llm_service.py`
- Added `CompanySummaryOutput`.
- Updated the Gemini system prompt.
- Added structured JSON response configuration using the Pydantic schema.
- Added JSON parsing and Pydantic validation.
- Added `CompanySummaryResult`.
- Calculated `service_count` using `len(parsed.services)`.
- Calculated `buyer_icp_count` using `len(parsed.buyer_icps)`.

`backend/main.py`
- Added `service_count` and `buyer_icp_count` to `CompanySummaryResponse`.
- Updated the API route to return the calculated counts.

`frontend/src/App.jsx`
- Added an overview strip above the AI-generated summary.
- Displayed the service count.
- Displayed the buyer ICP count.

`frontend/src/App.css`
- Added styling for the overview strip.

Firecrawl, Admin Panel, and Gmail SMTP were not modified.

**Verification**

Test 1: `https://www.firecrawl.dev`
- Services: 6.
- Buyer ICPs: 2.
- AI-generated summary displayed successfully.
- Crawled-content preview continued to display.

Test 2: `https://example.com`
- Services: 0.
- Buyer ICPs: 0.
- The model recognized insufficient company information.
- Unsupported company and buyer information was not invented.

The overview strip was confirmed to appear above the summary.

**Decision:** Accepted.

---

### Prompt 13 – Prevent Duplicate Company Summary Submissions

**Objective**

Prevent accidental duplicate requests while the company-summary API is processing.

The Firecrawl and Gemini request can take approximately 30 seconds, during which the Generate Summary button should not remain clickable.

**Requirements**
- Add a boolean submitting state.
- Disable the existing button while the request is in progress.
- Keep the existing button text unchanged.
- Re-enable the button after success, API error, or network error.
- Validation errors before the API request must not leave the button disabled.
- Do not change backend or AI functionality.

**Recommendation**

The coding assistant recommended modifying only:

`frontend/src/App.jsx`

It proposed:
- Adding an `isSubmitting` state.
- Setting it to `true` before the API request.
- Resetting it to `false` in a `finally` block.
- Using `disabled={isSubmitting}` on the existing button.

**Implementation**
- Added the submitting state.
- Set the state before the API request.
- Used a `finally` block to reset the state.
- Disabled the existing Generate Summary button while the request is running.
- Preserved the original button text.

**Verification**
- `npm run build` completed successfully.
- During diagnosis, a Gemini HTTP 429 quota error was identified as the cause of a related Gemini HTTP 502 response.
- The issue was confirmed to be unrelated to the duplicate-submission change.
- Temporary diagnostic logging was removed.

The production build was verified. Functional button re-enabling across every request outcome should be treated as a separate manual verification if not already tested.

**Decision:** Accepted with the existing button text preserved.

---

## 4. Final Email Integration Architecture

The original SendGrid implementation was replaced with Gmail SMTP after the SendGrid free trial expired.

The final email flow is:

Admin Panel → React → FastAPI → Email Service → Gmail SMTP → Invitation Email

The backend reads the SMTP configuration from environment variables.

The actual Gmail App Password is not stored in the frontend or committed to GitHub.

---

## 5. Security and Configuration Practices

The following practices were followed during development:

- API keys are stored in local environment files.
- `.env` files are excluded through `.gitignore`.
- `.env.example` contains placeholders rather than real credentials.
- Firecrawl and Gemini credentials remain on the backend.
- Gmail SMTP credentials remain on the backend.
- Secrets are not passed to the React application.
- API responses do not expose secret values.
- Temporary debugging output was removed after troubleshooting.

Configuration variables include:

```env
FIRECRAWL_API_KEY=your_firecrawl_api_key
GEMINI_API_KEY=your_gemini_api_key
SMTP_EMAIL=your_gmail_address@gmail.com
SMTP_APP_PASSWORD=your_gmail_app_password
```

These are example placeholders only. Actual credentials must be configured locally.

---

## 6. Git and Version Control Approach

Development was performed using incremental Git commits.

Meaningful features and fixes were committed separately to preserve the development history.

The repository was ultimately published under the personal GitHub account:

**Repository:** `rashmidevi-tech/troviqai-scout`

Repository URL:

https://github.com/rashmidevi-tech/troviqai-scout

The project uses a root-level `.gitignore` to exclude environment files, virtual environments, dependencies, build output, and other local development artifacts.

The actual backend `.env` file is not intended to be committed.

---

## 7. Testing Approach

Testing was performed incrementally throughout development.

The main verification areas included:

### Frontend
- Admin/User role selection.
- Conditional panel visibility.
- Expandable and collapsible cards.
- Workspace state isolation.
- Name and email validation.
- Company input validation.
- Loading and error states.
- AI summary display.
- Overview strip display.
- Production build.

### Backend
- FastAPI startup.
- Health endpoint.
- Company summary endpoint.
- Request validation.
- CORS configuration.
- Firecrawl integration.
- Gemini integration.
- Structured response validation.
- Invitation email endpoint.
- Email service error handling.

### End-to-End Integrations
- React → FastAPI.
- FastAPI → Firecrawl.
- Firecrawl content → Gemini.
- Gemini response → React UI.
- React Admin Panel → FastAPI → Gmail SMTP.

---

## 8. AI Coding Assistant Usage

An AI coding assistant was used as a development aid for implementation planning, code recommendations, troubleshooting, and reviewing technical approaches.

The development process followed these principles:

1. Clearly define the requirement before requesting code changes.
2. Ask the assistant to inspect the existing implementation where possible.
3. Request the minimum necessary changes.
4. Avoid introducing unnecessary dependencies or architectural complexity.
5. Review the proposed implementation before accepting it.
6. Test the changes locally.
7. Investigate unexpected behavior before modifying unrelated code.
8. Record significant decisions and troubleshooting outcomes.

AI-generated recommendations were not treated as automatically correct. Changes were reviewed, tested, and modified where necessary.

---

## 9. Current Project Capabilities

TroviqAI Scout currently includes:

- Mocked Admin/User role selection.
- Role-based panel visibility.
- Expandable Admin and Workspace panels.
- Admin Add User invitation form.
- Name and email validation.
- Gmail SMTP invitation delivery.
- Company name and URL input.
- Firecrawl website crawling and company search.
- Google Gemini company intelligence generation.
- Company summary generation.
- Services identification.
- Buyer role identification.
- Buyer segment identification.
- Structured service and buyer ICP information.
- Overview strip with service and buyer ICP counts.
- Frontend loading, validation, and error handling.
- Protection against duplicate company-summary submissions through button disabling.

---

## 10. Development Principles

The following principles guided the development of TroviqAI Scout:

- Incremental implementation rather than building everything at once.
- Separation of frontend and backend responsibilities.
- Dedicated services for external integrations.
- Environment-based configuration for secrets.
- Structured data where reliable calculations are required.
- Factual AI output grounded in retrieved website content.
- Graceful handling of errors and insufficient information.
- Minimal dependencies and straightforward code structure.
- Local testing before accepting implementation changes.

---

## 11. Conclusion

TroviqAI Scout demonstrates an AI-powered company research workflow that combines website crawling, LLM-based analysis, structured company intelligence, and role-based application functionality.

The project also demonstrates practical experience integrating external services, designing REST APIs, handling asynchronous frontend operations, protecting application secrets, and troubleshooting third-party API issues.

This development log provides a record of the decisions, implementation steps, and verification performed throughout the project.