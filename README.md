# ShaturneDev

**ShaturneDev** adalah website portfolio pribadi bertema modern futuristic dengan unsur 3D planet Saturnus. Website ini dibuat sebagai fullstack portfolio menggunakan Next.js, memiliki landing page interaktif, halaman project, contact, serta dashboard admin untuk mengelola konten portfolio.

## Tujuan Project

Membangun website portfolio yang bukan hanya menampilkan profil dan project, tetapi juga memiliki fitur dashboard seperti CMS sederhana agar data portfolio dapat dikelola secara dinamis.

## Konsep Utama

Tema visual website mengambil inspirasi dari nuansa cinematic, dark futuristic, dan space environment. Hero section menampilkan planet Saturnus 3D sebagai identitas utama brand ShaturneDev.

## Fitur Utama

- Landing page modern
- Hero section dengan 3D Saturnus
- About / Mission Profile
- Skills / Tech Arsenal
- Projects / Orbit Projects
- Services
- Contact form
- Dashboard admin
- CRUD projects
- CRUD skills
- CRUD services
- CRUD experience
- Inbox pesan dari contact form
- Authentication untuk admin

## Tech Stack

| Kebutuhan | Stack |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Animation | Framer Motion |
| 3D | Three.js, React Three Fiber, Drei |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | Auth.js / NextAuth |
| Validation | Zod |
| Upload Image | Cloudinary / UploadThing |
| Deployment | Vercel |
| Database Hosting | Supabase / Neon |

## Dokumen Project

Dokumen pendukung project berada di folder `docs`.

- `01-design.md`
- `02-requirements.md`
- `03-technical-spec.md`
- `04-database-schema.md`
- `05-api-spec.md`
- `06-dashboard-spec.md`
- `07-project-structure.md`
- `08-roadmap.md`
- `09-content-copywriting.md`

## Scope MVP

MVP difokuskan pada fitur inti:

1. Landing page portfolio
2. Hero 3D Saturnus
3. Section About, Skills, Projects, Services, Contact
4. Login dashboard
5. CRUD Projects
6. CRUD Skills
7. Contact form masuk ke dashboard

## Catatan Struktur

Project ini menggunakan struktur hybrid:

- Next.js App Router untuk routing
- Module based architecture untuk logic fitur
- Natural component grouping untuk UI

Komponen tidak memakai istilah `atoms`, `molecules`, atau `organisms`. Sebagai gantinya digunakan folder:

- `ui`
- `shared`
- `layout`
- `sections`
- `dashboard`
- `three`

## Catatan

Project ini bisa dikembangkan bertahap. Versi awal tidak harus terlalu kompleks. Fokus utama adalah tampilan hero yang kuat, struktur code yang rapi, dan dashboard sederhana yang benar-benar berfungsi.
