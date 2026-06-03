# API Specification - ShaturneDev

## 1. Overview

API digunakan untuk menghubungkan frontend, database, contact form, dan dashboard admin.

API dibuat menggunakan Next.js Route Handlers.

## 2. Public API

### 2.1 Submit Contact Message

**Endpoint**
```txt
POST /api/contact
```

**Body**
```json
{
  "name": "Aufa",
  "email": "aufa@example.com",
  "subject": "Project Inquiry",
  "message": "Halo, saya ingin diskusi project."
}
```

**Success Response**
```json
{
  "success": true,
  "message": "Message sent successfully."
}
```

**Rate Limit Response**
```json
{
  "success": false,
  "message": "Transmission limit reached. Please wait before sending another message."
}
```

Response status: `429 Too Many Requests`

Header:
```txt
Retry-After: 900
```

**Validation**
- name required
- email required dan harus valid
- subject required
- message required

**Anti-Spam Limit**
- Maksimal 3 pesan per 15 menit per email atau IP.
- Maksimal 10 pesan per 24 jam per email atau IP.

**Email Delivery**
- Jika `RESEND_API_KEY`, `EMAIL_FROM`, dan `CONTACT_TO_EMAIL` tersedia, endpoint mengirim custom HTML email ke admin.
- Email admin memakai `reply_to` dari email pengunjung agar admin bisa membalas langsung dari inbox.
- Pengunjung mendapat auto-reply custom HTML sebagai konfirmasi.
- Jika env email belum tersedia, pesan tetap tersimpan ke database dan delivery email dilewati.

## 3. Admin API

Semua endpoint admin harus protected.

### 3.1 Projects

#### Get Projects
```txt
GET /api/admin/projects
```

#### Create Project
```txt
POST /api/admin/projects
```

Body:
```json
{
  "title": "Portfolio Website",
  "slug": "portfolio-website",
  "description": "Modern portfolio website.",
  "imageUrl": "https://example.com/image.png",
  "demoUrl": "https://example.com",
  "repoUrl": "https://github.com/example/repo",
  "category": "Fullstack",
  "techStack": ["Next.js", "TypeScript"],
  "isFeatured": true,
  "status": "PUBLISHED"
}
```

#### Update Project
```txt
PATCH /api/admin/projects/:id
```

#### Delete Project
```txt
DELETE /api/admin/projects/:id
```

### 3.2 Skills

#### Get Skills
```txt
GET /api/admin/skills
```

#### Create Skill
```txt
POST /api/admin/skills
```

Body:
```json
{
  "name": "Next.js",
  "category": "Frontend",
  "icon": "nextjs",
  "level": 85,
  "order": 1
}
```

#### Update Skill
```txt
PATCH /api/admin/skills/:id
```

#### Delete Skill
```txt
DELETE /api/admin/skills/:id
```

### 3.3 Services

#### Get Services
```txt
GET /api/admin/services
```

#### Create Service
```txt
POST /api/admin/services
```

Body:
```json
{
  "title": "Frontend Development",
  "description": "Building responsive and modern user interfaces.",
  "icon": "monitor",
  "order": 1
}
```

#### Update Service
```txt
PATCH /api/admin/services/:id
```

#### Delete Service
```txt
DELETE /api/admin/services/:id
```

### 3.4 Experiences

#### Get Experiences
```txt
GET /api/admin/experiences
```

#### Create Experience
```txt
POST /api/admin/experiences
```

Body:
```json
{
  "title": "Frontend Developer",
  "company": "Personal Project",
  "description": "Building modern web applications.",
  "startDate": "2025-01-01",
  "endDate": null,
  "isCurrent": true
}
```

#### Update Experience
```txt
PATCH /api/admin/experiences/:id
```

#### Delete Experience
```txt
DELETE /api/admin/experiences/:id
```

### 3.5 Contact Messages

#### Get Messages
```txt
GET /api/admin/messages
```

#### Mark as Read
```txt
PATCH /api/admin/messages/:id/read
```

#### Delete Message
```txt
DELETE /api/admin/messages/:id
```

## 4. Error Response Format

```json
{
  "success": false,
  "message": "Validation error.",
  "errors": {
    "email": "Invalid email address."
  }
}
```

## 5. Validation Strategy

Gunakan Zod untuk validasi request body.

Contoh:
```ts
const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10),
});
```

## 6. Auth Strategy

Endpoint `/api/admin/*` hanya bisa diakses oleh admin yang memiliki session valid.
