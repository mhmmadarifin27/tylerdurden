# TYLER DURDEN | Project Mayhem

Website katalog streetwear dan jurnal naratif bertema **Project Mayhem / Paper Street Soap Company**, dibangun dengan **Astro**, **React**, dan **Tailwind CSS v4**.

## Struktur Projek

```text
/
├── public/
│   ├── favicon.ico
│   └── images/
├── src/
│   ├── components/
│   │   ├── CartDrawer.tsx       # Keranjang belanja & checkout via WhatsApp
│   │   ├── Footer.tsx           # Footer & form newsletter (dipakai bersama)
│   │   ├── HomeApp.tsx          # Halaman utama (navbar, hero, katalog, filter)
│   │   ├── JournalApp.tsx       # Storyboard interaktif & narasi brand
│   │   ├── ManifestoModal.tsx   # Modal The Rules of Project Mayhem
│   │   ├── ProductModal.tsx     # Modal quick-view detail produk
│   │   └── SiteModals.tsx       # Modal Space Monkey ID, Visit Us, dan Toast
│   ├── data/
│   │   ├── chapters.ts          # Data narasi & bab halaman Journal
│   │   └── products.ts          # Data katalog produk & tipe TypeScript
│   ├── layouts/
│   │   └── Layout.astro         # Base layout HTML, Google Fonts, dan metadata
│   ├── pages/
│   │   ├── index.astro          # Route /
│   │   └── journal.astro        # Route /journal
│   └── styles/
│       └── global.css           # Tailwind CSS v4 + tema & animasi kustom
└── astro.config.mjs
```

## Perintah Utama

| Perintah          | Fungsi                                                |
| :---------------- | :---------------------------------------------------- |
| `npm install`     | Install semua dependencies                            |
| `npm run dev`     | Menjalankan dev server lokal di `http://localhost:4321` |
| `npm run build`   | Build situs produksi ke folder `./dist/`              |
| `npm run preview` | Preview hasil build secara lokal                      |
