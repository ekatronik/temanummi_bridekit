# Mode server di mesin e-book (salin ke seri lain)

Server menyisipkan `window.TU_SERVER` sebelum `<script>` pertama (`tu_inject` di lib.php):

```js
window.TU_SERVER = {
  bonus: "/<slug>/bonus.php?f=",        // unduh PDF bonus khusus pembeli
  share: "/<slug>/share.php",           // izin tautan minibook
  minibook: "/<slug>/{book}.php",       // halaman minibook; {book} diganti id buku
  keluar: "/masuk.php?keluar=1",
  home: "/"                             // halaman depan temanummi.my.id
};
```
Di halaman minibook (`<book>.php`) yang disisipkan hanya `BOOK_FORCE_MODE` dan `TU_SERVER.bonus`.

Bandingkan setiap potongan di bawah dengan `src/app.js`, `src/index.html`, `src/style.css` Bride Kit (sumber kebenaran),
lalu salin yang belum ada ke seri itu.

## src/app.js

Di awal (dekat konstanta BONUS):
```js
// window.TU_SERVER disisipkan oleh server Teman Ummi bila halaman dibuka lewat temanummi.my.id
const SRV = window.TU_SERVER || null;
const bonusUrl = (b) => safeUrl(b.url) || (SRV && SRV.bonus && b.file ? SRV.bonus + encodeURIComponent(b.file) : "");
const isReady = (b) => !!(bonusUrl(b) || (b.code && b.code.trim()));
```
Semua tempat yang membaca `b.url` untuk tombol bonus → ganti dengan `bonusUrl(b)` (kartu bonus, tombol di akhir bab,
placeholder di naskah).

Tombol kembali ke halaman depan (di bagian init, dekat `[data-version]`):
```js
if (SRV && SRV.home) {
  document.querySelectorAll("[data-home]").forEach((x) => { x.href = SRV.home; x.hidden = false; });
  document.body.classList.add("has-home");
}
```

Bila seri punya minibook (lihat skill `minibook-infografis-kirim`), di `bookLink()`:
```js
if (SRV && SRV.minibook) return `${new URL(SRV.minibook.replace("{book}", book), location.href).href}?s=${encodeURIComponent(sig || "")}${tail}`;
```
dan `serverShare(book, kunci)` (POST JSON `{book, kunci}` ke `SRV.share`, balikan `{s}`) dipanggil sebelum tautan dibuat.
Salin kedua fungsi utuh dari Bride Kit.

## src/index.html
Di `#sidebar`, tepat setelah tombol `#nav-close`:
```html
<a class="home-link" data-home hidden>‹ Semua seri Teman Ummi</a>
```
Di `.topbar .top-tools`, paling depan:
```html
<a class="icon-btn" data-home hidden aria-label="Halaman utama Teman Ummi" title="Semua seri Teman Ummi">🏠</a>
```
Tombol bonus di topbar: `<a id="bonus-top" href="#bonus">🎁 <span>Bonus</span></a>`.

## src/style.css
```css
.home-link { display: block; position: sticky; top: -26px; z-index: 3; margin: -26px -20px 16px; padding: 12px 20px; background: #fff; border-bottom: 1px solid var(--line); font: 600 13px var(--sans); color: var(--rose-deep); text-decoration: none; }
.home-link:hover { background: var(--rose-soft); }
.home-link[hidden], .icon-btn[hidden] { display: none; }
a.icon-btn { text-decoration: none; }
#menu-btn { white-space: nowrap; }
@media (max-width: 520px) { body.has-home #bonus-top span { display: none; } }
@media (max-width: 900px) { .home-link { padding-right: 60px; } #nav-close { z-index: 4; } }
```
`-26px`/`-20px` = padding `#sidebar` (26px atas, 20px samping); sesuaikan bila mesin seri berbeda.
Nama variabel warna (`--rose-deep`, `--rose-soft`, `--line`) ikuti palet seri itu.

## Cek
Screenshot desktop (sidebar digulir: strip tetap di atas) dan `devices['iPhone 13']` (bilah atas satu baris, 🏠 terlihat;
buka Daftar Bab: strip tidak menutupi ✕). Tanpa server (buka `dist/index.html` langsung) tombol 🏠 tidak muncul.
