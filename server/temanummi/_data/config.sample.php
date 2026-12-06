<?php
/*
 * KONFIGURASI SERVER TEMAN UMMI
 * -----------------------------
 * 1. Salin file ini menjadi  config.php  (di folder _data yang sama).
 * 2. Isi nilai bertanda ISI_…  langsung di File Manager cPanel.
 * 3. JANGAN kirim isi config.php ke siapa pun (termasuk lewat chat), dan jangan unggah ke GitHub.
 */
return [
    // Alamat situs (tanpa garis miring di akhir). base_path '/' = file diletakkan langsung di folder domain.
    'site_url'  => 'https://temanummi.my.id',
    'base_path' => '/',

    // Kunci halaman admin (admin.php). Buat sendiri, minimal 16 karakter acak.
    'admin_key' => 'ISI_KUNCI_ADMIN_MINIMAL_16_KARAKTER',

    // Lama perangkat tetap terbuka setelah kunci benar dimasukkan (hari)
    'ticket_days' => 7,

    /* ---------- KUNCI HARIAN ---------- */
    // Alamat halaman yang boleh mengambil "kunci hari ini" (Halaman Kunci di member area Sebarin).
    // Bila Halaman Kunci menampilkan "Kunci belum bisa dimuat", lihat admin.php → Catatan (jenis kunci-api):
    // di sana tertulis alamat yang ditolak; tambahkan alamat itu ke sini.
    'key_origins' => ['https://sebarin.my.id'],
    // Kunci KEMARIN masih diterima sampai jam berapa pagi (WIB), supaya yang menyalin kunci jam 23.59 tidak ditolak
    'key_grace_hour' => 6,

    // Halaman login / member area Sebarin (tombol "Lihat kunci di member area Sebarin")
    'member_url' => 'https://sebarin.my.id/login',

    // Seri Teman Ummi. sales_url = halaman jual (tombol CARI TAU di halaman depan). Kosong = tombol nonaktif.
    // code = Kode Program Eksternal di Sebarin (hanya dipakai bila webhook diaktifkan).
    'kits' => [
        'bridekit'     => ['code' => 'BRIDEKIT',     'title' => 'Bride Kit',      'sales_url' => ''],
        'momtobekit'   => ['code' => 'MOMTOBEKIT',   'title' => 'Mom To Be Kit',  'sales_url' => ''],
        'mombabykit'   => ['code' => 'MOMBABYKIT',   'title' => 'Mom & Baby Kit', 'sales_url' => ''],
        'smartkidskit' => ['code' => 'SMARTKIDSKIT', 'title' => 'Smart Kids Kit', 'sales_url' => ''],
    ],
    'all_code' => 'TEMANUMMI_ALL',

    /* ---------- OPSIONAL (cara masuk lama: webhook + token Averion + link email) ---------- */
    // Biarkan ISI_… bila tidak dipakai.
    'webhook_secret'  => 'ISI_AVERION_WEBHOOK_SECRET',
    'redirect_secret' => 'ISI_AVERION_REDIRECT_SECRET',
    // true = tampilkan "Kirim link masuk ke email" di halaman kit (butuh webhook yang berjalan + pengaturan mail)
    'email_login' => false,
    'mail' => [
        'mode'      => 'smtp',               // 'smtp' | 'mail' | 'log' (uji coba, tidak mengirim)
        'host'      => 'mail.temanummi.my.id',
        'port'      => 465,
        'secure'    => 'ssl',
        'user'      => 'noreply@temanummi.my.id',
        'pass'      => 'ISI_SANDI_EMAIL_NOREPLY',
        'from'      => 'noreply@temanummi.my.id',
        'from_name' => 'Teman Ummi',
    ],
];
