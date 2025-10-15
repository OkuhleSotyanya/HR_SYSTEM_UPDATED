HR Management System — Frontend (Updated)

This repository contains the frontend for the HR Management System, developed using Vue.js.
It provides a clean, modern interface for authentication and HR data management.
Recent updates include UI improvements, functional fixes, and enhanced consistency across views.

 Overview

This frontend allows HR administrators and users to log in, manage employee data, and interact with the HR Management backend.
The latest revision focuses on improved usability, styling consistency, and stable local testing.

 Recent Changes

Rebuilt src/views/LoginView.vue as a complete Vue Single File Component.

Standardized design using a unified color scheme and card-based layout.

Fixed pages that were not fetching data correctly from the database.

Implemented a local-only login mode for frontend testing (no backend connection required).

Added this updated README with clear setup instructions and test credentials.

Default Test Credentials (Local/Dev)

Use these credentials for local testing (client-side validation only):

Email: admin@gmail.com

Password: admin123

 These credentials are for development only.
Do not use them in production environments.

 Setup & Run (Frontend)

Install dependencies

cd HR_SYSTEM_UPDATED
npm install


Start the development server

npm run serve


Access the app

http://localhost:8080/#/login


Login

Use the test credentials above.

Successful login will redirect to:

http://localhost:8080/#/dashboard

 Notes & Recommendations

The project archive includes a node_modules folder — remove it before committing to version control.

Replace the temporary client-side login with a secure backend authentication flow using API calls and token-based sessions.

Never store real passwords or API keys directly in the repository. Use environment variables or a secrets manager.

Maintain consistent design across all views using shared Vue components and SCSS variables.