
# Placement Tracker

A MERN application that helps students manage job and internship applications, deadlines, and application progress in one place.

## Features

- Add, edit, and delete job or internship applications
- Track application statuses:
  - Applied
  - Assessment
  - Interview
  - Offer
  - Rejected
- Search applications by company name
- Filter applications by status
- View application status counts
- Set application deadlines
- Store job links and notes
- Frontend and backend validation
- Readable error messages for invalid requests

## Technologies Used

- MongoDB
- Mongoose
- Express 5
- Node.js
- React 18
- Vite
- JavaScript
- HTML and CSS

## Architecture

The application follows a client-server architecture.

React Frontend → Express REST API → Mongoose → MongoDB

### Project Structure

```text
placement-tracker/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       ├── components/
│       │   ├── ApplicationForm.jsx
│       │   └── ApplicationList.jsx
│       └── styles.css
├── server/
│   ├── app.js
│   ├── index.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applications.js
│   └── test/
│       └── api.test.js
├── home.png
├── edit.png
├── package.json
└── README.md
```

## REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve applications |
| GET | `/api/applications?status=Applied` | Filter by status |
| GET | `/api/applications?search=Google` | Search by company |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Setup and Installation

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB Atlas account or a running MongoDB instance

### 1. Clone the repository

```bash
git clone https://github.com/manoranjan7781/placement-tracker.git
cd placement-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the application

Run:

```bash
npm run setup
```

This creates the backend environment configuration file.

Open `server/.env` and configure your MongoDB connection string.

Example:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/placement_tracker
PORT=5000
```

Replace the placeholders with your actual MongoDB connection details.

### 4. Start the application

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

## Testing

Run the backend automated test suite:

```bash
npm test
```

### Automated Test Coverage

The existing backend tests verify:

- Rejection of empty application data
- Rejection of non-object request bodies
- Validation of application status and job links
- Rejection of invalid application IDs
- Handling of unknown API routes

The tests validate error-handling behavior without requiring a database connection.

### Frontend Verification

The frontend production build was verified using:

```bash
npm run build --prefix client
```

Manual frontend testing verified:

- Company names containing only spaces are rejected
- Job roles containing only spaces are rejected
- Leading and trailing spaces are removed before submission
- Validation errors disappear after correcting the input
- Existing application editing functionality continues to work

## Screenshots

### Application Dashboard

![Placement Tracker Dashboard](home.png)

### Edit Application

![Placement Tracker Edit Application](edit.png)

## AI-Assisted Development Experience (Code0)

Code0 was used as an AI-assisted development tool to review the existing codebase, identify potential improvements, and implement focused changes.

All suggested changes were reviewed and verified before being accepted.

### Activity 1: Codebase Analysis

**Objective:** Understand the existing application architecture and identify safe improvements without modifying project files.

**Code0 contribution:**
- Reviewed the React frontend components and application structure
- Analyzed Express routes and the Mongoose application model
- Examined API validation and error-handling behavior
- Reviewed the existing backend test suite
- Identified possible improvements in backend validation, frontend usability, and accessibility

**Independent verification:**
- Reviewed the analyzed source files
- Ran the existing backend test suite
- Confirmed that no project files were modified during the analysis

**Outcome:** Improved understanding of the application architecture and identified improvements for subsequent development activities.

### Activity 2: Backend Request Body Validation

**Objective:** Improve API robustness by rejecting invalid request body types.

**Code0 contribution:**
- Implemented validation to reject null, array, string, and numeric request bodies where a JSON object is expected
- Added a clear HTTP 400 error response for invalid request bodies
- Added automated tests covering invalid request body types

**Files modified:**
- `server/app.js`
- `server/routes/applications.js`
- `server/test/api.test.js`

**Independent verification:**
- Ran the backend test suite
- Verified that all 5 tests passed
- Reviewed the code changes before committing and pushing them

**Outcome:** Improved backend input validation and added automated regression coverage.

### Activity 3: Frontend Application Form Validation

**Objective:** Prevent company names and job roles containing only whitespace from being submitted.

**Code0 contribution:**
- Implemented whitespace validation in the React application form
- Used JavaScript `trim()` to remove leading and trailing spaces
- Added a clear validation error for empty company or role values after trimming
- Cleared validation errors when users corrected the required fields
- Preserved existing form fields, save behavior, and editing functionality

**File modified:**
- `client/src/components/ApplicationForm.jsx`

**Independent verification:**
- Successfully built the frontend using Vite
- Manually tested whitespace-only company and role values
- Verified that extra spaces are trimmed before submission
- Verified that validation errors disappear after correcting inputs
- Verified that existing editing functionality continues to work

**Git commit:**

`1fa4644 - Improve application form validation`

**Outcome:** Improved form usability and prevented invalid company and role values from being submitted.

### AI Development Reflection

Code0 helped accelerate code review, identify edge cases, implement focused improvements, and add test coverage.

The development process involved understanding the existing codebase, evaluating AI suggestions, reviewing diffs, running tests and builds, and manually verifying application behavior.

AI-generated changes were reviewed and verified before being accepted into the project.

## Known Limitations

- No authentication or user-specific data isolation
- All users share the same application list
- No pagination
- Search and filtering in the UI operate on the loaded list
- Automated backend tests do not cover successful database-backed CRUD operations
- MongoDB must be configured correctly for the application to persist data

## Future Improvements

- Add user authentication and authorization
- Associate applications with individual users
- Add database integration tests for CRUD operations
- Improve loading states and accessibility
- Add pagination and sorting
- Add deployment configuration

## Author

Manoranjan K

GitHub: [manoranjan7781](https://github.com/manoranjan7781)
