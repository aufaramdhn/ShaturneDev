# Elegant 3D Hero Refinement Design

## Objective

Membuat hero dan landing page terasa lebih hidup, modern, dan premium tanpa ramai oleh overlay garis 2D.

## Direction

Hero menjadi scene 3D utama: Saturnus tetap fokus, orbit guide mengikuti tilt Three.js, dan dua planet kecil ditempatkan di kanan atas serta kanan bawah sebagai depth cue. CSS wave/horizon yang menutupi copy dikurangi agar visual terasa elegan.

## Scope

- Kurangi clutter hero foreground.
- Tambahkan companion planets kecil di scene Three.js.
- Perbaiki orbit guide agar selaras dengan ring Saturnus.
- Tingkatkan animasi bintang dengan drift/twinkle yang lebih natural.
- Tambahkan navbar active state untuk section publik.
- Ganti loading state menjadi skeleton yang selaras dengan landing page.
- Perhalus hover, delay, duration, dan transition untuk panel/kontrol.

## Acceptance Criteria

- Hero tidak lagi terasa penuh garis besar yang menabrak copy.
- Orbit visual yang bergerak tidak terlihat melenceng dari ring Saturnus.
- Ada dua planet kecil 3D di area kanan hero.
- Bintang terasa lebih hidup tetapi tetap subtle.
- Navbar menunjukkan active section.
- Loading route punya skeleton, bukan hanya status card.
- `npm test`, `npm run lint`, dan `npm run build` berhasil.
