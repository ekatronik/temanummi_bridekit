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
    // (Bila suatu saat dipasang di subfolder, mis. sebarin.my.id/temanummi/, isi '/temanummi/'.)
    'site_url'  => 'https://temanummi.my.id',
    'base_path' => '/',

    // Rahasia dari Sebarin (Averion). Dua-duanya BERBEDA:
    //   webhook_secret  → Konfigurasi → Integrasi Webhook (dipakai untuk memeriksa kiriman "order.paid")
    //   redirect_secret → rahasia token auto-login (dipakai untuk memeriksa ?token= setelah bayar / dari member area)
    'webhook_secret'  => 'ISI_AVERION_WEBHOOK_SECRET',
    'redirect_secret' => 'ISI_AVERION_REDIRECT_SECRET',

    // Kunci halaman admin (admin.php). Buat sendiri, minimal 16 karakter acak.
    'admin_key' => 'ISI_KUNCI_ADMIN_MINIMAL_16_KARAKTER',

    // Lama tiket masuk berlaku di satu perangkat (hari)
    'ticket_days' => 7,

    // Halaman login / member area Sebarin, tempat pembeli membeli & login (tombol "Masuk lewat member area Sebarin")
    'member_url' => 'https://sebarin.my.id/login',

    // Kode Program Eksternal di Sebarin (Produk → Edit → Lanjutan) untuk tiap kit.
    // sales_url = halaman jual (tampil bila pembeli kit lain membuka kit yang belum ia beli)
    'kits' => [
        'bridekit'     => ['code' => 'BRIDEKIT',     'title' => 'Bride Kit',      'sales_url' => ''],
        'momtobekit'   => ['code' => 'MOMTOBEKIT',   'title' => 'Mom To Be Kit',  'sales_url' => ''],
        'mombabykit'   => ['code' => 'MOMBABYKIT',   'title' => 'Mom & Baby Kit', 'sales_url' => ''],
        'smartkidskit' => ['code' => 'SMARTKIDSKIT', 'title' => 'Smart Kids Kit', 'sales_url' => ''],
    ],
    // Kode paket bundling: pemiliknya boleh membuka SEMUA kit
    'all_code' => 'TEMANUMMI_ALL',

    // Pengirim link masuk lewat email: akun email cPanel milik temanummi.my.id sendiri
    // (cPanel → Email Accounts → noreply@temanummi.my.id; Email Deliverability: SPF & DKIM hijau).
    // JANGAN pakai SMTP/sender Sebarin (Mailketing): sender sebarin.my.id pernah dihapus karena itu.
    // mode: 'smtp' (dipakai) | 'mail' (lewat server email cPanel tanpa login SMTP) | 'log' (uji coba, tidak mengirim)
    'mail' => [
        'mode'      => 'smtp',
        'host'      => 'mail.temanummi.my.id',
        'port'      => 465,
        'secure'    => 'ssl',            // 'ssl' untuk port 465, 'tls' untuk port 587
        'user'      => 'noreply@temanummi.my.id',
        'pass'      => 'ISI_SANDI_EMAIL_NOREPLY',
        'from'      => 'noreply@temanummi.my.id',
        'from_name' => 'Teman Ummi',
    ],
];
