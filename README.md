# Hostel Management System

<div align="center">

![Hostel Management](https://img.shields.io/badge/Hostel-Management-blue)
![License](https://img.shields.io/badge/License-ISC-green)
![Node Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)
![React Version](https://img.shields.io/badge/react-19.2.6-blue)

**A comprehensive full-stack web application for efficient hostel operations and student management**

[Features](#features) • [Tech Stack](#technology-stack) • [Installation](#installation) • [Documentation](#documentation) • [Contributing](#contributing)

</div>

---

## 📋 Overview

Hostel Management System is a modern, production-ready full-stack application designed to streamline hostel operations and enhance student living experiences. The platform provides comprehensive tools for student registration, room allocation, attendance tracking, fee management, complaint resolution, and real-time notifications.

The system is built with a scalable microservices-oriented architecture, featuring a robust Node.js/Express backend with MongoDB persistence and a responsive React frontend with modern UI/UX patterns.

---

## ✨ Features

### 🔐 Authentication & Authorization
- Secure JWT-based authentication
- Role-based access control (Student, Admin, Staff)
- Password encryption with bcryptjs
- Session management with token-based authentication

### 👥 User Management
- User registration and profile management
- Role-based user creation and management
- Profile updates and account management
- Admin dashboard for user oversight

### 🏠 Hostel & Room Management
- Multi-building hostel infrastructure
- Dynamic room type configuration
- Room capacity and status tracking
- Automated room allocation system
- Real-time room availability updates

### 👨‍🎓 Student Management
- Comprehensive student registration
- Enrollment tracking
- Personal information management
- Room assignment and history
- Academic information storage

### 📅 Attendance Management
- Daily attendance marking
- Historical attendance records
- Attendance analytics and reports
- Student and admin views
- Automated attendance tracking

### 💰 Fee Management
- Dynamic fee structure configuration
- Online fee payment submission
- Payment status tracking
- Fee history and invoicing
- Arrears management

### 📝 Complaint Management
- Student complaint filing system
- Multi-category complaint support
- Real-time status tracking
- Staff resolution workflow
- Complaint history and analytics

### 📢 Notices & Notifications
- Broadcast announcements system
- Targeted notifications
- Real-time notification updates
- Notice history and archiving
- Push notification support

### 📊 Analytics & Reports
- System-wide statistics dashboard
- Attendance reports
- Fee collection analytics
- Complaint resolution metrics
- Student demographics

---

## 🛠️ Technology Stack

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Node.js** | ≥18.0.0 | JavaScript runtime environment |
| **Express.js** | 5.2.1 | Web application framework |
| **MongoDB** | Latest | NoSQL database |
| **Mongoose** | 9.6.2 | MongoDB object modeling |
| **JWT** | 9.0.3 | Authentication & authorization |
| **bcryptjs** | 3.0.3 | Password encryption |
| **Multer** | 2.1.1 | File upload handling |
| **CORS** | 2.8.6 | Cross-origin resource sharing |
| **dotenv** | 17.4.2 | Environment variable management |
| **Nodemon** | 3.1.14 | Development auto-reload |

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 19.2.6 | UI library |
| **Vite** | 8.0.12 | Build tool & dev server |
| **React Router** | 7.15.1 | Client-side routing |
| **Redux Toolkit** | 2.12.0 | State management |
| **Tailwind CSS** | 4.3.0 | Utility-first CSS framework |
| **Axios** | 1.16.1 | HTTP client |
| **React Icons** | 5.6.0 | Icon library |
| **Lucide React** | 1.16.0 | Modern icon set |
| **ESLint** | 10.3.0 | Code linting |

### DevOps & Tools
- **Git** - Version control
- **npm** - Package management
- **Postman** - API testing
- **MongoDB Atlas/Local** - Database hosting

---

## 🏗️ System Architecture

### Architecture Diagram
```
┌─────────────────────────────────────────────────────────────────┐
│                        Client Layer                              │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  React SPA (Vite)                                          │ │
│  │  ├─ Pages (Dashboard, Attendance, Fees, etc.)             │ │
│  │  ├─ Components (Modal, Navbar, Sidebar)                   │ │
│  │  └─ Redux State Management                                │ │
│  └────────────────────────────────────────────────────────────┘ │
└──────────────────────┬──────────────────────────────────────────┘
                       │ HTTP/REST with JWT Auth
┌──────────────────────▼──────────────────────────────────────────┐
│                    API Gateway Layer                             │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Express.js Server                                         │ │
│  │  ├─ Auth Middleware (JWT Verification)                    │ │
│  │  ├─ CORS & Security Middleware                            │ │
│  │  └─ Request Validation                                    │ │
│  └────────────────────────────────────────────────────────────┘ │
└──────────────────────┬──────────────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
┌───────▼────┐ ┌────────▼─────┐ ┌────▼────────┐
│ Controllers│ │  Middleware  │ │   Routes   │
└───────┬────┘ └────────┬─────┘ └────┬────────┘
        │              │              │
        └──────────────┼──────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│                   Business Logic Layer                           │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Services & Models                                         │ │
│  │  ├─ Student Management                                    │ │
│  │  ├─ Room Allocation                                       │ │
│  │  ├─ Attendance Tracking                                   │ │
│  │  ├─ Fee Processing                                        │ │
│  │  ├─ Complaint Resolution                                  │ │
│  │  └─ Notification System                                   │ │
│  └────────────────────────────────────────────────────────────┘ │
└──────────────────────┬──────────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│                    Data Access Layer                             │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Mongoose Models (ODM)                                     │ │
│  │  ├─ User Model                                            │ │
│  │  ├─ Student Model                                         │ │
│  │  ├─ Hostel & Room Models                                  │ │
│  │  ├─ Attendance Model                                      │ │
│  │  ├─ Fee Model                                             │ │
│  │  ├─ Complaint Model                                       │ │
│  │  ├─ Notice Model                                          │ │
│  │  └─ Notification Model                                    │ │
│  └────────────────────────────────────────────────────────────┘ │
└──────────────────────┬──────────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│                 Database Layer (MongoDB)                         │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Collections & Schemas                                     │ │
│  │  ├─ users                 ├─ attendance                    │ │
│  │  ├─ students              ├─ fees                          │ │
│  │  ├─ hostels               ├─ complaints                    │ │
│  │  ├─ rooms                 ├─ notices                       │ │
│  │  │                        └─ notifications                 │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow
See [Data Flow Diagram (DFD)](./DFD.md) for detailed data movement through the system.

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** ≥ 18.0.0 ([Download](https://nodejs.org/))
- **npm** ≥ 9.0.0 (comes with Node.js)
- **MongoDB** ≥ 5.0 ([Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- **Git** ([Download](https://git-scm.com/))
- **Code Editor** (VS Code recommended)

### Verify Installation
```bash
node --version      # v18.0.0 or higher
npm --version       # 9.0.0 or higher
git --version       # 2.x or higher
```

---

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/hostel-management-system.git
cd hostel-management-system
```

### 2. Backend Setup

#### Navigate to Backend Directory
```bash
cd backend
```

#### Install Dependencies
```bash
npm install
```

#### Create Environment Configuration
Create a `.env` file in the `backend/` directory:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/hostel_db?retryWrites=true&w=majority
# OR for local MongoDB:
# MONGO_URI=mongodb://localhost:27017/hostel_db

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# File Upload
MAX_FILE_SIZE=5242880  # 5MB in bytes
UPLOAD_PATH=./uploads
```

#### Start Backend Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Backend will run at `http://localhost:5000`

### 3. Frontend Setup

#### Navigate to Frontend Directory
```bash
cd ../frontend
```

#### Install Dependencies
```bash
npm install
```

#### Create Frontend Environment Configuration
Create a `.env.local` file in the `frontend/` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

#### Start Frontend Development Server
```bash
npm run dev
```

Frontend will run at `http://localhost:5173`

### 4. Initialize Database (Optional)
To seed the database with initial data:
```bash
cd backend
npm run data:import
```

---

## ⚙️ Configuration

### Environment Variables Reference

#### Backend Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `PORT` | number | Yes | Server port (default: 5000) |
| `NODE_ENV` | string | Yes | Environment mode (development/production) |
| `MONGO_URI` | string | Yes | MongoDB connection string |
| `JWT_SECRET` | string | Yes | Secret key for JWT signing (min 32 chars) |
| `JWT_EXPIRE` | string | No | JWT expiration time (default: 7d) |
| `FRONTEND_URL` | string | No | Frontend URL for CORS |
| `MAX_FILE_SIZE` | number | No | Max upload size in bytes |
| `UPLOAD_PATH` | string | No | Upload directory path |

#### Frontend Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `VITE_API_URL` | string | Yes | Backend API base URL |

---

## 📁 Project Structure

```
hostel-management-system/
├── backend/
│   ├── controllers/          # Request handlers
│   │   ├── attendanceController.js
│   │   ├── complaintController.js
│   │   ├── feeController.js
│   │   ├── hostelController.js
│   │   ├── noticeController.js
│   │   ├── notificationController.js
│   │   ├── statsController.js
│   │   ├── studentController.js
│   │   └── userController.js
│   ├── middleware/           # Express middleware
│   │   └── authMiddleware.js
│   ├── models/              # Mongoose schemas
│   │   ├── Attendance.js
│   │   ├── Complaint.js
│   │   ├── Fee.js
│   │   ├── Hostel.js
│   │   ├── Notice.js
│   │   ├── Notification.js
│   │   ├── Room.js
│   │   ├── Student.js
│   │   └── User.js
│   ├── routes/              # API endpoints
│   │   ├── attendanceRoutes.js
│   │   ├── complaintRoutes.js
│   │   ├── feeRoutes.js
│   │   ├── hostelRoutes.js
│   │   ├── noticeRoutes.js
│   │   ├── notificationRoutes.js
│   │   ├── statsRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── uploadRoutes.js
│   │   └── userRoutes.js
│   ├── utils/               # Helper functions
│   │   └── generateToken.js
│   ├── uploads/             # File storage
│   ├── server.js            # Server entry point
│   ├── seeder.js            # Database seeder
│   ├── package.json
│   └── .env                 # Environment variables (create this)
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── AllocationModal.jsx
│   │   │   ├── FeeSubmissionModal.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── RoomModal.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── StudentModal.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Attendance.jsx
│   │   │   ├── Complaints.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── FeeList.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Notices.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── RoomManagement.jsx
│   │   │   └── StudentList.jsx
│   │   ├── redux/           # State management
│   │   │   ├── store.js
│   │   │   └── slices/
│   │   │       ├── authService.js
│   │   │       └── authSlice.js
│   │   ├── layouts/         # Layout components
│   │   │   └── DashboardLayout.jsx
│   │   ├── constants/       # Constants & dummy data
│   │   │   └── dummyData.js
│   │   ├── assets/          # Static assets
│   │   ├── App.jsx          # Root component
│   │   ├── App.css
│   │   ├── main.jsx         # Entry point
│   │   └── index.css
│   ├── public/              # Public assets
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── .env.local           # Environment variables (create this)
│   └── index.html
│
├── docs/
│   ├── DFD.md              # Data Flow Diagram
│   └── API.md              # API documentation
│
├── README.md               # This file
├── Report.md
└── .gitignore
```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
All protected endpoints require JWT token in the Authorization header:
```
Authorization: Bearer <JWT_TOKEN>
```

### Core Endpoints

#### Authentication
- `POST /users/register` - User registration
- `POST /users/login` - User login
- `GET /users/profile` - Get current user profile

#### Student Management
- `GET /students` - List all students
- `POST /students` - Create new student
- `GET /students/:id` - Get student details
- `PUT /students/:id` - Update student
- `DELETE /students/:id` - Delete student

#### Hostel & Room Management
- `GET /hostels` - List hostels
- `POST /hostels` - Create hostel
- `GET /rooms` - List rooms
- `POST /rooms/allocate` - Allocate room to student

#### Attendance
- `POST /attendance/mark` - Mark attendance
- `GET /attendance/:studentId` - Get attendance records
- `GET /stats/attendance` - Attendance statistics

#### Fee Management
- `GET /fees` - List fees
- `POST /fees/submit` - Submit fee payment
- `GET /fees/status/:studentId` - Get fee status

#### Complaints
- `POST /complaints` - File complaint
- `GET /complaints` - List complaints
- `PUT /complaints/:id` - Update complaint status

#### Notices & Notifications
- `GET /notices` - List notices
- `POST /notices` - Create notice
- `GET /notifications` - Get notifications

#### Statistics
- `GET /stats` - System-wide statistics
- `GET /stats/attendance` - Attendance stats
- `GET /stats/fees` - Fee collection stats

For detailed API documentation with request/response examples, see [API Documentation](./docs/API.md).

---

## 💾 Database Schema

### User Model
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: Enum['Student', 'Admin', 'Staff'],
  phone: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Student Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  enrollmentNumber: String (unique),
  batch: String,
  branch: String,
  semester: Number,
  roomId: ObjectId (ref: Room),
  dateOfJoining: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Room Model
```javascript
{
  _id: ObjectId,
  hostelId: ObjectId (ref: Hostel),
  roomNumber: String,
  type: Enum['Single', 'Double', 'Triple'],
  capacity: Number,
  currentOccupancy: Number,
  students: [ObjectId] (ref: Student),
  status: Enum['Available', 'Full', 'Maintenance'],
  createdAt: Date,
  updatedAt: Date
}
```

For complete schema definitions, see model files in `backend/models/`.

---

## 👥 User Roles & Permissions

### Student
- ✅ View personal profile
- ✅ Track attendance
- ✅ View room information
- ✅ Submit fees
- ✅ File complaints
- ✅ View notices
- ✅ Receive notifications

### Admin
- ✅ Manage all users
- ✅ Create/edit students
- ✅ Manage hostels and rooms
- ✅ Allocate rooms
- ✅ View system statistics
- ✅ Post notices
- ✅ Resolve complaints

### Staff
- ✅ Mark attendance
- ✅ View student information
- ✅ Manage complaints
- ✅ View notices
- ✅ Access reports

---

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcryptjs for secure password storage
- **CORS Protection** - Cross-origin request filtering
- **Input Validation** - Server-side data validation
- **Role-Based Access Control** - Permission-based resource access
- **Environment Variables** - Sensitive data protection
- **Secure Headers** - HTTP security headers

---

## 📊 Development Workflow

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/feature-name

# Make changes and commit
git add .
git commit -m "feat: add feature description"

# Push to remote
git push origin feature/feature-name

# Create Pull Request on GitHub
```

### Code Style
- Follow ESLint configuration
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Linting
```bash
# Frontend
cd frontend
npm run lint

# Backend - configure ESLint if needed
```

---

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Manual API Testing
- Use Postman collection (available in docs/)
- Test all endpoints with valid/invalid payloads
- Verify error handling

---

## 🚢 Deployment

### Backend Deployment (Heroku/Render)
```bash
# Set environment variables in hosting platform
# Deploy main branch
git push heroku main
```

### Frontend Deployment (Vercel/Netlify)
```bash
# Build for production
npm run build

# Deploy build folder
# - Vercel: connect GitHub repo
# - Netlify: connect GitHub repo or drag-and-drop build folder
```

---

## 📈 Performance Optimization

- **Database Indexing** - Indexes on frequently queried fields
- **Caching** - Implement Redis for session caching (future)
- **Lazy Loading** - React components lazy loading
- **Code Splitting** - Webpack/Vite code splitting
- **API Response Compression** - gzip compression
- **CDN** - Static asset delivery optimization

---

## 🐛 Troubleshooting

### Backend Issues

**Port Already in Use**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

**MongoDB Connection Error**
- Verify MongoDB is running
- Check `MONGO_URI` in `.env`
- Ensure MongoDB credentials are correct

**JWT Token Expired**
- Clear browser localStorage
- Re-login to get new token

### Frontend Issues

**Port 5173 Already in Use**
```bash
npm run dev -- --port 5174
```

**Module Not Found**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Styling Issues**
```bash
npm run dev  # Restart dev server to rebuild Tailwind
```

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Vite Documentation](https://vitejs.dev/)

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. **Fork the Repository**
   ```bash
   git clone https://github.com/yourusername/hostel-management-system.git
   ```

2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature
   ```

3. **Commit Changes**
   ```bash
   git commit -m "feat: description of changes"
   ```

4. **Push to Branch**
   ```bash
   git push origin feature/your-feature
   ```

5. **Open a Pull Request**
   - Describe your changes
   - Link related issues
   - Ensure CI/CD passes

### Code of Conduct
- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow

---

## 📝 License

This project is licensed under the **ISC License** - see the LICENSE file for details.

---

## 📧 Contact & Support

- **Issues** - Report bugs via GitHub Issues
- **Discussions** - Ask questions in GitHub Discussions
- **Email** - your.email@example.com
- **Documentation** - [Read the docs](./docs/)

---

## 🙏 Acknowledgments

- MongoDB for robust database solutions
- Express.js community for excellent framework
- React team for powerful UI library
- All contributors and supporters

---

**Made with ❤️ for better hostel management**

Last Updated: May 2026 | Version: 1.0.0
