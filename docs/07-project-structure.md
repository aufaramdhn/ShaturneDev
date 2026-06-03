# Project Structure - ShaturneDev

## 1. Overview

Struktur folder ShaturneDev menggunakan pendekatan hybrid:

```txt
Next.js App Router
+ Module Based Architecture
+ Clean Layering
+ Natural Component Grouping
```

Project ini tidak memakai istilah Atomic Design seperti:

```txt
atoms
molecules
organisms
templates
```

Sebagai gantinya, komponen dibagi menggunakan nama folder yang lebih mudah dipahami:

```txt
ui
shared
layout
sections
dashboard
three
```

Tujuannya agar struktur tetap rapi, tetapi tidak terasa terlalu teoritis atau membingungkan.

## 2. Recommended Structure

```txt
shaturnedev/
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   └── projects/
│   │   │       └── page.tsx
│   │   ├── (auth)/
│   │   │   └── login/
│   │   │       └── page.tsx
│   │   ├── dashboard/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── projects/
│   │   │   │   └── page.tsx
│   │   │   ├── skills/
│   │   │   │   └── page.tsx
│   │   │   ├── services/
│   │   │   │   └── page.tsx
│   │   │   ├── experiences/
│   │   │   │   └── page.tsx
│   │   │   └── messages/
│   │   │       └── page.tsx
│   │   ├── api/
│   │   │   ├── contact/
│   │   │   │   └── route.ts
│   │   │   └── admin/
│   │   │       ├── projects/
│   │   │       │   └── route.ts
│   │   │       ├── skills/
│   │   │       │   └── route.ts
│   │   │       ├── services/
│   │   │       │   └── route.ts
│   │   │       ├── experiences/
│   │   │       │   └── route.ts
│   │   │       └── messages/
│   │   │           └── route.ts
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── textarea.tsx
│   │   │
│   │   ├── shared/
│   │   │   ├── SectionHeader.tsx
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── SkillBadge.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   └── LoadingState.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── PublicShell.tsx
│   │   │   └── DashboardShell.tsx
│   │   │
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── MissionSection.tsx
│   │   │   ├── SkillsSection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── ServicesSection.tsx
│   │   │   ├── JourneySection.tsx
│   │   │   └── ContactSection.tsx
│   │   │
│   │   ├── dashboard/
│   │   │   ├── DashboardSidebar.tsx
│   │   │   ├── DashboardTopbar.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── ProjectsTable.tsx
│   │   │   ├── ProjectForm.tsx
│   │   │   ├── SkillsTable.tsx
│   │   │   └── SkillForm.tsx
│   │   │
│   │   └── three/
│   │       ├── SaturnScene.tsx
│   │       ├── SaturnPlanet.tsx
│   │       ├── SaturnRing.tsx
│   │       ├── StarsBackground.tsx
│   │       └── CameraRig.tsx
│   │
│   ├── modules/
│   │   ├── projects/
│   │   │   ├── repositories/
│   │   │   │   └── project.repository.ts
│   │   │   ├── services/
│   │   │   │   └── project.service.ts
│   │   │   ├── schemas/
│   │   │   │   └── project.schema.ts
│   │   │   ├── types/
│   │   │   │   └── project.type.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── skills/
│   │   │   ├── repositories/
│   │   │   ├── services/
│   │   │   ├── schemas/
│   │   │   ├── types/
│   │   │   └── index.ts
│   │   │
│   │   ├── services/
│   │   │   ├── repositories/
│   │   │   ├── services/
│   │   │   ├── schemas/
│   │   │   ├── types/
│   │   │   └── index.ts
│   │   │
│   │   ├── experiences/
│   │   │   ├── repositories/
│   │   │   ├── services/
│   │   │   ├── schemas/
│   │   │   ├── types/
│   │   │   └── index.ts
│   │   │
│   │   ├── contact/
│   │   │   ├── repositories/
│   │   │   ├── services/
│   │   │   ├── schemas/
│   │   │   ├── types/
│   │   │   └── index.ts
│   │   │
│   │   └── auth/
│   │       ├── services/
│   │       ├── schemas/
│   │       ├── types/
│   │       └── index.ts
│   │
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── auth.ts
│   │   ├── env.ts
│   │   ├── utils.ts
│   │   └── response.ts
│   │
│   ├── config/
│   │   ├── site.config.ts
│   │   └── navigation.config.ts
│   │
│   └── types/
│       └── global.ts
│
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── public/
│   ├── images/
│   ├── models/
│   └── textures/
│
├── docs/
├── .env.example
├── package.json
├── tailwind.config.ts
└── README.md
```

## 3. Folder Explanation

### `src/app`

Folder ini mengikuti aturan bawaan Next.js App Router.

Contoh:
```txt
src/app/dashboard/projects/page.tsx
```

akan menjadi route:

```txt
/dashboard/projects
```

File khusus Next.js:
- `page.tsx` untuk halaman
- `layout.tsx` untuk layout
- `route.ts` untuk API route
- `loading.tsx` untuk loading UI
- `error.tsx` untuk error UI
- `not-found.tsx` untuk halaman not found

### `src/components`

Folder ini berisi semua komponen tampilan.

Pembagian folder:

| Folder | Fungsi |
|---|---|
| `ui` | Komponen kecil dan generic |
| `shared` | Komponen reusable lintas halaman |
| `layout` | Komponen kerangka layout |
| `sections` | Section landing page |
| `dashboard` | Komponen khusus dashboard |
| `three` | Komponen 3D |

### `src/modules`

Folder ini berisi logic utama per fitur.

Setiap module dapat memiliki:

| Folder | Fungsi |
|---|---|
| `repositories` | Query database |
| `services` | Business logic |
| `schemas` | Validasi Zod |
| `types` | TypeScript type/interface |
| `index.ts` | Export utama module |

### `src/lib`

Berisi helper global.

Contoh:
- Prisma client
- Auth config
- Env validation
- Utility function
- Response helper

### `src/config`

Berisi konfigurasi website.

Contoh:
- Nama website
- Metadata SEO
- Link social media
- Navigation items

### `prisma`

Berisi schema dan seed database.

### `public`

Berisi asset statis seperti gambar, model 3D, dan texture.

## 4. Component Grouping Detail

### `components/ui`

Untuk komponen kecil dan umum.

Contoh:
```txt
button.tsx
input.tsx
card.tsx
badge.tsx
dialog.tsx
textarea.tsx
```

Biasanya komponen dari shadcn/ui masuk ke sini.

### `components/shared`

Untuk komponen yang bisa dipakai di banyak halaman.

Contoh:
```txt
SectionHeader.tsx
ProjectCard.tsx
SkillBadge.tsx
EmptyState.tsx
LoadingState.tsx
```

### `components/layout`

Untuk kerangka layout.

Contoh:
```txt
Navbar.tsx
Footer.tsx
PublicShell.tsx
DashboardShell.tsx
```

### `components/sections`

Untuk bagian besar landing page.

Contoh:
```txt
HeroSection.tsx
MissionSection.tsx
ProjectsSection.tsx
ContactSection.tsx
```

### `components/dashboard`

Untuk komponen yang hanya dipakai di dashboard.

Contoh:
```txt
DashboardSidebar.tsx
DashboardTopbar.tsx
ProjectsTable.tsx
ProjectForm.tsx
```

### `components/three`

Untuk komponen 3D.

Contoh:
```txt
SaturnScene.tsx
SaturnPlanet.tsx
SaturnRing.tsx
StarsBackground.tsx
```

## 5. Data Flow

Alur data yang direkomendasikan:

```txt
Page / Route Handler
↓
Service
↓
Repository
↓
Prisma
↓
Database
```

Contoh:

```txt
src/app/dashboard/projects/page.tsx
↓
src/modules/projects/services/project.service.ts
↓
src/modules/projects/repositories/project.repository.ts
↓
src/lib/prisma.ts
```

## 6. Example Implementation

### Page

```tsx
import { getProjects } from "@/modules/projects";

export default async function ProjectsDashboardPage() {
  const projects = await getProjects();

  return (
    <main>
      <h1>Projects</h1>
      {/* render table here */}
    </main>
  );
}
```

### Service

```ts
import { projectRepository } from "../repositories/project.repository";

export async function getProjects() {
  return projectRepository.findMany();
}
```

### Repository

```ts
import { prisma } from "@/lib/prisma";

export const projectRepository = {
  findMany() {
    return prisma.project.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  },
};
```

### Module Export

```ts
export * from "./services/project.service";
export * from "./types/project.type";
```

## 7. Naming Convention

### Component
Gunakan PascalCase.

```txt
HeroSection.tsx
ProjectCard.tsx
DashboardSidebar.tsx
```

### UI Component dari shadcn/ui
Boleh menggunakan lowercase sesuai style shadcn.

```txt
button.tsx
input.tsx
card.tsx
dialog.tsx
```

### Function
Gunakan camelCase.

```txt
getProjects()
createProject()
deleteProject()
```

### Route
Gunakan lowercase.

```txt
/dashboard/projects
/api/admin/projects
```

### Module File
Gunakan format feature dan layer.

```txt
project.service.ts
project.repository.ts
project.schema.ts
project.type.ts
```

## 8. Why This Structure

Struktur ini dipilih karena:

- Mengikuti routing bawaan Next.js
- Tetap rapi untuk fullstack project
- Mudah dipahami tanpa istilah Atomic Design
- Cocok untuk portfolio dengan dashboard
- Logic fitur tidak tercampur langsung ke page
- Query database terpusat di repository
- Validasi input terpusat di schema
- Komponen 3D dipisah agar tidak mengganggu UI biasa

## 9. Clean Code Rules

- Jangan langsung query Prisma dari page jika logic mulai kompleks
- Gunakan service untuk business logic
- Gunakan repository untuk database query
- Gunakan schema Zod untuk validasi input
- Komponen landing page simpan di `components/sections`
- Komponen dashboard simpan di `components/dashboard`
- Komponen 3D simpan di `components/three`
- Komponen reusable simpan di `components/shared`
- Komponen kecil generic simpan di `components/ui`
