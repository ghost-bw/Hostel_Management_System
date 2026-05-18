# Project Report: Hostel Management System
## Software Development Life Cycle (SDLC) Documentation

**Model:** Agile Methodology (Scrum)
**Team Role:** Full-Stack Development Team

---

## 1. Introduction
The Hostel Management System is designed to automate and streamline the day-to-day operations of educational hostels. This report outlines the development journey from inception to maintenance, adhering to Agile principles to ensure flexibility, quality, and user-centric results.

## 2. Planning Phase
Our planning phase focused on defining the project's vision and establishing the roadmap.

### 2.1 Project Vision
The primary goal was to replace manual register-based tracking with a digital solution that manages students, rooms, attendance, fees, and complaints in one place.

### 2.2 Team Collaboration & Tools
*   **Discussion:** The team held initial "Sprint Zero" meetings to define roles. We used **Jira** for task tracking and **GitHub** for version control.
*   **Communication:** Daily Stand-ups (15 mins) were conducted to discuss:
    1. What was done yesterday?
    2. What is the plan for today?
    3. Are there any blockers?

### 2.3 Resource Planning
We chose the **MERN Stack** (MongoDB, Express.js, React, Node.js) for its scalability and the efficiency of using JavaScript across the entire stack.

---

## 3. Analysis & Requirements Definition
In this phase, we translated the vision into technical requirements.

### 3.1 Functional Requirements
*   **Authentication:** Multi-role login (Student, Admin, Staff).
*   **Room Management:** Dynamic creation of hostels and room types.
*   **Allocation:** Systematic allocation of students to available beds.
*   **Financials:** Tracking fee submissions and pending status.
*   **Communication:** Real-time notices and notification system.

### 3.2 Non-Functional Requirements
*   **Security:** JWT-based authentication and password hashing.
*   **Scalability:** Modular backend architecture to handle increasing student counts.
*   **Usability:** A clean, responsive dashboard for both mobile and desktop users.

---

## 4. Design Phase
The design phase involved mapping out the system architecture and user interface.

### 4.1 System Architecture
We adopted a **Client-Server Architecture**:
*   **Backend:** RESTful API built with Express/Node.
*   **Database:** Document-oriented Schema in MongoDB.
*   **Frontend:** Single Page Application (SPA) using React.

### 4.2 Data Flow & Schema Design
*   **DFD:** (Refer to [DFD.md](./DFD.md) for detailed diagrams).
*   **Models:** We designed schemas for `User`, `Student`, `Room`, `Attendance`, `Fee`, and `Complaint`. We used Mongoose middleware for data validation and pre-save hooks (e.g., hashing passwords).

### 4.3 UI/UX Design
Initial wireframes were discussed, focusing on a "Sidebar-Dashboard" layout to provide quick access to all modules. We chose **Tailwind CSS** for rapid UI development and consistent styling.

---

## 5. Implementation (Coding)
Following Agile, we developed the system in iterative sprints. The implementation phase leveraged the **MERN Stack**, focusing on modularity, security, and a seamless user experience.

### 5.1 Technology Stack (MERN)
*   **MongoDB:** A NoSQL database used for flexible, document-based data storage, ideal for evolving requirements.
*   **Express.js:** A minimal and flexible web application framework for Node.js, providing a robust set of features for web and mobile applications.
*   **React:** A declarative, efficient, and flexible JavaScript library for building user interfaces.
*   **Node.js:** A JavaScript runtime built on Chrome's V8 engine, used for building fast and scalable network applications.

### 5.2 Backend Implementation (Server-Side)
The backend is structured as a RESTful API, ensuring a clear separation of concerns between data management and the user interface.

**Core Backend Libraries:**
*   **`express`**: The backbone of our API, handling routing and middleware.
*   **`mongoose`**: An Object Data Modeling (ODM) library for MongoDB and Node.js. It provides a schema-based solution to model our application data.
*   **`jsonwebtoken` (JWT)**: Used for securely transmitting information between parties as a JSON object. We used this for stateless authentication.
*   **`bcryptjs`**: Used for hashing and salting user passwords to ensure maximum security for user credentials.
*   **`multer`**: A middleware for handling `multipart/form-data`, primarily used for uploading PDF fee receipts and student documents.
*   **`cors`**: Enabled Cross-Origin Resource Sharing, allowing our React frontend to communicate with the Node.js backend.
*   **`dotenv`**: Managed environment variables (like Database URIs and JWT Secrets) to keep sensitive configuration out of the source code.

### 5.3 Frontend Implementation (Client-Side)
The frontend was developed using modern React patterns, focusing on component reusability and efficient state management.

**Core Frontend Libraries:**
*   **`react` & `react-dom`**: The core library for building the component-based UI.
*   **`vite`**: Served as our frontend build tool, providing significantly faster development starts and hot module replacement (HMR).
*   **`react-router-dom`**: Handled client-side routing, allowing for a seamless Single Page Application (SPA) experience with multiple views (Dashboard, Login, Profile).
*   **`@reduxjs/toolkit` & `react-redux`**: Managed the global application state. We used Redux slices for managing user authentication state, notifications, and cached data.
*   **`axios`**: A promise-based HTTP client used to make requests to our backend API.
*   **`tailwindcss`**: A utility-first CSS framework used for styling. It allowed us to build custom designs directly in our markup without writing custom CSS.
*   **`lucide-react` & `react-icons`**: Provided a rich set of icons for the dashboard and navigation sidebar.

### 5.4 Sprint Cycles
*   **Sprint 1:** Core Authentication and User Management. Implementation of JWT and Bcrypt on the backend.
*   **Sprint 2:** Hostel and Room Management Module. CRUD operations for hostels and rooms using Mongoose models.
*   **Sprint 3:** Student Registration and Allocation. Integration of Multer for file uploads and Redux for state synchronization.
*   **Sprint 4:** Attendance, Fees, and Complaint systems. Final UI polish and integration of all modules.

---

## 6. Testing Phase
Testing was integrated throughout the development process (Continuous Testing).

### 6.1 Unit & Integration Testing
*   Tested individual API endpoints using tools like **Postman**.
*   Verified that the "Allocation" logic correctly updates room capacity in the database.

### 6.2 User Acceptance Testing (UAT)
*   Simulated a "Student" role to file complaints and view attendance.
*   Simulated an "Admin" role to post notices and verify fees.
*   **Feedback during UAT:** The team realized that uploading PDF receipts for fees was a high-priority requirement, which was added in the final sprint.

---

## 7. Maintenance & Feedback
As part of the Agile lifecycle, the project enters a maintenance phase for continuous improvement.

### 7.1 Maintenance Plan
*   **Bug Tracking:** Monitoring server logs for runtime errors.
*   **Performance:** Optimizing MongoDB queries as the data grows.
*   **Updates:** Keeping npm packages updated to patch security vulnerabilities.

### 7.2 Feedback Loop
*   **Sprint Retrospectives:** After every sprint, the team discussed what went well and what could be improved.
*   **User Feedback:** Potential users (Hostel wardens) suggested a "Statistics" dashboard for a quick overview of occupancy and total fee collection, which led to the creation of the `statsController.js`.

---

## 8. Conclusion
By using the Agile Methodology, our team was able to pivot quickly based on feedback and deliver a functional, high-quality prototype. The separation of concerns between the frontend and backend ensures that the system is maintainable and ready for future feature expansions (e.g., Mess Management, Guest Entry).

---
*End of Report*
