# Internship Report
## Development of a Full-Stack Web Application for Shreya Construction Pvt. Ltd.

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Company Overview](#2-company-overview)
3. [Objectives of the Internship](#3-objectives-of-the-internship)
4. [Project Overview](#4-project-overview)
5. [System Architecture](#5-system-architecture)
6. [Technology Stack](#6-technology-stack)
7. [Database Design](#7-database-design)
8. [Backend Development](#8-backend-development)
9. [Frontend Development](#9-frontend-development)
10. [Admin Panel](#10-admin-panel)
11. [Key Features Implemented](#11-key-features-implemented)
12. [PPMO Integration & Government Project Data](#12-ppmo-integration--government-project-data)
13. [Challenges Faced](#13-challenges-faced)
14. [Learnings & Outcomes](#14-learnings--outcomes)
15. [Conclusion](#15-conclusion)

---

## 1. Introduction

This report documents the work carried out during my internship, which involved the design, development, and deployment of a full-stack web application for **Shreya Construction Pvt. Ltd.**, a government infrastructure contractor based in Nepal. The application serves as the company's official digital presence — showcasing its government projects, services, team, and contact information — while also providing a secure admin panel for content management.

The project was built using the **MERN stack** (MongoDB, Express.js, React, Node.js) and follows modern web development practices including RESTful API design, JWT-based authentication, cloud image storage, and responsive UI design.

---

## 2. Company Overview

**Shreya Construction Pvt. Ltd.** is a PPMO-registered government infrastructure contractor operating primarily in **Karnali Province (Province 6)** of Nepal. The company specializes in:

- Road construction and upgrading
- Bridge construction (RCC and modular)
- Government building construction (Palika Bhawan, schools, hospitals)
- Design & Build (Turnkey) projects
- Project management and BOQ preparation

The company holds **PPMO Class A registration** and is empanelled with the **Department of Local Infrastructure (DoLIDAR)** and the **Department of Roads (DoR)**. Its primary operational districts include **Jumla, Mugu, Humla, Dolpa, and Kalikot** in Karnali Province.

**Key Personnel:**
| Name | Role | Experience |
|------|------|------------|
| Dhurba Bahadur Shahi | CEO | 7+ years |
| Bikash Jadhari | Chief Civil Engineer | 5+ years |
| Bhim Bohora | Site Engineer | 6+ years |

**Contact:**
- Phone: +977-9843011875, +977-9858390431
- Email: shreyaconstruction62@gmail.com, shreyaconstruction2075@gmail.com

---

## 3. Objectives of the Internship

The primary objectives of this internship were:

1. Design and develop a professional company website for Shreya Construction Pvt. Ltd.
2. Build a RESTful backend API using Node.js and Express.js
3. Implement a MongoDB database with Mongoose ODM for data management
4. Develop a dynamic React frontend with smooth animations and responsive design
5. Create a secure admin panel for managing projects, services, and contact messages
6. Integrate Cloudinary for cloud-based image storage and management
7. Implement JWT-based authentication for admin access control
8. Populate the system with real government project data from Karnali Province

---

## 4. Project Overview

The application is a **full-stack MERN web application** divided into two main parts:

### 4.1 Public Website
A multi-page website accessible to all visitors, featuring:
- **Home page** — Hero section, stats counter, featured projects, services overview, and CTA
- **About page** — Company story, team, certifications, values, and operational provinces
- **Projects page** — Filterable, searchable, paginated project portfolio with PPMO details
- **Project Detail page** — Full project information including tender number, contract number, procuring entity, contract amount, contractor class, and dates
- **Services page** — Detailed service offerings
- **Contact page** — Contact form with backend submission, WhatsApp link, and map

### 4.2 Admin Panel
A protected dashboard accessible only to authenticated admins:
- **Dashboard** — Overview statistics
- **Projects management** — Full CRUD with image upload
- **Services management** — Full CRUD
- **Messages** — View and manage contact form submissions

---

## 5. System Architecture

The application follows a **client-server architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT (React)                       │
│         Vite + React + TailwindCSS + Framer Motion       │
│              Running on: http://localhost:5173            │
└─────────────────────┬───────────────────────────────────┘
                      │ HTTP/REST (Axios)
                      │ JWT Bearer Token (protected routes)
┌─────────────────────▼───────────────────────────────────┐
│                  SERVER (Node.js + Express)               │
│         REST API  |  Auth Middleware  |  Multer           │
│              Running on: http://localhost:5000            │
└──────────┬──────────────────────────┬───────────────────┘
           │                          │
┌──────────▼──────────┐   ┌──────────▼──────────────────┐
│   MongoDB Atlas      │   │      Cloudinary CDN          │
│  (Cloud Database)    │   │   (Image Storage & Delivery) │
│  Mongoose ODM        │   │                              │
└─────────────────────┘   └─────────────────────────────┘
```

### API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/health` | Public | Health check |
| POST | `/api/auth/login` | Public | Admin login |
| GET | `/api/auth/me` | Private | Get current user |
| GET | `/api/projects` | Public | Get all projects (filter/paginate) |
| GET | `/api/projects/:id` | Public | Get single project |
| GET | `/api/projects/stats` | Private | Project statistics |
| POST | `/api/projects` | Private | Create project |
| PUT | `/api/projects/:id` | Private | Update project |
| DELETE | `/api/projects/:id` | Private | Delete project |
| GET | `/api/services` | Public | Get active services |
| POST | `/api/services` | Private | Create service |
| PUT | `/api/services/:id` | Private | Update service |
| DELETE | `/api/services/:id` | Private | Delete service |
| POST | `/api/contact` | Public | Submit contact form |
| GET | `/api/contact` | Private | Get all messages |
| PUT | `/api/contact/:id/read` | Private | Mark as read |
| DELETE | `/api/contact/:id` | Private | Delete message |

---

## 6. Technology Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI component library |
| Vite | 8.x | Build tool and dev server |
| React Router DOM | 7.x | Client-side routing |
| TailwindCSS | 4.x | Utility-first CSS framework |
| Framer Motion | 12.x | Animations and transitions |
| Axios | 1.x | HTTP client for API calls |
| React Hot Toast | 2.x | Toast notifications |
| React Icons | 5.x | Icon library |
| Yet Another React Lightbox | 3.x | Image lightbox gallery |
| TypeScript | 6.x | Type safety (config/tooling) |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 24.x | JavaScript runtime |
| Express.js | 4.x | Web framework |
| Mongoose | 8.x | MongoDB ODM |
| JWT (jsonwebtoken) | 9.x | Authentication tokens |
| bcryptjs | 2.x | Password hashing |
| Multer | 2.x | File upload handling |
| multer-storage-cloudinary | 4.x | Cloudinary storage engine |
| Helmet | 7.x | HTTP security headers |
| CORS | 2.x | Cross-origin resource sharing |
| Morgan | 1.x | HTTP request logging |
| express-validator | 7.x | Input validation |
| dotenv | 16.x | Environment variable management |

### Cloud Services
| Service | Purpose |
|---------|---------|
| MongoDB Atlas | Cloud-hosted NoSQL database |
| Cloudinary | Image upload, storage, and CDN delivery |

---

## 7. Database Design

The application uses **MongoDB** (NoSQL) with **Mongoose** ODM. There are four collections:

### 7.1 User Collection
```js
{
  name: String,
  email: String (unique),
  password: String (bcrypt hashed),
  role: String (enum: 'admin'),
  createdAt: Date,
  updatedAt: Date
}
```

### 7.2 Project Collection
The most complex model, extended with PPMO/tender fields:
```js
{
  // Core fields
  title: String (required),
  description: String (required),
  category: String (enum: Road|Bridge|Building|Turnkey|Renovation|Drainage),
  location: String,
  completionYear: Number,
  client: String,
  area: String,
  status: String (enum: Completed|Ongoing|Upcoming),
  featured: Boolean,
  images: [{ url: String, publicId: String }],

  // PPMO / Tender fields
  tenderNumber: String,       // e.g. CRM/JML/02/2082/83
  contractNumber: String,     // e.g. MKRM/CNT/02/2082
  procuringEntity: String,    // e.g. Mugum Karmarong Rural Municipality
  contractAmount: String,     // e.g. NPR 1,85,40,000
  contractorClass: String,    // enum: Class A|B|C|D
  contractDate: String,       // e.g. 2082-01-15
  completionDate: String,     // e.g. 2082-12-30
  province: String,           // enum: all 7 provinces

  createdAt: Date,
  updatedAt: Date
}
```

### 7.3 Service Collection
```js
{
  title: String (required),
  description: String (required),
  icon: String,
  features: [String],
  isActive: Boolean,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 7.4 Contact Collection
```js
{
  name: String (required),
  email: String (required),
  phone: String,
  subject: String,
  message: String (required),
  isRead: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 8. Backend Development

### 8.1 Project Structure
```
server/
├── config/
│   ├── db.js              # MongoDB connection
│   └── cloudinary.js      # Cloudinary configuration
├── controllers/
│   ├── authController.js
│   ├── projectController.js
│   ├── serviceController.js
│   └── contactController.js
├── middlewares/
│   ├── auth.js            # JWT protect middleware
│   ├── errorHandler.js    # Global error handler
│   └── validate.js        # express-validator middleware
├── models/
│   ├── User.js
│   ├── Project.js
│   ├── Service.js
│   └── Contact.js
├── routes/
│   ├── authRoutes.js
│   ├── projectRoutes.js
│   ├── serviceRoutes.js
│   └── contactRoutes.js
├── utils/
│   ├── seed.js            # Database seeder
│   └── migrate-categories.js
├── .env
├── index.js               # Entry point
└── package.json
```

### 8.2 Authentication Flow
1. Admin submits credentials to `POST /api/auth/login`
2. Server verifies email and compares bcrypt-hashed password
3. On success, server signs a JWT with 7-day expiry
4. Client stores token in `localStorage`
5. All protected routes use the `protect` middleware which verifies the Bearer token
6. On 401 response, client clears storage and redirects to `/admin/login`

### 8.3 Image Upload Flow
1. Admin selects images in the admin panel
2. Multer processes the multipart form data
3. `multer-storage-cloudinary` uploads directly to Cloudinary
4. Cloudinary returns a URL and `publicId`
5. These are stored in the project's `images` array in MongoDB
6. On project deletion or image removal, `cloudinary.uploader.destroy(publicId)` is called to clean up

---

## 9. Frontend Development

### 9.1 Project Structure
```
client/src/
├── assets/
├── components/
│   ├── admin/
│   │   └── AdminLayout.jsx
│   ├── Footer.jsx
│   ├── LoadingSpinner.jsx
│   ├── Navbar.jsx
│   ├── PageProgress.jsx
│   ├── PageTransition.jsx
│   ├── ProjectCard.jsx
│   ├── ProtectedRoute.jsx
│   ├── ScrollToTop.jsx
│   ├── SectionTitle.jsx
│   └── StatsCounter.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── admin/
│   │   ├── AdminLogin.jsx
│   │   ├── AdminMessages.jsx
│   │   ├── AdminProjects.jsx
│   │   ├── AdminServices.jsx
│   │   └── Dashboard.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Home.jsx
│   ├── NotFound.jsx
│   ├── ProjectDetail.jsx
│   ├── Projects.jsx
│   └── Services.jsx
├── services/
│   └── api.js
├── App.jsx
├── main.jsx
└── index.css
```

### 9.2 Routing
The app uses **React Router DOM v7** with lazy loading for all pages:

- Public routes are wrapped in `PublicLayout` (Navbar + Footer)
- Admin routes are protected by `ProtectedRoute` which checks `AuthContext`
- All pages are lazy-loaded with `React.lazy()` for code splitting
- `AnimatePresence` from Framer Motion handles page transition animations

### 9.3 State Management
- **AuthContext** — global authentication state (user, token, login/logout)
- **Local component state** — `useState` for forms, filters, pagination
- **No external state library** — React's built-in state is sufficient for this scale

### 9.4 Key UI Components

**StatsCounter** — Animated counter section showing company stats:
- 65+ Government Projects
- 7+ Years of Excellence
- 4+ Engineers
- 20+ Site Incharge
- 2 Provinces (Province 5 & 6)

**ProjectCard** — Displays project thumbnail, category badge, status, location, year, and a link to the detail page.

**ProjectDetail** — Full project page with:
- Hero image with overlay
- Project description
- Image gallery with lightbox
- Sidebar with project details and PPMO/tender information

---

## 10. Admin Panel

The admin panel is accessible at `/admin` and is fully protected by JWT authentication.

### 10.1 Features

**Dashboard**
- Total projects, services, and messages count
- Recent contact messages
- Project breakdown by category and status

**Projects Management**
- View all projects in a paginated table
- Add new project with full PPMO fields:
  - Title, category, status, location, completion year
  - Client, area/length
  - Tender number, contract number
  - Procuring entity, contract amount
  - Contractor class, province
  - Contract date, completion date
  - Image upload (multiple, max 10)
  - Featured toggle
- Edit existing projects (update fields, add/remove images)
- Delete projects (also removes images from Cloudinary)

**Services Management**
- Add, edit, delete services
- Toggle service visibility (active/inactive)
- Reorder services

**Messages**
- View all contact form submissions
- Mark as read/unread
- Delete messages

---

## 11. Key Features Implemented

### 11.1 Responsive Design
The entire application is fully responsive using TailwindCSS utility classes, working seamlessly on mobile, tablet, and desktop screens.

### 11.2 Page Transitions & Animations
Framer Motion is used throughout for:
- Page enter/exit transitions
- Scroll-triggered animations on cards and sections
- Animated stats counter (counts up when scrolled into view)
- Navbar mobile menu animation

### 11.3 Image Lightbox
Project detail pages include a full-screen image lightbox using `yet-another-react-lightbox`, allowing users to browse all project photos.

### 11.4 Search & Filter
The projects page includes:
- Category filter buttons (Road, Bridge, Building, Turnkey, Renovation, Drainage)
- Text search (searches title, description, location)
- Server-side pagination (9 projects per page)

### 11.5 Contact Form
The contact form includes:
- Client-side validation (required fields, email format)
- Server-side submission to MongoDB
- Toast notifications for success/error
- Subject dropdown with Nepal government project categories

### 11.6 WhatsApp Integration
A WhatsApp chat button on the Contact page links directly to the company's WhatsApp number (`+977-9843011875`) using the `wa.me` deep link.

### 11.7 Gold Progress Bar
A thin gold progress bar (`nprogress`) appears at the top of the page on every route change, providing visual feedback during navigation.

---

## 12. PPMO Integration & Government Project Data

A significant part of this project involved understanding Nepal's **Public Procurement Management Office (PPMO)** system and structuring project data accordingly.

### 12.1 PPMO Fields Added to Project Model
Each project in the database can store:

| Field | Example Value |
|-------|--------------|
| Tender Number | `CRM/JML/02/2082/83` |
| Contract Number | `MKRM/CNT/02/2082` |
| Procuring Entity | `Mugum Karmarong Rural Municipality, Mugu` |
| Contract Amount | `NPR 1,85,40,000` |
| Contractor Class | `Class B` |
| Contract Date | `2082-01-15` |
| Completion Date | `2082-12-30` |
| Province | `Karnali` |

### 12.2 Seeded Projects — Karnali Province (Province 6)
The database was seeded with 17 real-style government projects from Karnali Province:

| District | Project | Category |
|----------|---------|----------|
| Mugu | Construction of Palika Bhawan, Mugum Karmarong Rural Municipality | Building |
| Mugu | Upgrading of Gamgadhi–Rara Lake Road | Road |
| Mugu | Construction of Health Post Building, Khatyad Rural Municipality | Building |
| Jumla | Construction of Chandannath Municipality Office Building | Building |
| Jumla | Blacktopping of Jumla–Sinja Road Section | Road |
| Jumla | Construction of RCC Bridge over Tila River | Bridge |
| Jumla | Construction of Shree Karnali Secondary School Building | Building |
| Humla | Construction of Simikot Airport Terminal Building | Building |
| Humla | Rural Road Construction, Namkha Rural Municipality | Road |
| Humla | Construction of District Hospital Building, Simikot | Building |
| Dolpa | Construction of Tripurasundari Municipality Office | Building |
| Dolpa | Upgrading of Dunai–Juphal Road | Road |
| Dolpa | Construction of RCC Bridge over Thuli Bheri River | Bridge |
| Kalikot | Construction of Raskot Municipality Office Building | Building |
| Kalikot | Blacktopping of Kalikot–Manma Road Section | Road |
| Kalikot | Construction of Khandachakra Secondary School | Building |
| Kalikot | Construction of Modular Bridge over Karnali River | Bridge |

---

## 13. Challenges Faced

### 13.1 MongoDB Atlas DNS Resolution
Connecting to MongoDB Atlas from certain network environments caused DNS SRV lookup failures. This was resolved by overriding the system DNS servers to use Google's public resolvers (`8.8.8.8`, `1.1.1.1`) in the database configuration.

### 13.2 Image Upload with Cloudinary
Handling multipart form data alongside JSON fields required careful configuration of Multer and the Cloudinary storage engine. Ensuring images were deleted from Cloudinary when projects were deleted or images were removed required tracking `publicId` values for every uploaded file.

### 13.3 PPMO Data Structure
Understanding the Nepal government's PPMO procurement system — tender numbering conventions, contractor classification, procuring entity hierarchy — required research to accurately represent real government project data.

### 13.4 Responsive Admin Modal
The admin project form modal contains many fields (including all PPMO fields). Making it scrollable, sticky-header, and usable on mobile screens required careful layout work.

### 13.5 Lazy Loading & Code Splitting
Configuring React's `lazy()` and `Suspense` with `AnimatePresence` required careful ordering to avoid animation conflicts during the initial page load.

---

## 14. Learnings & Outcomes

### Technical Skills Gained
- **Full-stack MERN development** — end-to-end application from database to UI
- **RESTful API design** — proper HTTP methods, status codes, and response structures
- **JWT authentication** — stateless auth with token storage and refresh handling
- **Cloud services** — MongoDB Atlas for database hosting, Cloudinary for media
- **React patterns** — Context API, lazy loading, custom hooks, protected routes
- **TailwindCSS** — utility-first responsive design at scale
- **Framer Motion** — production-quality animations and page transitions

### Domain Knowledge Gained
- Understanding of Nepal's **PPMO procurement system** and e-bidding process
- Familiarity with **DoLIDAR, DoR, CAAN** as procuring entities
- Knowledge of **NBC (Nepal Building Code)** compliance requirements
- Understanding of **Karnali Province** geography and infrastructure challenges

### Professional Skills Gained
- Working with real client requirements and translating them into technical solutions
- Iterative development — making changes based on client feedback
- Data management — seeding, migrating, and maintaining a production database

---

## 15. Conclusion

This internship provided a comprehensive, hands-on experience in full-stack web development. The project — a complete company website and admin panel for Shreya Construction Pvt. Ltd. — was successfully designed, developed, and populated with real government project data from Karnali Province, Nepal.

The application demonstrates a production-ready MERN stack architecture with secure authentication, cloud image storage, responsive design, and domain-specific features tailored to Nepal's government construction sector. The PPMO tender details integration makes the project portfolio genuinely useful for showcasing the company's government contracting credentials.

The experience of working on a real-world project — with actual client data, real procurement numbers, and genuine business requirements — provided invaluable practical knowledge that goes beyond academic learning.

---

*Report prepared as part of internship documentation.*
*Project: Shreya Construction Pvt. Ltd. — Full Stack Web Application*
*Technology Stack: MongoDB · Express.js · React · Node.js (MERN)*
