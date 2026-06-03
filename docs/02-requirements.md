# Requirements Document - ShaturneDev

## 1. Overview

ShaturneDev adalah website portfolio pribadi berbasis fullstack yang menampilkan profil developer, project, skill, service, dan menyediakan dashboard admin untuk mengelola konten secara dinamis.

## 2. User Role

### Public Visitor
Pengunjung umum yang dapat melihat isi portfolio.

### Admin
Pemilik website yang dapat login ke dashboard untuk mengelola konten.

## 3. Functional Requirements

### 3.1 Landing Page

Website harus memiliki landing page dengan section berikut:

- Hero
- Mission Profile
- Tech Arsenal
- Orbit Projects
- Development Services
- Journey Log
- Transmission / Contact

### 3.2 Hero Section

Hero section harus memiliki:

- Logo ShaturneDev
- Navbar
- Headline
- Deskripsi singkat
- CTA ke project
- CTA ke dashboard
- Objek 3D planet Saturnus
- Background space futuristic

### 3.3 Projects

Website harus dapat menampilkan daftar project.

Data project minimal:
- Title
- Slug
- Description
- Tech stack
- Image
- Live demo URL
- Repository URL
- Category
- Featured status

### 3.4 Skills

Website harus dapat menampilkan daftar skill.

Data skill minimal:
- Name
- Category
- Icon
- Level opsional

### 3.5 Services

Website harus dapat menampilkan service yang ditawarkan.

Data service minimal:
- Title
- Description
- Icon

### 3.6 Contact Form

Pengunjung dapat mengirim pesan melalui contact form.

Field:
- Name
- Email
- Subject
- Message

Pesan masuk harus tersimpan dan dapat dibaca di dashboard.

### 3.7 Authentication

Dashboard hanya dapat diakses oleh admin yang sudah login.

### 3.8 Dashboard

Dashboard harus memiliki fitur:

- Login admin
- Overview statistik
- CRUD projects
- CRUD skills
- CRUD services
- CRUD experiences
- Melihat pesan contact
- Logout

## 4. Non-Functional Requirements

### 4.1 Performance
- Website harus cepat diakses.
- Asset 3D harus dioptimasi.
- Lazy loading untuk komponen berat.
- Image menggunakan optimasi bawaan Next.js.

### 4.2 Security
- Dashboard dilindungi authentication.
- Validasi input menggunakan Zod.
- API admin hanya dapat diakses user yang login.
- Environment variable tidak boleh diekspos ke client.

### 4.3 Accessibility
- Teks memiliki kontras yang cukup.
- Button dapat diakses keyboard.
- Image memiliki alt text.
- Struktur heading rapi.

### 4.4 Responsiveness
Website harus mendukung:
- Desktop
- Tablet
- Mobile

### 4.5 Maintainability
- Struktur folder rapi.
- Component reusable.
- TypeScript digunakan untuk mengurangi error.
- Database schema terdokumentasi.

## 5. MVP Requirements

Untuk versi MVP, fitur yang wajib ada:

- Landing page
- Hero 3D Saturnus
- About
- Skills
- Projects
- Services
- Contact form
- Login dashboard
- CRUD projects
- CRUD skills

## 6. Future Improvements

Fitur tambahan setelah MVP:

- Blog
- Analytics pengunjung
- Dark/light mode toggle
- Custom theme setting
- Project detail page
- Email notification saat ada pesan baru
- Export data dashboard
