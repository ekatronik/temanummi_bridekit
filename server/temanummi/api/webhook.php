<?php
/*
 * Webhook Averion (Sebarin) → catat hak akses pembeli.
 * Daftarkan URL ini di Sebarin: Konfigurasi → Integrasi Webhook → + Tambah Webhook
 *   https://temanummi.my.id/api/webhook.php
 */
declare(strict_types=1);
require __DIR__ . '/../_data/lib.php';

$method = (string)($_SERVER['REQUEST_METHOD'] ?? '');
if ($method !== 'POST') {
    // Mis. URL webhook ditulis http:// lalu dialihkan ke https:// sehingga POST berubah menjadi GET
    tu_log('webhook', false, "permintaan $method (bukan POST) dari " . tu_ip() . '. Pastikan URL webhook diawali https://');
    tu_json(['ok' => false, 'error' => 'method not allowed'], 405);
}

$raw = (string)file_get_contents('php://input');
$secret = (string)tu_cfg('webhook_secret');
$sig = (string)($_SERVER['HTTP_X_AVERION_SIGNATURE'] ?? '');
$ts = (int)($_SERVER['HTTP_X_AVERION_TIMESTAMP'] ?? 0);

if ($secret === '' || str_starts_with($secret, 'ISI_')) {
    tu_log('webhook', false, 'webhook_secret belum diisi di config.php');
    tu_json(['ok' => false, 'error' => 'server not configured'], 500);
}
$want = 'sha256=' . hash_hmac('sha256', $raw, $secret);
if ($sig === '' || !hash_equals($want, strtolower(trim($sig)))) {
    tu_log('webhook', false, 'tanda tangan tidak cocok');
    tu_json(['ok' => false, 'error' => 'invalid signature'], 401);
}
if (abs(time() - $ts) > 300) {
    tu_log('webhook', false, 'timestamp di luar 5 menit (' . (time() - $ts) . ' dtk)');
    tu_json(['ok' => false, 'error' => 'stale timestamp'], 401);
}

$d = json_decode($raw, true);
if (!is_array($d)) { tu_log('webhook', false, 'isi kiriman bukan JSON'); tu_json(['ok' => false, 'error' => 'invalid json'], 400); }
$email = tu_email($d['email'] ?? '');
$code = strtoupper(trim((string)($d['program_code'] ?? '')));
$orderId = trim((string)($d['order_id'] ?? ''));
$status = strtolower((string)($d['status'] ?? 'active'));
$event = (string)($_SERVER['HTTP_X_AVERION_EVENT'] ?? ($d['event'] ?? ''));

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $code === '' || $orderId === '') {
    tu_log('webhook', false, 'data kurang (email/program_code/order_id)', $email ?: null);
    tu_json(['ok' => false, 'error' => 'missing fields'], 400);
}
if (!tu_known_code($code)) {
    tu_log('webhook', false, "kode program tidak dikenal: $code", $email);
    tu_json(['ok' => false, 'error' => 'unknown program_code'], 404);
}

$db = tu_db();
$st = $db->prepare('SELECT status FROM orders WHERE order_id = ?');
$st->execute([$orderId]);
$prev = $st->fetchColumn();
if ($prev === $status) { // sudah pernah diproses
    tu_log('webhook', true, "kiriman ulang order $orderId (sudah tercatat)", $email);
    tu_json(['ok' => true, 'duplicate' => true]);
}

$db->prepare('INSERT INTO orders (order_id, email, program_code, status, received_at) VALUES (?,?,?,?,?)
    ON CONFLICT(order_id) DO UPDATE SET status = excluded.status, received_at = excluded.received_at')
   ->execute([$orderId, $email, $code, $status, time()]);

if (in_array($status, ['revoked', 'refunded', 'cancelled', 'inactive'], true)) {
    $db->prepare('UPDATE grants SET active = 0, updated_at = ? WHERE email = ? AND program_code = ?')->execute([time(), $email, $code]);
    tu_log('webhook', true, "$event $status $code order $orderId (akses dicabut)", $email);
} else {
    tu_grant($email, $code, isset($d['name']) ? (string)$d['name'] : null, $orderId, 'webhook');
    tu_log('webhook', true, "$event $status $code order $orderId", $email);
}
tu_json(['ok' => true]);
