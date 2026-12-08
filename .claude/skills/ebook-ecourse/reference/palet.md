# Palet warna

## Cara memilih
1. Tanyakan/ambil persona pembaca (usia, kesibukan, suasana yang diinginkan). Contoh Mom To Be Kit: perempuan 21–30,
   bekerja atau tidak, sibuk urusan rumah & suami → "soft, netral, tidak terlalu aktif".
2. Buat 3 usulan + pembanding palet ebook sebelumnya dengan `scripts/palettes.py` (ubah dict `P`, jalankan, buka
   `palet.html` lalu screenshot dengan Playwright → kirim PNG ke pengguna). Kartu menampilkan hero, teks, tautan,
   checklist, tips, tanda bahaya, tombol, dan rasio kontras (tautan ≥ 4.5:1, teks isi ≥ 7:1 idealnya).
3. Setelah dipilih, terapkan (lihat bawah). Ebook berbeda = palet berbeda dari ebook sebelumnya.

## Palet yang sudah dipakai
| Ebook | Latar | Utama | Utama tua | Utama muda | Aksen | Teks |
| --- | --- | --- | --- | --- | --- | --- |
| Bride Kit (rose) | #fbf6f2 | #c46f7e | #a4505f | #f6e3e5 | sage #7f9c86 | #3b2f33 |
| Mom To Be Kit — A "Oat & Sage" | #f6f3ed | #7a9283 | #566e60 | #e6ede7 | clay #c29274 | #34332e |
| Minibook Ayah — C "Greige & Taupe" | #f7f4f1 | #9a8679 | #76645a | #efe8e3 | #8fa38c | #373230 |
| (usulan B, belum dipakai) "Linen & Dusty Blue" | #f5f4f1 | #7b91a6 | #55697d | #e6ecf2 | #cfb48d | #2f3338 |

Merah tanda bahaya SELALU terpisah dari warna utama: #b4554a (soft #f8ebe8, teks #8e3f36 / #7a332b).

## Menerapkan ke mesin
Nama variabel CSS masih warisan Bride Kit: `--rose` = warna UTAMA, `--rose-deep` = utama tua (tautan, judul kecil),
`--rose-soft`, `--blush` = latar lembut, `--sage`/`--sage-soft` = AKSEN, `--gold`, `--bg`, `--ink`, `--ink-soft`,
`--muted`, `--line`, `--shadow`.
1. Ganti nilai di `:root` (`src/style.css`).
2. `style.css` juga memuat banyak hex keras (gradasi, kotak, checklist). Cari dengan
   `grep -n "#[0-9a-fA-F]\{6\}\|rgba" src/style.css` lalu petakan satu per satu ke nada palet baru, KECUALI aturan
   tanda bahaya (`.callout.warn`, `.checklist.danger`, `.cl-alert`, `.alarm-title`, `.sec-head.alarm h2`, `.dc-alert`) yang
   dipetakan ke merah bahaya. Contoh skrip pemetaan: lihat riwayat commit "Palet Oat & Sage" di repo Mom To Be Kit.
3. Ilustrasi: konstanta warna di awal `src/illustrations.js` (INK, R, RD, S, SD, G, GD, W, B, WATER) dan `TONES`.
4. `<meta name="theme-color">` di `src/index.html`.
5. Tema per halaman (mis. minibook): `body[data-theme="ayah"] { --bg…; --rose…; }` + beberapa override hex keras.
