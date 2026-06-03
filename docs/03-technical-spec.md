# Technical Specification - ShaturneDev

## 1. Architecture

ShaturneDev menggunakan arsitektur fullstack berbasis Next.js App Router.

Next.js digunakan untuk:
- Frontend rendering
- Server Components
- API routes / route handlers
- Authentication integration
- Dashboard pages
- Deployment ke Vercel

## 2. Main Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| UI | shadcn/ui |
| Animation | Framer Motion |
| 3D Rendering | Three.js, React Three Fiber, Drei |
| Backend | Next.js Route Handlers |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | Auth.js / NextAuth |
| Validation | Zod |
| Image Upload | Cloudinary atau UploadThing |
| Deployment | Vercel |

## 3. Rendering Strategy

### Public Pages
Gunakan kombinasi:
- Static rendering untuk halaman umum
- Server Components untuk data dari database
- Client Components hanya untuk interaksi dan 3D

### Dashboard
Dashboard menggunakan server-side protected route.

### 3D Hero
Komponen 3D dijalankan sebagai client component karena membutuhkan WebGL.

## 4. Folder Layering

Project menggunakan pendekatan hybrid:

- `app` untuk routing bawaan Next.js App Router
- `components` untuk komponen UI
- `modules` untuk logic per fitur
- `lib` untuk helper global
- `config` untuk konfigurasi website
- `prisma` untuk schema database
- `types` untuk type global

Struktur komponen tidak memakai istilah Atomic Design seperti `atoms`, `molecules`, dan `organisms`. Sebagai gantinya, komponen dibagi menjadi folder yang lebih natural:

- `ui`
- `shared`
- `layout`
- `sections`
- `dashboard`
- `three`

## 5. Authentication Flow

1. Admin membuka `/dashboard`
2. Jika belum login, redirect ke `/login`
3. Admin login menggunakan credentials atau provider
4. Session dicek di server
5. Jika valid, dashboard dapat diakses

## 6. Data Flow

### Public Project List
1. Visitor membuka homepage
2. Server mengambil data project dari database
3. Data ditampilkan pada section Orbit Projects

### Contact Message
1. Visitor mengisi form contact
2. Client melakukan submit
3. Server validasi input dengan Zod
4. Data disimpan ke database
5. Visitor menerima feedback sukses

### Dashboard CRUD
1. Admin login
2. Admin membuka halaman data
3. Admin membuat/mengubah/menghapus data
4. Server validasi request
5. Prisma menyimpan perubahan ke PostgreSQL

## 7. 3D Implementation Plan

Library:
- `three`
- `@react-three/fiber`
- `@react-three/drei`

Komponen:
- `SaturnScene`
- `SaturnPlanet`
- `OrbitParticles`
- `CameraRig`

Fitur:
- Planet rotate pelan
- Ring rotate pelan
- Mouse parallax
- Stars background
- Reduced motion support

## 8. Performance Strategy

- Lazy load 3D scene
- Gunakan dynamic import untuk komponen berat
- Optimasi texture 3D
- Gunakan fallback saat WebGL tidak tersedia
- Compress image
- Gunakan Next Image untuk asset gambar
- Hindari animasi berlebihan di mobile

## 9. Security Strategy

- Validasi input dengan Zod
- Protected dashboard route
- Jangan expose secret key ke client
- Gunakan middleware untuk auth
- Sanitasi input form
- Batasi akses API admin

## 10. Environment Variables

Contoh `.env`:

```env
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="..."
NEXTAUTH_URL="http://localhost:3000"

CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
```

## 11. Deployment Plan

Rekomendasi:
- Frontend dan backend: Vercel
- Database: Supabase atau Neon
- Image hosting: Cloudinary atau UploadThing

Alur deployment:
1. Push code ke GitHub
2. Connect repository ke Vercel
3. Set environment variables
4. Setup database production
5. Run Prisma migration
6. Deploy
