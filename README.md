## Products Store (React + Express + SQLite)

### Prerequisites
- Node.js 18+

### Backend (server)
1. Install deps
```bash
cd server
npm install
```
2. Configure environment
Create `.env` in `server/` (optional; defaults work):
```
PORT=4000
JWT_SECRET=change-me
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
SQLITE_PATH=./data.sqlite
```
3. Run dev server
```bash
npm run dev
```
API will run on http://localhost:4000

### Frontend (client)
1. Install deps
```bash
cd client
npm install
```
2. Start dev server
```bash
npm run dev
```
App will run on http://localhost:5173 and proxy `/api` to backend.

### Features
- Landing page with hero, featured products and footer.
- Authentication (email/password). Default admin is from `.env`.
- Dashboard with CRUD for products (name, price, description, image).

### Notes
- Database file `data.sqlite` is auto-created on first run with seed data.


