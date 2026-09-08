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


## Prompt 3 — Admin Panel UI

### Prompt

I have completed and verified the mocked Admin/User role selection.

The next requirement is to implement only the Admin Panel UI.

Requirements:
- The Admin Panel should contain an "Add User" form.
- Include fields for:
  - Name
  - Email
- Include a "Send" button.
- Add basic client-side validation:
  - Name is required.
  - Email is required and should have basic email format validation.
- Display a simple validation message when the input is invalid.
- For now, the Send button should NOT call an API or send an email.
- The form can simply demonstrate successful submission locally.
- Keep the implementation simple and easy to understand.
- Do not implement SendGrid yet.
- Do not create the backend yet.
- Do not modify the Workspace Panel functionality.
- Do not add routing, authentication, or external libraries.
- Do not modify DESIGN.md or README.md or PROMPT_LOG.md.

Before making changes, explain which files you plan to modify and why.

### Claude Response / Recommendation

Claude explained that it could not access the local repository directly.

It proposed modifying only:
- `frontend/src/App.jsx`
- `frontend/src/App.css`

The proposed implementation replaces the Admin Panel placeholder with an Add User form containing Name and Email fields, basic client-side validation, and a local-only Send action.

The Workspace Panel and existing role-selection logic remain unchanged.

Claude did not introduce routing, authentication, external libraries, backend integration, or SendGrid.

### Decision

Accepted.

### Changes Made

Replaced the Admin Panel placeholder in `App.jsx` with the form implementation proposed by Claude and added the corresponding validation/error/success styles to `App.css`.

### Reason

The implementation satisfied the Admin Panel UI requirement while keeping the feature simple and separating the UI work from the later backend and SendGrid integration.

### Verification

Tested the Admin Panel locally.

- Empty Name → validation message displayed correctly.
- Empty Email → validation message displayed correctly.
- Invalid Email → validation message displayed correctly.
- Valid Name and Email → local success message displayed correctly.
- No API or email was sent.

All initial Admin Panel tests passed.

## Prompt 4 — Improve Admin Panel Validation

### Prompt

I tested the Admin Panel form and the required-field and email validations are working correctly.

I also want to add space-related validation, as I noticed two issues during testing:

**Issue 1 — Name accepts numbers**

The Name field currently accepts numbers, for example `12345`.

**Issue 2 — Name and Email accept leading/trailing spaces**

The Name and Email fields currently allow whitespace at the beginning or end of the input. For example:
- `" Rashmi"` should be rejected.
- `"Rashmi "` should be rejected.
- `" rashmi@example.com"` should be rejected.
- `"rashmi@example.com "` should be rejected.

Please update the validation so that:

**Name:**
- is required
- must not start or end with whitespace
- accepts normal names containing letters and spaces
- rejects numbers
- rejects inappropriate special characters

**Email:**
- is required
- must not start or end with whitespace
- should continue using the existing basic email format validation

Please keep the validation simple and easy to understand.

Before making changes, explain exactly what validation you plan to add and which files you will modify.

Do not add external libraries.
Do not implement backend or SendGrid functionality.
Do not modify the Workspace Panel or role selection.

### Claude Response / Recommendation

Claude proposed modifying only the `validate()` function inside `frontend/src/App.jsx`.

It identified that using `.trim()` before validation could hide leading/trailing whitespace. It proposed checking the raw input against its trimmed value before applying the name and email format validations.

For Name:
- Check required validation using the trimmed value.
- Check for leading/trailing whitespace.
- Check that the name contains only letters and spaces.

For Email:
- Check required validation using the trimmed value.
- Check for leading/trailing whitespace.
- Continue using the existing email format validation.

No changes were proposed to the Workspace Panel, role selector, CSS, backend, or SendGrid.

### Decision

Accepted.

### Changes Made

Updated the `validate()` function in `frontend/src/App.jsx` with the additional name and email whitespace validation and name character validation.

### Reason

During testing of the initial Admin Panel implementation, I identified that numeric names and leading/trailing whitespace were being accepted. The updated validation addresses these cases while keeping the implementation simple.

### Verification

Tested the updated Admin Panel validation locally.

- Leading whitespace in Name → rejected correctly.
- Trailing whitespace in Name → rejected correctly.
- Leading whitespace in Email → rejected correctly.
- Trailing whitespace in Email → rejected correctly.
- Name containing numbers → rejected correctly.
- Name containing special characters → rejected correctly.
- Valid name such as `Rashmi Devi` → accepted.
- Invalid email format → rejected correctly.
- Valid email → accepted.

All tested validation cases worked as expected.