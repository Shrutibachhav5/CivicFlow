# CivicFlow – Multilingual Civic Complaint Management System

CivicFlow is a full-stack web application that helps citizens report civic issues and enables government departments to manage, assign, track, and resolve complaints through a centralized platform.

The application supports English, Marathi, and Hindi interfaces. It also integrates offline AI-based translation to convert Marathi and Hindi complaint content into English while preserving the original submission.

## Key Features

### Citizen Module
- User registration and authentication.
- Submit civic complaints with title, description, category, and location.
- Upload photo and video evidence.
- Select complaint locations using an interactive map.
- Voice input for complaint titles.
- View complaint status and activity timeline.
- Receive in-app and email notifications.
- Use the application in English, Marathi, or Hindi.

### Officer Module
- View complaints assigned to the officer.
- Review original complaint content and English translations.
- Update complaint status.
- Add resolution remarks.
- Track complaint activity and progress.

### Administrator Module
- Manage officers and departments.
- Assign complaints to officers.
- Monitor complaint statistics.
- View analytics and complaint status charts.
- Filter and manage complaints.

### AI-Powered Translation
- Offline Marathi-to-English translation.
- Offline Hindi-to-English translation.
- Uses AI4Bharat IndicTrans2.
- Runs through Python and CTranslate2 on the local CPU.
- Preserves original complaint text.
- Stores translated title and description.
- Tracks translation status.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite 8, CSS |
| Maps | React Leaflet, Leaflet |
| Backend | Java 21, Spring Boot 4.2 |
| Database | PostgreSQL |
| ORM | Spring Data JPA, Hibernate |
| Security | Spring Security |
| AI Translation | IndicTrans2, CTranslate2 |
| Translation Runtime | Python 3.11 |
| Build Tools | Maven, npm |

## System Architecture

```text
                 CITIZEN / OFFICER / ADMIN
                            |
                            v
                  React Frontend (Vite)
                       Port 5173
                            |
                       REST APIs
                            |
                            v
                 Spring Boot Backend
                       Port 8080
                            |
             +--------------+--------------+
             |              |              |
             v              v              v
         PostgreSQL     File Storage   Notification
          Database       Evidence       Services
                            |
                            v
                  Translation Service
                            |
                            v
                    Python translate.py
                            |
                            v
                   IndicTrans2 Model
                    (CTranslate2)
                            |
                            v
                   English Translation
                            |
                            v
                  PostgreSQL Database
```

## Project Structure

```text
CivicFlow/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/civicflow/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── entity/
│   │   │   │   ├── repository/
│   │   │   │   └── service/
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   └── mvnw
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── index.html
│
├── translation/
│   ├── translate.py
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

Large model files, downloaded archives, virtual environments, and the IndicTrans2 source repository are intentionally excluded from Git.

## Prerequisites

Install the following software:

- Git
- Java JDK 21
- Node.js and npm
- PostgreSQL
- Python 3.11

## Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/Shrutibachhav5/CivicFlow.git
cd CivicFlow
```

### 2. Configure PostgreSQL

Create a database named:

```sql
CREATE DATABASE civicflow_db;
```

Create your local backend configuration by copying the example file:

Windows PowerShell:

```powershell
Copy-Item backend/src/main/resources/application-example.properties backend/src/main/resources/application.properties
```

Edit `application.properties` and provide your PostgreSQL username and password.

### 3. Start the Backend

Open a terminal:

```powershell
cd backend
```

Set `JAVA_HOME` to your JDK 21 installation if it is not already configured.

Then run:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL:

`http://localhost:8080`

### 4. Start the Frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

## Offline Translation Setup

The translation component requires additional setup because the AI model is large and is not included in the Git repository.

1. Install Python 3.11.
2. Create a virtual environment inside `translation/venv`.
3. Install the dependencies listed in `translation/requirements.txt`.
4. Obtain the AI4Bharat IndicTrans2 inference source.
5. Obtain the `ai4bharat/BPCC` dataset's `additional/indic-en-dist.tar.gz` model archive, subject to its access and licensing requirements.
6. Extract the model into `translation/models/indic-en-dist`.
7. Keep the IndicTrans2 source inside `translation/IndicTrans2`.

The expected paths are:

```text
translation/
├── translate.py
├── requirements.txt
├── IndicTrans2/
│   └── inference/
├── models/
│   └── indic-en-dist/
└── venv/
```

The backend invokes the local Python translation script. If translation fails, the complaint is retained and its translation status records the failure rather than preventing complaint submission.

**Note:** Translation requires the Python environment, IndicTrans2 source, and model files to be installed locally. Cloning the GitHub repository alone does not install the translation model.

## Email Configuration

Email notifications are disabled by default.

To enable Gmail SMTP notifications, configure the following environment variables:

- `CIVICFLOW_EMAIL_ENABLED=true`
- `CIVICFLOW_GMAIL_USERNAME`
- `CIVICFLOW_GMAIL_APP_PASSWORD`

Use a Gmail App Password rather than your regular Gmail password. Never commit credentials to GitHub.

## Evidence Uploads

The application supports:
- Images: JPG, PNG, WEBP.
- Videos: MP4, WEBM.
- Maximum image size: 10 MB.
- Maximum video size: 50 MB.

Uploaded files are stored locally in `uploads/complaints` and are excluded from Git.

## Testing

Backend tests:

```powershell
cd backend
.\mvnw.cmd test
```

Frontend production build:

```powershell
cd frontend
npm run build
```

## Current Project Status

- Full-stack application implemented.
- Citizen, officer, and administrator workflows implemented.
- Multilingual user interface implemented.
- Offline Marathi and Hindi translation integrated and tested.
- Complaint evidence uploads and location selection implemented.
- In-app and email notification functionality implemented.
- Backend compilation and frontend production build verified.

## Future Improvements

- Automated tests for authentication and complaint workflows.
- Complaint escalation and overdue tracking.
- Production deployment and cloud file storage.
- Production security and performance improvements.

## Author

**Shruti Bachhav**

Computer Engineering

GitHub: [Shrutibachhav5](https://github.com/Shrutibachhav5)

---

*Developed as a full-stack academic project to improve transparency and accessibility in civic complaint management.*