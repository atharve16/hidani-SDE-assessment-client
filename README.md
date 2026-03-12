# Resume Parsing and Job Matching System

A rule-based Resume Parsing and Job Matching System built using
**Node.js, Express, React (Vite), and MongoDB Atlas**.

This system extracts structured information from resumes and job
descriptions and calculates a **skill matching score** without using any
**LLMs or AI APIs**, strictly following the assignment constraints.

------------------------------------------------------------------------

## Objective

The system performs the following tasks:

-   Parse resume PDFs
-   Extract candidate information:
    -   Name
    -   Salary (if present)
    -   Years of experience
    -   Skills
-   Process **large job descriptions**
-   Perform **skill comparison between resume and job descriptions**
-   Calculate a **matching score** for each job

All parsing is performed using **rule-based techniques (regex + skill
dictionary)**.

------------------------------------------------------------------------

## Tech Stack

### Backend

-   Node.js
-   Express.js
-   MongoDB Atlas
-   Mongoose
-   pdf-parse
-   Multer

### Frontend

-   React
-   Vite
-   Axios

------------------------------------------------------------------------

## System Architecture

React Frontend │ ▼ Express API (MVC Architecture) │ ▼ Resume Parser JD
Parser Matching Engine │ ▼ MongoDB Atlas

------------------------------------------------------------------------

## Project Structure

    project-root

    server
     ├── controllers
     │    └── matchController.js
     │
     ├── models
     │    └── ResumeMatch.js
     │
     ├── routes
     │    └── matchRoutes.js
     │
     ├── services
     │    ├── resumeParserService.js
     │    ├── jdParserService.js
     │    └── matcherService.js
     │
     ├── utils
     │    └── regexUtils.js
     │
     ├── config
     │    └── db.js
     │
     ├── uploads
     │
     └── server.js

    client
     ├── src
     │   ├── components
     │   │    ├── UploadForm.jsx
     │   │    └── ResultViewer.jsx
     │   │
     │   ├── App.jsx
     │   └── main.jsx
     │
     └── vite.config.js

    README.md

------------------------------------------------------------------------

## Features

### Resume Parsing

Extracts the following information from resumes:

-   Candidate name
-   Salary
-   Years of experience
-   Skills list

### Job Description Processing

Supports **very large job descriptions** similar to real-world job
postings.

Extracts: - Required skills - Salary information - Experience
requirements - Job description summary

------------------------------------------------------------------------

## Skill Mapping

Each job description skill is compared with resume skills.

Example:

    {
      "skill": "Java",
      "presentInResume": true
    }

------------------------------------------------------------------------

## Matching Score Calculation

The score is calculated using:

    Matching Score = (Matched JD Skills / Total JD Skills) × 100

Example:

    Matched Skills = 3
    Total JD Skills = 6

    Matching Score = 50

------------------------------------------------------------------------

## Database Storage

All matching results are stored in **MongoDB Atlas**.

Stored fields include:

-   Candidate name
-   Resume skills
-   Experience
-   Matching jobs
-   Matching scores
-   Timestamp

------------------------------------------------------------------------

## API Endpoints

### Match Resume With Jobs

POST

    /api/match

Request (multipart/form-data)

    resume: PDF file
    jobDescriptions: large job description text

Example format:

    Sample 1:
    Job description text...

    Sample 2:
    Job description text...

Response Example:

    {
      "name": "John Doe",
      "salary": "12 LPA",
      "yearOfExperience": 4,
      "resumeSkills": ["Java","Spring Boot"],
      "matchingJobs": [
        {
          "jobId": "JD001",
          "role": "Software Engineer",
          "skillsAnalysis": [
            { "skill": "Java", "presentInResume": true },
            { "skill": "Kafka", "presentInResume": false }
          ],
          "matchingScore": 50
        }
      ]
    }

------------------------------------------------------------------------

### Fetch Previous Results

GET

    /api/history

Returns the **latest 20 stored matching results** from MongoDB.

------------------------------------------------------------------------

## Setup Instructions

### Clone Repository

    git clone <your-repository-url>

------------------------------------------------------------------------

### Install Backend Dependencies

    cd server
    npm install

------------------------------------------------------------------------

### Configure Environment Variables

Create `.env` file inside the server folder:

    MONGO_URI=your_mongodb_atlas_connection_string

------------------------------------------------------------------------

### Start Backend Server

    npm run dev

Server runs at:

    http://localhost:5000

------------------------------------------------------------------------

### Install Frontend Dependencies

    cd client
    npm install

------------------------------------------------------------------------

### Start Frontend

    npm run dev

Frontend runs at:

    http://localhost:5173

------------------------------------------------------------------------

## Testing the Application

1.  Upload a resume PDF
2.  Paste large job descriptions
3.  Click **Match Jobs**
4.  View the matching results

------------------------------------------------------------------------

## Rule-Based Approach

The system strictly follows a **rule-based NLP approach**:

-   Regex extraction for salary and experience
-   Dictionary-based skill detection
-   String matching for skill presence
-   No AI / LLM APIs used

This ensures compliance with the assignment requirement of **not using
generative AI services**.

------------------------------------------------------------------------

## Author

Atharve Agrawal

------------------------------------------------------------------------

## License

This project was developed as part of a **technical assessment
assignment**.
