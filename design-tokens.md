# Design Tokens: Luxury Editorial Portfolio

Referensi riset situs portfolio editorial luxury (arsitektural, fotografi high-end, brand mewah) dengan estetika dark, calm, dan unhurried. Hindari estetika SaaS/startup generik.

## Referensi

| Situs | Kategori | Alasan Dipilih |
|-------|----------|----------------|
| [Lämmli Architektur](https://saxermanuel.ch/lammli-architektur-ag) | Arsitektur | Monochrome, grid halus di background, dark/light mode tergantung waktu, tipografi sebagai media utama |
| [Evida Studio — AXIS Atelier case study](https://evidastudio.com/case-study-architect.html) | Arsitektur | Near-black background, CSS dot-grid texture, glass panels, serif display + mono untuk data |
| [Betterside — Arch Studio case study](https://www.betterside.dev/case-study/arch-studio) | Arsitektur | Palette monokrom strict (#0B0A00 charcoal), motion purposeful, negative space sebagai material |
| [Calvin Pausania](https://www.wix.com/explore/websites/site/calvin-pausania) | Fotografi fashion | Dark editorial, full-bleed imagery, minimal text, grid presisi |
| [Max Montgomery](https://www.wix.com/explore/websites/site/max-montgomery) | Fotografi advertising | Deep charcoal/near-black, sans-serif minimal, navigasi slim |
| [Digital Heroes — Grain Texture](https://digitalheroesco.com/styles/noise-grain-texture) | Teknik | SVG feTurbulence grain, 8-12% light / 20-40% dark, mix-blend-mode |
| [Web Designer Wall — Deep and Moody](https://webdesignerwall.com/tutorials/deep-and-moody) | Teknik | CSS color wash, vignette, grain, tinted glow patterns |
| [Lovable — Editorial Portfolio](https://lovable.dev/en/templates/websites/portfolio/editorial-portfolio) | Template | Instrument Serif + Inter + Space Mono, fluid clamp typography, stagger scroll reveals |
| [Clairé — Dark luxury jewelry](https://itcroc.com/project-portfolio/dark-luxury-ecommerce-design-for-a-diamond-jewelry-brand) | Ecommerce mewah | One gold accent carrying every action, ghosted wordmark, editorial hero

---

## Warna

Palette dasar: dark matte, tidak ada gradient ungu/biru generik. Accent satu warna saja (gold/warm) untuk tindakan.

| Token | Hex | Dipakai Untuk |
|-------|-----|---------------|
| color-bg-base | #0A0A0A | Background halaman utama (near-black, tidak #000 murni) |
| color-bg-surface | #141414 | Kartu konten, panel kaca (glass panel) |
| color-bg-surface-hover | #1A1A1F | Kartu saat hover, state aktif |
| color-bg-inverse | #FFFFFF | Teks terbalik pada surface gelap (hanya untuk elemen kecil) |
| color-text-primary | #FFFFFF | Teks judul, navigasi utama |
| color-text-secondary | #A8A8A8 | Subjudul, deskripsi, metadata |
| color-text-muted | #6E6E6E | Caption, label kecil, catatan |
| color-text-mono | #D4D4D4 | Teks dalam font mono (spesifikasi, data, tahun) |
| color-border | #2A2A2A | Border kartu, divider, input |
| color-border-focus | #B89B5F | Border focus input (gold accent) |
| color-accent-gold | #B89B5F | Accent utama, tombol primary, link aktif, satu warna tindakan |
| color-accent-gold-hover | #C9AE7C | Gold saat hover |
| color-accent-gold-dim | #6E5A3B | Gold redup untuk elemen non-aktif |
| color-gradient-word-start | #8B7D5B | Gradient kata tunggal di judul (awal) |
| color-gradient-word-end | #D4A373 | Gradient kata tunggal di judul (akhir) |
| color-semantic-success | #6FA37A | Status sukses (soft moss, from DH palette) |
| color-semantic-warning | #CD8A4B | Peringatan (muted amber) |
| color-semantic-error | #8E4B4B | Error (deep red, matte) |
| color-glass-panel | rgba(20, 20, 20, 0.6) | Panel kaca semi-transparent dengan backdrop-filter |
| color-glass-border | rgba(255, 255, 255, 0.08) | Border panel kaca |

Catatan: Warna dasar adalah tinted dark (hint warm/grey), bukan hitam murni #000, untuk menghindari kontras kasar antara teks putih dan layar hitam.

## Tipografi

Pasangan tiga wajah: serif untuk display, sans untuk body, mono untuk data/spesifikasi. Hindari font "AI slop" (Inter-only semuanya, font generik tanpa karakter).

### Font Family

| Token | Value | Catatan |
|-------|-------|---------|
| font-display | "Instrument Serif", "Playfair Display", "Cormorant Garamond", serif | Display/judul, editorial feel |
| font-body | "Inter", "DM Sans", "Montserrat", sans-serif | Body text, navigasi, UI |
| font-mono | "Space Mono", "JetBrains Mono", "Cabin", monospace | Spesifikasi, data, tahun, label teknis |

### Skala Tipografi

| Token | Value | Digunakan Untuk |
|-------|-------|-----------------|
| text-display-1 | clamp(3rem, 6vw, 5rem) / 1.1 | Hero name, judul besar |
| text-display-2 | clamp(2rem, 4vw, 3.5rem) / 1.15 | Judul section, project title |
| text-heading-1 | clamp(1.75rem, 3vw, 2.5rem) / 1.2 | H1 dalam halaman |
| text-heading-2 | clamp(1.5rem, 2.5vw, 2rem) / 1.25 | H2 |
| text-heading-3 | clamp(1.25rem, 2vw, 1.5rem) / 1.3 | H3 |
| text-body-lg | 1.125rem / 1.7 | Lead paragraph, intro |
| text-body | 1rem / 1.6 | Body text utama |
| text-body-sm | 0.875rem / 1.5 | Caption kecil, metadata |
| text-mono | 0.8125rem / 1.5 | Data, spec labels, tahun |
| text-overline | 0.75rem / 1.5 | Kategori, label section (uppercase, letter-spacing) |

### Weight & Line-Height

| Token | Value |
|-------|-------|
| font-weight-display | 400–600 (variable, italic untuk aksen kata tunggal) |
| font-weight-body | 400 regular, 500 medium |
| font-weight-mono | 400–500 |
| line-height-tight | 1.1 (display) |
| line-height-normal | 1.6 (body) |
| line-height-loose | 1.8 (long-form reading) |

### Catatan Tipografi
- Serif display untuk headings memberi kesan craft dan tradisi arsitektur; sans-serif dibaca sebagai generik, dihindari untuk judul besar.
- Mono untuk data/spek sinyal presisi teknis yang klien premium cari.
- Italic serif sebagai aksen kata tunggal di judul (mirip Evida Studio "geometry").
- Letter-spacing pada overline: 0.05em–0.1em, uppercase.

## Spacing & Layout

Base unit 4px (0.25rem). Scale harmonis, tidak padat.

| Token | Value | Digunakan Untuk |
|-------|-------|-----------------|
| space-1 | 0.25rem (4px) | Elemen kecil |
| space-2 | 0.5rem (8px) | Gap internal kecil |
| space-3 | 0.75rem (12px) | Padding component kecil |
| space-4 | 1rem (16px) | Padding standar, gap elemen |
| space-5 | 1.25rem (20px) | Gap section-medium |
| space-6 | 1.5rem (24px) | Padding section |
| space-8 | 2rem (32px) | Gap section-besar |
| space-10 | 2.5rem (40px) | Margin section utama |
| space-12 | 3rem (48px) | Whitespace generous antara section |
| space-16 | 4rem (64px) | Whitespace maksimal, hero padding |
| container-max | 1280px | Lebar konten maksimal desktop |
| container-padding | 1.5rem (24px) | Padding kanan-kiri container |
| grid-gutter | 2rem (32px) | Gutter grid 12-col desktop |
| grid-gutter-mobile | 1rem (16px) | Gutter grid mobile |
| negative-space-ratio | 40–50% | Whitespace sebagai material aktif (Arch Studio prinsip) |

## Radius / Shadow / Elevation

| Token | Value | Digunakan Untuk |
|-------|-------|-----------------|
| radius-sm | 0.375rem (6px) | Tombol kecil, input, chip |
| radius-md | 0.5rem (8px) | Kartu default, modal |
| radius-lg | 0.75rem (12px) | Kartu besar, hero card |
| radius-xl | 1rem (16px) | Hero section, panel utama |
| radius-full | 9999px | Pill, badge, avatar |
| shadow-1 | 0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3) | Elevasi ringan |
| shadow-2 | 0 4px 6px -1px rgba(0,0,0,0.4), 0 2px 4px -1px rgba(0,0,0,0.3) | Kartu, dropdown |
| shadow-3 | 0 10px 15px -3px rgba(0,0,0,0.5), 0 4px 6px -2px rgba(0,0,0,0.4) | Modal, overlay |
| shadow-glow-gold | 0 0 20px rgba(184, 155, 95, 0.25) | Glow halus pada card hover |
| shadow-glow-gold-strong | 0 0 40px rgba(184, 155, 95, 0.35) | Glow saat active/focus |
| shadow-none | none | Flat state, reduced motion |

Catatan: Tidak ada drop shadow keras. Glow halus (soft glow) menggunakan rgba gold dengan opacity rendah, tidak aggressif.

## Breakpoint

| Token | Value | Digunakan Untuk |
|-------|-------|-----------------|
| breakpoint-mobile | 320px – 639px | Single column, stack |
| breakpoint-tablet | 640px – 1023px | 2 kolom, grid sederhana |
| breakpoint-desktop | 1024px – 1439px | 3–4 kolom, grid penuh |
| breakpoint-wide | 1440px+ | Layout editorial lebar, maksimal konten |

## Grain / Texture Overlay

Implementasi sebagai surface treatment terpisah dari palette dan tipografi. Tidak diterapkan di atas teks body untuk menjaga kontras WCAG.

| Token | Value | Digunakan Untuk |
|-------|-------|-----------------|
| grain-opacity-light | 8% – 12% | Background krem/terang (jika ada mode terang) |
| grain-opacity-dark | 20% – 40% | Background gelap (near-black) |
| grain-blend-light | multiply | Blend mode pada surface terang |
| grain-blend-dark | overlay / screen | Blend mode pada surface gelap |
| grain-technique | SVG feTurbulence (inline data URI) atau tiled PNG 256×256 | Nol request image, cached forever |
| grain-position | fixed, cover seluruh viewport | Overlay global |
| grain-z-index | -1 | Di bawah konten, di atas background |
| grain-reduced-motion | static fallback / disable animated grain | prefers-reduced-motion |

### CSS Pattern Gandal (SVG feTurbulence)

```css
.grain-overlay {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: 0.3;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

@media (prefers-reduced-motion: reduce) {
  .grain-overlay {
    animation: none;
  }
}
```

Catatan: Grain di atas teks mengurangi kontras; selalu uji rasio kontras teks setelah grain diterapkan (WCAG 2.2 AA: 4.5:1 body, 3:1 large text). Jangan gunakan grain pada SaaS dashboard atau data table.

## Micro-Interactions (Timing & Easing)

Semua interaksi: halus, terkontrol, tidak berlebihan. "Luxury hides the technical effort."

| Token | Value | Digunakan Untuk |
|-------|-------|-----------------|
| ease-premium | cubic-bezier(0.25, 0.1, 0.25, 1.0) | Transisi standar (halus, natural) |
| ease-premium-soft | cubic-bezier(0.4, 0, 0.2, 1) | Scroll reveal, fade-in |
| ease-premium-spring | cubic-bezier(0.34, 1.56, 0.64, 1) | Hover subtle scale (tidak terlalu elastis) |
| duration-fast | 150ms | State cepat (focus, hover border) |
| duration-base | 300ms | Transisi tombol, card hover |
| duration-slow | 500ms | Page transition, section reveal |
| duration-slower | 800ms | Hero reveal, animasi besar |
| stagger-delay | 60ms | Delay antar elemen dalam grup (staggered reveal) |
| scroll-reveal-distance | 20px | Jarak elemen gerak saat reveal |
| scroll-reveal-threshold | 0.15 | Titik elemen muncul dalam viewport |

### Hover State Pattern

| Komponen | Properti | Nilai Default | Nilai Hover | Durasi |
|----------|----------|---------------|-------------|--------|
| Tombol primary | background-color | #B89B5F | #C9AE7C | 300ms ease-premium |
| Tombol primary | box-shadow | none | 0 0 20px rgba(184,155,95,0.3) | 300ms |
| Karta portfolio | transform | scale(1) | scale(1.02) | 400ms ease-premium-spring |
| Karta portfolio | box-shadow | shadow-1 | shadow-glow-gold | 400ms |
| Karta portfolio | border-color | #2A2A2A | #B89B5F | 300ms |
| Link teks | color | #FFFFFF | #B89B5F | 250ms |
| Link teks | text-decoration | none | underline (underline-offset 2px) | 250ms |
| Input | border-color | #2A2A2A | #B89B5F | 200ms |
| Input | box-shadow | none | 0 0 0 2px rgba(184,155,95,0.2) | 200ms |

Catatan: Card hover scale maksimal 1.02 (subtle, tidak agresif). Glow menggunakan rgba gold opacity rendah (0.2–0.3), tidak neon.

## Scroll Reveal (IntersectionObserver)

| Token | Value |
|-------|-------|
| reveal-animation | fade-up (opacity 0 ? 1, translateY 20px ? 0) |
| reveal-duration | 600ms |
| reveal-easing | ease-premium-soft |
| reveal-stagger | 60ms antar elemen |
| reveal-trigger | 15% elemen masuk viewport |
| reduced-motion | reveal langsung tanpa animasi |

## Komponen Kunci

### Button
- Variants: primary (gold bg, teks gelap), secondary (border halus, teks putih), ghost (hanya teks, hover underline)
- Sizes: sm (radius-sm, padding space-2 space-4), md (radius-md, padding space-3 space-6), lg (radius-lg, padding space-4 space-8)
- Hover: scale 1.02 opsional, glow halus, background shift gold

### Input
- Border: neutral-300 (#2A2A2A), radius-md
- Focus ring: primary-500 (#B89B5F), 2px, opacity 0.2
- Background: surface (#141414), teks putih
- Label: mono, ukuran kecil, uppercase

### Card
- Background: surface (#141414), border #2A2A2A, radius-lg
- Hover: scale 1.02, border gold, glow #B89B5F opacity 0.25
- Padding: space-6, gap space-4
- Image: radius-lg, overflow hidden, object-fit cover

### Navigation
- Header: transparan di hero, blurred dark bar saat scroll (scroll-reactive)
- Link: sans-serif, overline style, uppercase kecil, letter-spacing 0.05em
- Active state: underline halus atau dot accent

### Modal
- Overlay: rgba(0,0,0,0.8), backdrop-blur halus
- Panel: surface (#141414), radius-xl, shadow-3
- Close: minimal, teks muted, hover gold

## Prinsip Desain (dari referensi)

1. Dark as premium, not heavy — Near-black sinyal eksklusivitas sebelum satu kata pun dibaca.
2. One accent only — Satu warna (gold) untuk semua tindakan, konsisten di seluruh situs.
3. Typography as medium — Serif display untuk judul, mono untuk data, sans untuk body. Tidak ada font generik semuanya.
4. Restraint amplifies impact — Satu gradient kata tunggal, satu gold accent, micro-interaksi halus.
5. Whitespace as material — 40–50% ruang kosong aktif, tidak padat.
6. Performance matches premium — 100 PageSpeed target, 0 layout shift, CSS sculpture alih-alih image berat.
7. Grain is separate token — Overlay tekstur, diterapkan hati-hati, tidak di atas teks body.
8. Luxury hides effort — Interaksi terasa alami, kontrol, tidak berlebihan.
