# Design Document - ShaturneDev

## 1. Brand Identity

### Nama
**ShaturneDev**

### Makna
ShaturneDev menggabungkan nuansa Saturnus dan developer. Saturnus digunakan sebagai simbol orbit, eksplorasi, teknologi, dan dunia digital yang luas.

### Personality
- Futuristic
- Modern
- Clean
- Cinematic
- Tech-oriented
- Slightly mysterious
- Premium

## 2. Visual Direction

Website menggunakan tema dark futuristic dengan objek 3D planet Saturnus sebagai elemen visual utama.

### Referensi Vibe
- Dark cinematic website
- Space environment
- 3D object centerpiece
- Minimal navigation
- Bold typography
- Smooth animation
- HUD / sci-fi panel

## 3. Color Palette

| Nama | Warna | Penggunaan |
|---|---|---|
| Space Black | `#020617` | Background utama |
| Deep Navy | `#0F172A` | Section background |
| Saturn Cyan | `#22D3EE` | Accent glow |
| Orbit Purple | `#8B5CF6` | Secondary accent |
| Star White | `#E5E7EB` | Teks utama |
| Muted Gray | `#94A3B8` | Teks deskripsi |
| Border Glow | `rgba(34, 211, 238, 0.25)` | Border futuristik |

## 4. Typography

### Heading
Gunakan font modern geometric atau sans-serif yang tegas.

Rekomendasi:
- Space Grotesk
- Sora
- Orbitron untuk aksen tertentu
- Inter untuk body text

### Style
Heading utama menggunakan uppercase, letter spacing, dan ukuran besar.

Contoh:
```txt
BUILDING DIGITAL EXPERIENCES
BEYOND THE ORBIT
```

## 5. Hero Section

### Tujuan
Hero section menjadi bagian paling kuat dari website. Pengunjung langsung menangkap identitas ShaturneDev sebagai portfolio developer modern dengan unsur 3D.

### Layout
- Background dark space
- Saturnus 3D di tengah atau kanan
- Text utama di kiri/tengah
- Navbar minimal di atas
- CTA button di bawah headline
- Floating particles / stars
- Optional HUD border di pinggir layar

### Elemen Hero
- Logo: `SHATURNEDEV`
- Navigation:
  - Home
  - Mission
  - Projects
  - Services
  - Contact
  - Dashboard
- Main headline:
  - `BUILDING DIGITAL EXPERIENCES`
  - `BEYOND THE ORBIT`
- Description:
  - `Fullstack developer focused on building modern, scalable, and visually engaging web applications.`
- CTA:
  - `Explore Projects`
  - `Open Dashboard`

## 6. Section Naming

| Section Umum | Nama Bertema |
|---|---|
| About | Mission Profile |
| Skills | Tech Arsenal |
| Projects | Orbit Projects |
| Services | Development Services |
| Experience | Journey Log |
| Contact | Transmission |
| Dashboard | Control Center |

## 7. Animation Direction

Animasi tidak boleh berlebihan. Fokus ke smooth dan premium.

### Animasi yang digunakan
- Saturnus rotate pelan
- Ring Saturnus bergerak ringan
- Particle stars bergerak lambat
- Section fade in saat scroll
- Button hover glow
- Card hover slight lift
- Navbar blur saat scroll

## 8. Responsive Design

### Desktop
- 3D Saturnus besar
- Hero full screen
- Layout grid dua kolom

### Tablet
- Saturnus tetap tampil, ukuran dikurangi
- Text center

### Mobile
- 3D Saturnus lebih kecil
- Layout satu kolom
- Navbar menjadi menu
- Animasi dikurangi agar performa aman

## 9. UI Component Style

Komponen UI tidak menggunakan penamaan Atomic Design seperti `atoms`, `molecules`, atau `organisms`. Struktur komponen dibuat lebih natural agar mudah dipahami dan tetap rapi.

### Pembagian Component

| Folder | Fungsi |
|---|---|
| `ui` | Komponen kecil dan generic seperti button, input, card, dialog |
| `shared` | Komponen reusable yang dipakai di beberapa tempat |
| `layout` | Komponen kerangka halaman seperti navbar, footer, shell |
| `sections` | Section landing page seperti hero, projects, contact |
| `dashboard` | Komponen khusus dashboard |
| `three` | Komponen khusus 3D Saturnus dan scene luar angkasa |

### Card
- Dark background
- Border tipis glow
- Rounded corner
- Soft shadow
- Hover animation

### Button
- Primary: cyan glow
- Secondary: transparent border
- Hover: glow + slight scale

### Dashboard
Dashboard menggunakan style yang tetap selaras dengan tema:
- Dark mode
- Sidebar
- Cards statistik
- Table data
- Form modern
- Modal confirmation
