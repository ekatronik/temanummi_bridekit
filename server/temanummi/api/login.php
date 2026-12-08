<?php
/*
 * Auto-login dari Sebarin (Averion): https://temanummi.my.id/api/login.php?token={token}
 * Pasang alamat ini di "Redirect Setelah Bayar" tiap produk, dan sebagai link "Member Akses".
 */
declare(strict_types=1);
require __DIR__ . '/../_data/lib.php';

tu_nocache();
$token = (string)($_GET['token'] ?? '');

// Halaman tujuan setelah masuk: kit sesuai kode program, atau daftar semua kit
$target = function (?string $code): string {
    $slug = $code ? tu_kit_by_code($code) : null;
    return $slug ? tu_url($slug . '/') : tu_url('all/');
};

if ($token === '') {
    // Tanpa token: kalau masih punya tiket, lanjut; kalau tidak, ke halaman masuk
    tu_redirect(tu_ticket_email() ? tu_url('all/') : tu_url('masuk.php'));
}

try {
    $cl = tu_jwt_verify($token, (string)tu_cfg('redirect_secret'));
} catch (Throwable $e) {
    tu_log('login-token', false, $e->getMessage());
    $already = tu_ticket_email();
    if ($already) tu_redirect(tu_url('all/')); // token lama, tapi tiket di perangkat ini masih berlaku
    tu_page('Link masuk tidak berlaku', '<div class="mark">⏳</div><p class="kick">Teman Ummi</p><h1>Link masuk sudah tidak berlaku</h1>'
        . '<p>Link dari Sebarin hanya berlaku sebentar. Buka lagi produkmu dari member area Sebarin, atau minta link masuk lewat email.</p>'
        . (tu_cfg('member_url') ? '<a class="btn" href="' . tu_h((string)tu_cfg('member_url')) . '">Buka member area Sebarin</a>' : '')
        . '<div class="or">atau</div>' . tu_email_form(), 401);
}

$email = tu_email((string)$cl['sub']);
$code = strtoupper((string)($cl['program_code'] ?? ''));

// Token hanya boleh dipakai sekali (disimpan sidik jarinya, bukan tokennya)
$hash = hash('sha256', $token);
$db = tu_db();
$ins = $db->prepare('INSERT OR IGNORE INTO used_tokens (hash, email, exp) VALUES (?,?,?)');
$ins->execute([$hash, $email, (int)$cl['exp']]);
if ($ins->rowCount() === 0) {
    tu_log('login-token', false, 'token dipakai ulang', $email);
    if (tu_ticket_email() === $email) tu_redirect($target($code));
    tu_page('Link sudah dipakai', '<div class="mark">🔁</div><p class="kick">Teman Ummi</p><h1>Link ini sudah dipakai</h1>'
        . '<p>Demi keamanan, link masuk dari Sebarin hanya bisa dipakai sekali. Klik lagi produkmu di member area Sebarin, atau minta link masuk lewat email.</p>'
        . (tu_cfg('member_url') ? '<a class="btn" href="' . tu_h((string)tu_cfg('member_url')) . '">Buka member area Sebarin</a>' : '')
        . '<div class="or">atau</div>' . tu_email_form('', $email), 401);
}

// Webhook bisa datang terlambat: token yang sah dari Sebarin sudah cukup sebagai bukti pembelian
if ($code !== '' && tu_known_code($code)) {
    tu_grant($email, $code, isset($cl['name']) ? (string)$cl['name'] : null, isset($cl['order_id']) ? (string)$cl['order_id'] : null, 'token');
}
tu_ticket_issue($email);
tu_log('login-token', true, 'masuk ' . ($code ?: '(tanpa kode)'), $email);
tu_redirect($target($code !== '' && tu_known_code($code) ? $code : null));
