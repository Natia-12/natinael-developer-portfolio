# Shortly — URL Shortener & Analytics Dashboard

A full-stack URL shortening application built with React, Node.js, Express, and MongoDB. It allows users to generate short links, manage shortened URLs, track link clicks, and monitor URL performance through an analytics dashboard.

**Live Application:** https://shortly-url-shortener-indol.vercel.app/

**Backend API:** https://shortly-url-api-new.onrender.com/

---

## Overview

Shortly is a full-stack web application designed to simplify URL management.

Users can transform long URLs into short, shareable links and monitor their performance through a centralized dashboard.

The application uses a React frontend, an Express REST API, and MongoDB for persistent data storage.

## Features
## Application Screenshots

### Dashboard
![Shortly Dashboard](docs/screenshots/dashboard.png)

### URL Management
![URL Management](docs/screenshots/url-management.png)

### Analytics
![Analytics Dashboard](docs/screenshots/analytics.png)
- **URL Shortening:** Generate unique short codes for long URLs.
- **URL Management:** View and manage shortened links.
- **Click Tracking:** Track the number of visits to each shortened URL.
- **Analytics Dashboard:** View total URLs, total clicks, and average clicks.
- **Popular Links:** Identify popular shortened URLs.
- **Performance Visualization:** Display link performance using charts.
- **URL Validation:** Validate submitted URLs before shortening.
- **Automatic Redirection:** Redirect visitors to their original destinations.
- **Responsive Interface:** Access the dashboard across different screen sizes.

## Technology Stack

### Frontend
- React 19
- Vite 8
- JavaScript (ES6+)
- CSS
- Recharts

### Backend
- Node.js
- Express.js 5
- REST API
- Mongoose

### Database
- MongoDB Atlas

### Deployment
- Vercel — Frontend hosting
- Render — Backend hosting
- MongoDB Atlas — Cloud database

## System Architecture

```text
             USER
               |
               v
       REACT FRONTEND
          (Vercel)
               |
               | HTTP Requests
               v
       EXPRESS REST API
          (Render)
               |
               v
          MONGOOSE
               |
               v
         MONGODB ATLAS
```

## API Documentation

Base URL:

```text
https://shortly-url-api-new.onrender.com
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API health |
| POST | `/api/shorten` | Create a shortened URL |
| GET | `/api/urls` | Retrieve shortened URLs |
| GET | `/api/analytics/summary` | Retrieve analytics summary |
| GET | `/api/analytics/popular` | Retrieve popular URLs |
| GET | `/:shortCode` | Redirect to original URL |

### Create a Shortened URL

**Endpoint:**

```http
POST /api/shorten
```

**Request Body:**

```json
{
  "originalUrl": "https://www.example.com"
}
```

The API validates the submitted URL, generates a unique short code, and stores the URL in MongoDB.

## Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Natia-12/natinael-developer-portfolio.git
```

### 2. Navigate to the Backend

```bash
cd natinael-developer-portfolio/projects/url-shortener
```

### 3. Install Backend Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `url-shortener` directory.

Add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the MongoDB placeholder with your own connection string.

Never commit your `.env` file to GitHub.

### 5. Start the Backend

```bash
npm run dev
```

The backend runs locally at:

```text
http://localhost:5000
```

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd natinael-developer-portfolio/projects/url-shortener/client
```

Install dependencies:

```bash
npm install
```

### 7. Start the Frontend

```bash
npm run dev
```

Open the local development address displayed by Vite, normally:

```text
http://localhost:5173
```

The Vite development proxy forwards `/api` requests to the local backend at port 5000.

For production deployment, configure the frontend environment variable:

```env
VITE_API_URL=https://shortly-url-api-new.onrender.com
```

## Deployment

The application is deployed using three services:

| Service | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

### Frontend Deployment

The Vercel project uses the following root directory:

```text
projects/url-shortener/client
```

Production environment variable:

```env
VITE_API_URL=https://shortly-url-api-new.onrender.com
```

### Backend Deployment

The backend is hosted on Render.

The backend uses the following environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Render provides the production port through its environment configuration.

## Project Structure

```text
url-shortener/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── src/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── url.js
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

## Future Improvements

- User authentication and authorization.
- Custom short URL aliases.
- QR code generation.
- Link expiration and deletion.
- Advanced analytics and reporting.
- Date-based click statistics.

## Developer

**Natinael Assefa Workeye**

Junior Full-Stack Developer

Interested in building practical web applications using modern JavaScript technologies.

**GitHub:** https://github.com/Natia-12

**Live Project:** https://shortly-url-shortener-indol.vercel.app/

---

*Built as a practical full-stack development portfolio project.*