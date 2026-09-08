# AI Coding Assistant Prompt Log

## Prompt 1 — React Frontend Setup

### Prompt
I am working on a take-home case study.
Please set up only the React frontend for this existing repository using Vite.
Requirements:
- Create the frontend inside a folder named frontend
- Use React with JavaScript
- Keep the setup minimal
- Do not implement any application features yet
- Do not create the backend
- Do not add authentication
- Do not add Firecrawl, SendGrid, or LLM integration yet
- Do not modify DESIGN.md or README.md
- Explain the files you create and the commands you recommend running
Before making changes, briefly explain your planned approach.

### Claude Response / Recommendation
Claude first explained its planned approach:
- Inspect the repository structure.
- Scaffold a minimal Vite + React application using the JavaScript template.
- Install the required dependencies.
- Keep the frontend minimal without routing, state management, API clients, or application features.
- Report the files created and commands required to run the application.

Claude then noted that it could not access my local repository. It therefore recommended running the following commands locally:

npm create vite@latest frontend -- --template react
cd frontend
npm install

Claude also explained that the Vite setup would create the React frontend files inside the `frontend` folder and would not modify `DESIGN.md` or `README.md`.

### Decision
Accepted

### Changes Made
I followed Claude's recommendation and created the React + Vite frontend locally.
During the Vite setup, I selected ESLint and allowed npm to install the dependencies and start the development server.

### Reason
The recommendation matched the design note and kept the initial frontend setup minimal. No unnecessary application features or external integrations were added at this stage.

### Verification
The Vite development server started successfully at:
http://localhost:5173/
The application was verified locally and the generated frontend files were reviewed before committing them.

### Git Commit
`feat: scaffold React frontend`


## Prompt 2 — Mocked Role Selection

### Prompt

I have now scaffolded a minimal React + Vite frontend inside the frontend folder.
The next requirement is to implement only the mocked role selection for the case study.
Requirements:
- Create a simple role selector with two options: Admin and User.
- Store the selected role in React state.
- When Admin is selected, display placeholders for:
  - Admin Panel
  - Workspace Panel
- When User is selected, display only:
  - Workspace Panel
- Do not implement the Admin Panel functionality yet.
- Do not implement the Workspace Panel functionality yet.
- Do not add authentication.
- Do not add routing.
- Do not add external libraries.
- Keep the implementation simple and easy to understand.
- Do not modify DESIGN.md or README.md or PROMPT_LOG.md.
Before making changes, explain which files you plan to modify and why.

### Claude Response / Recommendation

Claude explained that it could not access the local repository directly.

It proposed modifying only:
- `frontend/src/App.jsx`
- `frontend/src/App.css`

The proposed implementation uses React `useState` to store the selected role and radio buttons to switch between Admin and User.

For Admin, both Admin Panel and Workspace Panel placeholders are rendered.

For User, only the Workspace Panel placeholder is rendered.

Claude did not introduce routing, authentication, external libraries, or additional files.

### Decision

Accepted.

### Changes Made

Replaced the default Vite `App.jsx` and `App.css` content with the role-selection implementation proposed by Claude.

### Reason

The implementation satisfies the mocked role-selection requirement while keeping the solution simple and avoiding unnecessary dependencies or architecture at this stage.

### Verification

The application was run locally using the Vite development server.

The User role was tested and displayed only the Workspace Panel.

The Admin role was tested and displayed both the Admin Panel and Workspace Panel.

### Git Commit

`feat: add role selection`