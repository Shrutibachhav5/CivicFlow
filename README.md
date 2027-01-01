# CivicFlow – Multilingual Civic Complaint Management System

CivicFlow is a full-stack web application that helps citizens report civic issues and track their resolution. It provides separate dashboards for citizens, officers, and administrators.

The platform supports English, Marathi, and Hindi. It also integrates offline AI-powered Marathi/Hindi-to-English complaint translation.

## 🌐 Live Demo

**Live Website:** https://civicflow-delta.vercel.app/

**GitHub Repository:** https://github.com/Shrutibachhav5/CivicFlow

## Features

### Citizen
- Register and log in securely.
- Submit civic complaints with descriptions, categories, and locations.
- Attach photo and video evidence.
- Select a location using an interactive map.
- Use voice input for complaint titles.
- Track complaint status and activity history.
- Receive in-app and email notifications.

### Officer
- View complaints assigned to them.
- Read original complaint text and its English translation.
- Update complaint status.
- Add resolution remarks when resolving complaints.

### Administrator
- Manage officers and departments.
- Assign complaints to officers.
- View complaint statistics and analytics.
- Filter and monitor complaints.

## Application Screenshots

### Citizen Dashboard
![Citizen Dashboard](docs/screenshots/citizen-dashboard.png)

### Admin Dashboard
![Admin Dashboard](docs/screenshots/admin-dashboard.png)

### Officer Dashboard
![Officer Dashboard](docs/screenshots/officer-dashboard.png)

### Marathi Interface
![Marathi Interface](docs/screenshots/marathi-interface.png)

### Hindi Interface
![Hindi Interface](docs/screenshots/hindi-interface.png)

### Location Picker
![Location Picker](docs/screenshots/location-picker.png)

## AI Translation

CivicFlow integrates AI4Bharat IndicTrans2 for local Marathi/Hindi-to-English translation.

- Translation runs locally using Python and CTranslate2.
- Original complaint text is preserved.
- English translations are stored separately.
- Translation status is tracked.
- A translation failure does not prevent complaint submission.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, CSS |
| Maps | React Leaflet, Leaflet |
| Backend | Java 21, Spring Boot |
| Database | PostgreSQL, Spring Data JPA, Hibernate |
| Security | Spring Security |
| Translation | Python 3.11, IndicTrans2, CTranslate2 |
| Build tools | Maven, npm |

## Application Architecture

1. The React frontend sends requests to backend REST APIs.
2. Spring Boot handles authentication, complaints, assignments, and notifications.
3. PostgreSQL stores application data.
4. Evidence files are stored separately on the backend.
5. The translation service invokes a local Python script for supported Indian-language complaints.
6. The translated text is saved while the original text remains available.

## Run Locally

### Prerequisites

- Java 21
- Node.js and npm
- PostgreSQL
- Python 3.11 (for AI translation)

### 1. Clone the repository

    git clone https://github.com/Shrutibachhav5/CivicFlow.git
    cd CivicFlow

### 2. Configure PostgreSQL

Create a PostgreSQL database named:

    civicflow_db

Configure your database URL, username, and password in:

    backend/src/main/resources/application.properties

Use `application-example.properties` as a reference. Do not commit your personal database credentials.

### 3. Start the backend

Open PowerShell in the project folder and run:

    cd backend
    $env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-21.0.13.10002-hotspot"
    .\mvnw.cmd spring-boot:run

Backend address:

    http://localhost:8080

### 4. Start the frontend

Open another terminal:

    cd frontend
    npm install
    npm run dev

Frontend address:

    http://localhost:5173

## Offline Translation Setup

The translation integration requires additional local resources that are not included in this Git repository because of their size.

- Python 3.11 environment: `translation/venv`
- IndicTrans2 inference source: `translation/IndicTrans2`
- Model directory: `translation/models/indic-en-dist`

Install the Python dependencies from `translation/requirements.txt` after preparing the required model and inference resources.

The model must be obtained separately from the AI4Bharat BPCC resources, subject to their access and licensing terms.

## Email Notifications

Email notifications can be enabled through environment variables:

- `CIVICFLOW_EMAIL_ENABLED`
- `CIVICFLOW_GMAIL_USERNAME`
- `CIVICFLOW_GMAIL_APP_PASSWORD`

Use a Gmail App Password where applicable. Keep credentials outside the repository.

## Evidence Uploads

Supported evidence formats:

- Images: JPG, PNG, WEBP (maximum 10 MB)
- Videos: MP4, WEBM (maximum 50 MB)

Uploaded evidence is stored locally and is not committed to Git.

## Tests and Build

Run backend tests:

    cd backend
    .\mvnw.cmd test

Build the frontend:

    cd frontend
    npm run build

The existing backend context test checks whether the Spring application context loads successfully. These commands do not represent complete automated testing of every application workflow.

## Future Improvements

- Expand automated unit and integration tests.
- Add complaint escalation workflows.
- Improve production deployment, monitoring, and security configuration.

## Author

Shruti Bachhav
Computer Engineering

GitHub: https://github.com/Shrutibachhav5
