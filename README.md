# CleanTrack – Full project (React frontend + Spring Boot backend)

```
Hackathon/
├── cleantrack-frontend/   React + Vite (now talks to the backend, no more localStorage data)
└── cleantrack-backend/    Spring Boot 3 · Java 21 · MySQL · JWT
```

## 1. Run the backend
Needs Java 21, Maven and MySQL running on localhost:3306.

```powershell
cd cleantrack-backend
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your-mysql-password"
mvn spring-boot:run
```
Using generated security password: 76d9d5ed-f110-4b3b-a506-f14f38d3e5c1


The database `cleantrack` and all tables are created automatically.
No MySQL handy? Run with the built-in file database instead:
```powershell
mvn spring-boot:run "-Dspring-boot.run.profiles=h2"
```
Backend runs on http://localhost:8080.

## 2. Run the frontend
```powershell
cd cleantrack-frontend
npm install
npm run dev
```
Open http://localhost:5173. (Backend URL is `http://localhost:8080/api`; change with `VITE_API_URL`.)

## 3. Demo accounts (created automatically, password `password`)
| Role | Email |
|---|---|
| Admin | admin@cleantrack.demo |
| Worker | worker@cleantrack.demo |
| Citizen | citizen@cleantrack.demo |

## 4. Demo script
1. Citizen: login → Report Garbage (photo + GPS) → My Reports shows **PENDING**
2. Admin: Manage Reports → assign the worker → **ASSIGNED** (Manage Workers can add more workers)
3. Worker: Start → **IN_PROGRESS** → upload proof → Mark resolved → **RESOLVED**
4. Citizen: My Reports shows RESOLVED + proof photo (pages refresh every 5 s)

## API summary
| Method | Endpoint | Role |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | public |
| GET | /api/auth/me | any |
| POST | /api/complaints · GET /api/complaints/my | citizen |
| GET | /api/complaints/{id} · /{id}/history | owner / assigned worker / admin |
| GET | /api/admin/dashboard · /api/admin/complaints?status= | admin |
| PUT | /api/admin/complaints/{id}/assign/{workerId} · /{id}/priority | admin |
| GET/POST | /api/admin/workers | admin |
| GET | /api/worker/tasks | worker |
| PUT | /api/worker/tasks/{id}/start · /{id}/complete | worker |
| POST | /api/worker/tasks/{id}/proof | worker |

Roles are enforced on the server with JWT, not only by React's ProtectedRoute.

## Notes
- Photos are stored in the database as base64 (the frontend already limits them to 2 MB). Cloudinary can replace this later.
- Change `app.jwt.secret` (or set `JWT_SECRET`) for anything beyond a demo.
