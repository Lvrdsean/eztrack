# EZTrack
## Summary
EZTrack is a web-based application tool designed to track job applications and manage related information in a more centralized and interactive form. The project focuses on providing a secure, user-friendly platform that simplifies the job search process by allowing users to store application details, organize information data, monitor statuses, and manage resumes efficiently. It will feature an application tracker, personalization abilities, and an application to resume word matcher tool. 

A full-stack project, integrating frontend, backend, authentication, and database systems.

## Objective
The primary objective of EZTrack is to improve organization, visibility, and efficiency for individuals actively job seeking and have to deal with numerous applications. The project aims to apply full-stack development concepts, including user authentication, RESTful APIs, and relational data management, while reinforcing best practices in system architecture, security, and project structure.

## Target Audience
**Primary Users:** Job seekers who want a structured way to track applications and related information

**Secondary Stakeholders:** Developers and students learning full-stack web development

## Technology Background
EZTrack was built using modern web development technologies chosen for scalability, security, and ease of integration:
**Next.js** – Frontend framework used for building the user interface, routing, and client-side interactions

**Express.js** – Backend framework used to create RESTful APIs and manage application logic

**Neon DB (PostgreSQL)** – Serverless, cloud-based relational database used to store structured application and user data

**Firebase Authentication** – Handles secure user login and session management

**GitHub** – Used for version control and for SE practice

**VS Code** – Primary development environment for coding, debugging, and testing


## How to Run Code
**Prerequisites**

- Node.js (v18 or later recommended)

- npm or yarn

- Firebase project (for authentication)

- Neon PostgreSQL database instance

### 1. Install Dependencies
#### Frontend
```
cd frontend
npm install OR npm i
```

#### Backend
```
cd backend
npm install OR npm i 
```


### 2. Environment Configuration
Create a .env file in both the frontend and backend directories and add the required environment variables.

**Backend (.env example):**
```
DATABASE_URL="postgresql://neondb_owner:npg_Lh1GXzTcOMb4@ep-plain-grass-ad1207nr-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
FIREBASE_API_KEY="AIzaSyCNLHBJnezlNYqgDyH1SE7S6UP8Vks_F50"
```

**Frontend (.env.local example):**
NEXT_PUBLIC_FIREBASE_API_KEY="AIzaSyCNLHBJnezlNYqgDyH1SE7S6UP8Vks_F50"
NEXT_PUBLIC_API_URL=http://localhost:5050


### 3. Run the Application
#### To start BOTH servers:
```
cd eztrack
npm run dev
```


### 4. Access the Application
#### Frontend Application
Open your browser and navigate to:
```http://localhost:5173```

#### Backend Application 
Open your browser and navigate to:
```http://localhost:5050```



## Notes
This project is under active development and some features may be partially implemented.


Ensure backend services are running before interacting with frontend features.



