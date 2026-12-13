# Smart Waste Management System

## Project Overview

The Smart Waste Management System is a web-based application developed using the MERN stack. Its aim is to make waste management more organised through digital tools and centralised management. Citizens can submit complaints and track their status, while administrators manage users, workers, complaints and schedules from a central dashboard.

## Technologies Used

- **MongoDB** – Database
- **Express.js** – Backend framework
- **React.js** – Frontend library
- **Node.js** – Server-side JavaScript runtime
- **CSS / Tailwind CSS** – Styling
- **JWT** – Authentication

## Project Modules

- Authentication (login, register, protected routes)
- Citizen dashboard and complaint management
- Administrative dashboard
- User and worker management
- Analytics and reports

## My Contribution

I worked as Member 5 in a team project. My primary responsibility was integrating different team members' modules into one application, coordinating frontend routes and resolving integration issues.

## Installation and Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/Sreeja Majumder/smart-waste-management-system.git
   cd smart-waste-management-system
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
   If the frontend and backend are in separate folders, run this in both.
3. Create a `.env` file in the backend folder:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
4. Start the backend server.
5. Start the frontend development server.

## Running Locally

Backend:

```bash
npm run server
```

Frontend:

```bash
npm run dev
```

## Project Status

Developed as an academic team project. The application is intended to run locally during demonstration.
