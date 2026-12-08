<?php
/*
 * Kunci hari ini untuk Halaman Kunci di member area Sebarin.
 *   GET https://temanummi.my.id/api/kunci.php?kit=bridekit   (atau ?kit=all untuk paket bundling)
 * Hanya menjawab permintaan dari halaman yang alamatnya terdaftar di config.php → key_origins
 * (mis. https://sebarin.my.id). Dibuka langsung di browser → ditolak.
 */
declare(strict_types=1);
require __DIR__ . '/../_data/lib.php';

header('Cache-Control: no-store');
header('Vary: Origin');
header('X-Robots-Tag: noindex');
$origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
$allowed = array_map(fn($o) => rtrim(strtolower((string)$o), '/'), (array)(tu_cfg('key_origins') ?? []));

if ($origin === '' || !in_array(rtrim(strtolower($origin), '/'), $allowed, true)) {
    if (tu_rate_ok('kunci-api-log:' . $origin, 3, 3600)) { // jangan banjiri catatan
        tu_log('kunci-api', false, 'ditolak: asal ' . ($origin === '' ? '(dibuka langsung, tanpa Origin)' : $origin) . '. Bila ini halaman Sebarin, tambahkan ke key_origins di config.php');
    }
    // Izinkan browser MEMBACA penolakan ini (tanpa kunci), supaya Halaman Kunci bisa menampilkan alasannya
    if ($origin !== '') header('Access-Control-Allow-Origin: *');
    tu_json(['error' => 'Halaman ini belum terdaftar. Asal: ' . ($origin === '' ? '(tidak ada)' : $origin)
        . ' · Tambahkan ke key_origins di config.php'], 403);
}
header('Access-Control-Allow-Origin: ' . $origin);
header('Access-Control-Allow-Methods: GET');
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }
if (!tu_rate_ok('kunci-api:' . tu_ip(), 120, 3600)) tu_json(['error' => 'Terlalu sering. Muat ulang beberapa menit lagi.'], 429);

$data = tu_key_payload((string)($_GET['kit'] ?? ''));
if (!$data) tu_json(['error' => 'Kit tidak dikenal.'], 404);
tu_json($data);
