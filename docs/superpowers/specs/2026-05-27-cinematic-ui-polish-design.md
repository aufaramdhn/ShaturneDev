# Cinematic UI Polish Design

## Objective

Menaikkan kualitas visual landing page ShaturneDev dari draft HUD menjadi experience portfolio yang lebih hidup, cinematic, dan premium, dengan Saturnus sebagai fokus utama.

## Direction

Gunakan pendekatan **realistic cinematic planet with neon HUD accents**. Saturnus menampilkan surface bands bertekstur, sisi gelap yang kaya warna, atmosphere rim cyan, dan ring yang lebih tipis serta berlapis. Cyan dan violet tetap menjadi aksen identitas, tetapi tidak menutup material planet.

## Hero Composition

- Hero tetap berupa full viewport HUD frame dengan navbar minimal.
- Saturnus berada sebagai focal object bercahaya di belakang copy, dengan jarak visual yang tidak mengganggu keterbacaan headline dan CTA.
- Tambahkan glow horizon, orbit trail, stars, dan scan ambience yang lembut.
- Hero copy dan CTA tidak dimasukkan ke card; objek 3D tetap menjadi sinyal visual pertama.

## Motion And Interaction

- Planet surface dan ring bergerak pelan; pointer memberi parallax halus.
- Mode reduced motion tetap memberi ambient rotation sangat pelan agar scene tidak mati, tanpa gerakan besar.
- Navbar, CTA, link, cards, service panels, timeline items, serta inputs memiliki hover, focus-visible, dan active feedback yang konsisten.
- Section publik muncul lembut ketika memasuki viewport menggunakan CSS view-timeline progressive enhancement; tanpa dukungan browser, konten tetap terlihat normal.
- Menu navigation menjadi kontrol yang benar-benar membuka panel link, bukan button dekoratif.

## Layered Luminous Refinement

- Signal wave menggunakan tiga tingkat intensitas: `ambient` untuk latar section, `feature` untuk preview project dan receiver contact, serta `hero` untuk focal stage.
- Hero memiliki horizon arcs ganda di atas dan bawah area Saturnus, dengan bright core line dan diffuse bloom agar terasa seperti atmospheric light, bukan outline tipis.
- Orbit guide hero diperkuat dengan inner glow lembut, sementara service, journey, contact, dan footer hanya mendapatkan peningkatan kontras terukur agar hierarki visual tetap elegan.
- Treatment baru tidak menambah konten atau mengubah layout; fokusnya pada ketebalan, glow, motion halus, dan keterbacaan.

## Scope

Included:
- Hero visual layers dan Three.js Saturn.
- Shared interactive primitives dan public landing sections.
- Mobile/desktop menu interaction.
- Browser visual verification dan motion/reduced-motion check.

Excluded:
- Redesign dashboard.
- Image upload dan project content final.
- Database online dan deployment.

## Acceptance Criteria

- Saturnus tidak lagi terlihat seperti sphere cyan polos atau ring disk datar.
- Hero tetap terbaca pada desktop dan mobile, tanpa overlap incoherent.
- Wave dan horizon arc terlihat luminous pada hero/project tanpa membuat section pendukung bersaing dengan headline.
- Hover/focus/active states terlihat pada elemen publik yang dapat dioperasikan.
- Menu dapat dibuka/ditutup dan navigasi dapat dipilih.
- Reduced motion aman, tanpa membuat Saturn berhenti total.
- `npm test`, `npm run lint`, dan `npm run build` berhasil.
