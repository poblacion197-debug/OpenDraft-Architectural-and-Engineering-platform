# System Architecture Blueprint: Architecture Portfolio & Client Matchmaking Platform

This document serves as the master specification and implementation roadmap for building a web-based platform that connects architects (professionals and students) with clients. It is structured for direct ingestion by an AI coding agent (e.g., Antigravity IDE agent) to assist in codebase generation, database schema creation, and frontend layout structure.

---

## 1. Executive Summary & Core Concept
The platform acts as a hybrid between an open design inspiration gallery (similar to Behance/Pinterest) and a functional business lead directory (similar to Houzz/LinkedIn). 
* **Core Value Proposition:** Democritizes architectural discovery by allowing both established professionals and rising students to showcase blueprint designs, floor plans, and 3D renders. Clients can browse freely, gain inspiration, and initiate direct professional contact with creators.
* **Architecture:** Completely decoupled headless backend providing a RESTful API, consumed by a dynamic, single-page application frontend.

---

## 2. User Roles & Permission Matrix

The system enforces strict Role-Based Access Control (RBAC) across three distinct tiers:

| Feature / Permission | Admin (Me) | Architect (Pro/Student) | Ordinary User (Client) |
| :--- | :---: | :---: | :---: |
| Access Django Admin Panel | ✅ Yes | ❌ No | ❌ No |
| Global Content Moderation / Deletion | ✅ Yes | ❌ No | ❌ No |
| User Verification & Badge Assignment | ✅ Yes | ❌ No | ❌ No |
| Post/Edit/Delete Own Blueprints & Projects | ✅ Yes | ✅ Yes | ❌ No |
| Access Personal Portfolio Dashboard | ✅ Yes | ✅ Yes | ❌ No (Client Profile Only) |
| Browse Feed & View High-Res Projects | ✅ Yes | ✅ Yes | ✅ Yes |
| Bookmark / Save Designs to Collection | ✅ Yes | ✅ Yes | ✅ Yes |
| Contact/Inquire to Architect | ✅ Yes | ✅ Yes (Networking) | ✅ Yes |

### Architect Role Distinctions:
* **Student Architect:** Free tiers, marked with a specific academic/student badge. Allows emerging talent to build a portfolio.
* **Professional Architect:** Marked with a verified professional license badge to ensure corporate or high-budget clients can find certified individuals.

---

## 3. Technical Stack & System Design

### Backend Architecture
* **Framework:** **Django** with **Django REST Framework (DRF)** or **Django Ninja** for high-performance API endpoints.
* **Database:** **PostgreSQL** or **MySQL** (Development can start on **SQLite**).
* **Authentication:** **JSON Web Tokens (JWT)** via `djangorestframework-simplejwt` for stateless, decoupled security.
* **Storage Provider:** External cloud service (**AWS S3** or **Cloudinary**) configured via `django-storages` to host large rendering assets, high-definition blueprints, and vector plans.

### Frontend Architecture
* **Framework:** **React (Vite)** with TypeScript for structural type safety.
* **State Management:** **TanStack Query (React Query)** for efficient server-state caching, automatic background refetching, and zero-latency UI interaction when clicking back into architectural images.
* **Routing:** `react-router-dom` for handling role-based private routes and dynamic portfolio URLs (`/architect/:username`).
* **Styling Tools:** Tailwind CSS paired with a modern component framework like Shadcn UI, Headless UI, or custom utility classes for precise geometric alignment.

### Suggested Project Folder Structure
```text
├── backend/                  # Django Project Root
│   ├── core/                 # Settings, WSGI, Root URLs
│   ├── apps/
│   │   ├── users/            # Custom User Models, Auth, Profiles
│   │   ├── portfolios/       # Projects, Images, Blueprints, Tags
│   │   └── interactions/     # Comments, Saves, Direct Inquiries
│   └── manage.py
└── frontend/                 # React Application Root
    ├── src/
    │   ├── components/       # Shared UI (Cards, Modals, Navbar)
    │   ├── hooks/            # TanStack Query custom data hooks
    │   ├── pages/            # Feed, Dashboard, ProjectDetails, Auth
    │   ├── routes/           # Protected and Public Route definitions
    │   └── App.tsx
```
