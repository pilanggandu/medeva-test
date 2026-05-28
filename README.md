# Room Category

Aplikasi manajemen kategori ruangan rawat inap berbasis **ReactJS** (frontend) dan **Express + MongoDB** (backend).

---

## Requiremnet

- **Node.js** v18+
- **MongoDB** (lokal atau cloud)
- **npm**

---

## Backend

### 1. Installation

```bash
cd backend
npm install
```

### 2. Configure Environment

Buat file `.env` di folder `backend/`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/nama_db
JWT_SECRET=secret_key
```

| Variable    | Keterangan                          |
|-------------|-------------------------------------|
| `PORT`      | Port server (default: `5000`)       |
| `MONGO_URI` | Connection string MongoDB           |
| `JWT_SECRET`| Secret key untuk JWT token          |

### 3. Seed Data

Untuk mengisi data awal (klinik, user, kategori, kelas ruangan):

```bash
npm run seed
```

### 4. Run Server

```bash
# Development (dengan auto-reload)
npm run dev

# Production
npm start
```

Server berjalan di `http://localhost:5000`

---

## Frontend

### 1. Installation

```bash
cd frontend
npm install
```

### 2. Configure Proxy

Proxy ke backend default `http://localhost:5000` Jika backend menggunakan port berbeda, ubah di `frontend/vite.config.js`:

```js
proxy: {
  '/api': {
    target: 'http://localhost:PORT',
    changeOrigin: true,
  }
}
```

### 3. Run App

```bash
# Development
npm run dev
```

Aplikasi berjalan di `http://localhost:5173`

```bash
# Build production
npm run build

# Preview hasil build
npm run preview
```

---

## Run Both

Buka dua terminal terpisah:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

---

## API Endpoints

| Method | Endpoint                    | Keterangan                  | Auth |
|--------|-----------------------------|-----------------------------|------|
| POST   | `/api/auth/login`           | Login user                  | ✗    |
| GET    | `/api/auth/me`              | Info user saat ini          | ✓    |
| GET    | `/api/kategori-ruangan`     | List kategori ruangan       | ✓    |
| POST   | `/api/kategori-ruangan`     | Tambah kategori ruangan     | ✓    |
| PUT    | `/api/kategori-ruangan/:id` | Update kategori ruangan     | ✓    |
