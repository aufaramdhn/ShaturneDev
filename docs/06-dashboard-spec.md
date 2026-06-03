# Dashboard Specification - ShaturneDev

## 1. Overview

Dashboard adalah area admin untuk mengelola konten website portfolio. Dashboard memiliki tema dark futuristic agar tetap selaras dengan identitas ShaturneDev.

## 2. Route Structure

```txt
/login
/dashboard
/dashboard/projects
/dashboard/skills
/dashboard/services
/dashboard/experiences
/dashboard/messages
/dashboard/settings
```

## 3. Dashboard Layout

### Sidebar
Menu:
- Overview
- Projects
- Skills
- Services
- Experiences
- Messages
- Settings
- Logout

### Topbar
Isi:
- Page title
- Admin profile
- Optional quick action

### Main Content
Berisi card, table, form, dan modal sesuai halaman.

## 4. Pages

### 4.1 Login Page

Field:
- Email
- Password

Action:
- Login
- Redirect ke dashboard jika berhasil

### 4.2 Overview Page

Menampilkan statistik:
- Total projects
- Total skills
- Total services
- Total messages
- Unread messages

Komponen:
- Stat cards
- Recent messages
- Featured projects

### 4.3 Projects Page

Fitur:
- List project
- Search project
- Filter category
- Create project
- Edit project
- Delete project
- Toggle featured
- Change status draft/published

Field form:
- Title
- Slug
- Description
- Content
- Image
- Demo URL
- Repo URL
- Category
- Tech Stack
- Featured
- Status

### 4.4 Skills Page

Fitur:
- List skill
- Create skill
- Edit skill
- Delete skill
- Reorder skill

Field form:
- Name
- Category
- Icon
- Level
- Order

### 4.5 Services Page

Fitur:
- List service
- Create service
- Edit service
- Delete service

Field form:
- Title
- Description
- Icon
- Order

### 4.6 Experiences Page

Fitur:
- List experience
- Create experience
- Edit experience
- Delete experience

Field form:
- Title
- Company
- Description
- Start date
- End date
- Is current

### 4.7 Messages Page

Fitur:
- List pesan
- Read detail
- Mark as read
- Delete message

Data yang tampil:
- Sender name
- Email
- Subject
- Message preview
- Status read/unread
- Created date

### 4.8 Settings Page

Untuk versi awal, settings bisa sederhana.

Isi:
- Profile name
- Profile photo
- Short bio
- Social links

## 5. UI Style

Dashboard tetap menggunakan dark futuristic.

Komponen style:
- Sidebar dark navy
- Border cyan tipis
- Card rounded
- Table clean
- Button glow
- Form input dark
- Modal confirmation

## 6. Access Control

Dashboard hanya dapat diakses admin.

Rules:
- Jika belum login, redirect ke `/login`
- Jika session invalid, logout otomatis
- API dashboard protected
- Tidak ada register publik

## 7. MVP Dashboard

Untuk MVP, cukup buat:
- Login
- Overview
- CRUD Projects
- CRUD Skills
- Messages

Services dan Experiences bisa masuk fase berikutnya jika waktu terbatas.
