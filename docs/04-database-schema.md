# Database Schema - ShaturneDev

## 1. Overview

Database digunakan untuk menyimpan data portfolio, dashboard, dan pesan dari contact form.

Database yang direkomendasikan:
- PostgreSQL

ORM:
- Prisma

## 2. Main Entities

### User
Untuk akun admin dashboard.

### Project
Untuk data project portfolio.

### Skill
Untuk data skill / tech stack.

### Service
Untuk layanan yang ditawarkan.

### Experience
Untuk journey / pengalaman.

### ContactMessage
Untuk pesan yang dikirim pengunjung.

## 3. Prisma Schema Draft

```prisma
model User {
  id        String   @id @default(cuid())
  name      String?
  email     String   @unique
  password  String?
  image     String?
  role      Role     @default(ADMIN)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum Role {
  ADMIN
}

model Project {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique
  description String
  content     String?
  imageUrl    String?
  demoUrl     String?
  repoUrl     String?
  category    String?
  techStack   String[]
  isFeatured  Boolean  @default(false)
  status      ProjectStatus @default(PUBLISHED)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

enum ProjectStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

model Skill {
  id        String   @id @default(cuid())
  name      String
  category  String
  icon      String?
  level     Int?
  order     Int      @default(0)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Service {
  id          String   @id @default(cuid())
  title       String
  description String
  icon        String?
  order       Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Experience {
  id          String   @id @default(cuid())
  title       String
  company     String?
  description String
  startDate   DateTime?
  endDate     DateTime?
  isCurrent   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model ContactMessage {
  id        String   @id @default(cuid())
  name      String
  email     String
  subject   String
  message   String
  ipAddress String?
  userAgent String?
  isRead    Boolean  @default(false)
  createdAt DateTime @default(now())

  @@index([email, createdAt])
  @@index([ipAddress, createdAt])
}
```

## 4. Notes

### Project `techStack`
Field `techStack` menggunakan array string agar mudah menyimpan banyak teknologi.

Contoh:
```json
["Next.js", "TypeScript", "Prisma", "PostgreSQL"]
```

### ContactMessage `isRead`
Digunakan untuk menandai pesan yang sudah dibaca di dashboard.

### ContactMessage `ipAddress` dan `userAgent`
Opsional. Digunakan untuk membatasi pengiriman contact form per IP/email agar tidak mudah spam.

### Skill `level`
Opsional. Bisa digunakan untuk menampilkan tingkat penguasaan, misalnya 1 sampai 100.

## 5. Initial Seed Data

Contoh data awal:

### Skills
- HTML
- CSS
- JavaScript
- TypeScript
- React
- Next.js
- Node.js
- PostgreSQL
- Prisma
- Tailwind CSS

### Services
- Frontend Development
- Backend API Development
- Dashboard/Admin Panel
- Database Design
- Website Deployment

### Projects
- Portfolio Website
- Fullstack Dashboard
- Game Project
- Machine Learning Project
