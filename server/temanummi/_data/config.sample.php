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

    // Pengirim link masuk lewat email: pakai SMTP berbayar yang SAMA dengan pengaturan SMTP di Sebarin.
    // Salin host, port, enkripsi, username, dan password dari pengaturan SMTP Sebarin.
    // from = alamat pengirim yang sudah dipakai & terverifikasi di Sebarin (mis. noreply@sebarin.my.id).
    // mode: 'smtp' (dipakai) | 'log' (uji coba, tidak mengirim)
    'mail' => [
        'mode'      => 'smtp',
        'host'      => 'ISI_HOST_SMTP_SEBARIN',     // mis. smtp-relay.brevo.com
        'port'      => 587,
        'secure'    => 'tls',            // 'tls' untuk port 587, 'ssl' untuk port 465 (samakan dengan Sebarin)
        'user'      => 'ISI_USERNAME_SMTP_SEBARIN',
        'pass'      => 'ISI_PASSWORD_SMTP_SEBARIN',
        'from'      => 'noreply@sebarin.my.id',  // samakan dengan alamat pengirim di Sebarin
        'from_name' => 'Teman Ummi',
    ],
];
