## Products Store (React + Express + SQLite)

### Prerequisites
- Node.js 18+

### Quick start
```bash
# Terminal 1 - start backend
cd server
npm install
npm run dev

# Terminal 2 - start frontend
cd client
npm install
npm run dev
```
Frontend: http://localhost:5173 → proxies API calls to http://localhost:4000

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

#### API overview
- Auth
  - POST `/api/auth/register` { email, password, name }
  - POST `/api/auth/login` { email, password }
- Products
  - GET `/api/products`
  - GET `/api/products/:id`
  - POST `/api/products` (Bearer token) { name, price, description?, image_url? }
  - PUT `/api/products/:id` (Bearer token)
  - DELETE `/api/products/:id` (Bearer token)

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

#### Pages
- Landing page with hero + featured products
- Login page (uses default admin by seed)
- Dashboard (CRUD with auth)

### Features
- Landing page with hero, featured products and footer.
- Authentication (email/password). Default admin is from `.env`.
- Dashboard with CRUD for products (name, price, description, image).

### Notes
- Database file `data.sqlite` is auto-created on first run with seed data.

### Troubleshooting
- Images not loading: we seed and backfill using Picsum URLs and provide a local fallback image.
  - Restart backend to run backfill: `cd server && npm run dev`
  - You can also reset DB: `rm server/data.sqlite` then restart backend.
- 401 on product create/update/delete: ensure you’re logged in; requests require `Authorization: Bearer <token>`.
- Port in use: change `PORT` in `server/.env`, and update proxy target in `client/vite.config.js` if needed.

### Production build (optional)
```bash
# Build client
cd client
npm run build

# (Optionally) serve client build with any static server (e.g., `npx serve dist`)
```


