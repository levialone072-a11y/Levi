# Modern Personal Portfolio SPA & Admin Dashboard

A full-stack, production-ready personal portfolio single-page application (SPA) built with Vite, React, Tailwind CSS, Node.js, Express, JWT Authentication, and SQLite (with PostgreSQL migration support).

---

## Architecture Overview

- **Frontend**: Vite + React + Lucide Icons + Tailwind CSS (Glassmorphic dark/light UI, modal certificate viewer, dynamic contact form, smooth scrolling)
- **Backend API**: Node.js + Express REST API (`/api/auth`, `/api/settings`, `/api/certificates`, `/api/messages`, `/api/upload`)
- **Database**: Self-contained SQLite database file stored at `server/data/database.sqlite` (pre-seeded with admin user and sample data). Full DDL available in `server/migrations/schema.sql`.
- **Security**: JWT session tokens + Bcrypt password hashing + Protected admin endpoints.
- **Containerization**: Docker & `docker-compose.yml` multi-stage build.

---

## Quick Start (Local Development)

### 1. Install Dependencies
Run the following in the project root directory:
```bash
npm run setup
```

### 2. Start Backend & Frontend Simultaneously
```bash
npm run dev
```
- **Frontend SPA**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000`

---

## Admin Portal Access

- **Login URL**: Click the **"Admin Login"** / **"Admin Panel"** button in the header or footer.
- **Default Email**: `admin@portfolio.com`
- **Default Password**: `admin123`

*Note: You can update your admin password and profile details directly from the Admin Content tab.*

---

## API Endpoints Reference

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/login` | Login & generate JWT token | Public |
| `GET` | `/api/auth/me` | Fetch authenticated admin details | Yes |
| `GET` | `/api/settings` | Get homepage bio, title, skills, experience | Public |
| `PUT` | `/api/settings` | Update portfolio text, CV URL, photo, socials | Yes |
| `GET` | `/api/certificates` | Fetch list of all certificates | Public |
| `POST` | `/api/certificates` | Add new certificate | Yes |
| `PUT` | `/api/certificates/:id` | Edit certificate details | Yes |
| `DELETE` | `/api/certificates/:id` | Delete certificate | Yes |
| `POST` | `/api/messages` | Submit contact form | Public |
| `GET` | `/api/messages` | Fetch contact form submissions | Yes |
| `PATCH` | `/api/messages/:id/read` | Toggle message read/unread status | Yes |
| `DELETE` | `/api/messages/:id` | Delete message from inbox | Yes |
| `POST` | `/api/upload` | Upload image or PDF document | Yes |

---

## Docker Deployment

### 1. Build and Run with Docker Compose
```bash
docker-compose up -d --build
```
The entire full-stack app will compile and serve on port `5000`. Persistent database and file uploads are stored in Docker named volumes (`portfolio-data`, `portfolio-uploads`).

---

## HTTPS & Production Server Setup

1. Copy `.env.example` to `.env` and set `JWT_SECRET`.
2. Configure Nginx using `nginx.conf` for reverse proxying to `http://localhost:5000`.
3. Generate SSL certificates via Let's Encrypt:
   ```bash
   sudo certbot --nginx -d yourdomain.com
   ```
