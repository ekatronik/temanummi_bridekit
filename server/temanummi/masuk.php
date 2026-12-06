<?php
/*
 * Masuk lewat email (pola kedua):
 *   POST email      → kirim link masuk (berlaku 30 menit, sekali pakai) ke email pembeli
 *   GET  ?t=…       → halaman konfirmasi "Masuk sekarang" (tombol, supaya pemindai email tidak memakai link-nya)
 *   POST t=…        → buat tiket, lanjut ke kit
 *   GET  ?keluar=1  → hapus tiket di perangkat ini
 */
declare(strict_types=1);
require __DIR__ . '/_data/lib.php';

const LINK_MINUTES = 30;
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$kits = tu_cfg('kits');
$ke = (string)($_POST['ke'] ?? $_GET['ke'] ?? '');
if (!isset($kits[$ke])) $ke = '';
$back = fn(string $kit) => $kit ? tu_url($kit . '/') : tu_url('all/');

/* ---------- keluar ---------- */
if (isset($_GET['keluar'])) {
    tu_ticket_clear();
    tu_page('Keluar', '<div class="mark">👋</div><p class="kick">Teman Ummi</p><h1>Kamu sudah keluar</h1>'
        . '<p>Tiket masuk di perangkat ini sudah dihapus.</p>'
        . (tu_cfg('member_url') ? '<a class="btn" href="' . tu_h((string)tu_cfg('member_url')) . '">Masuk lewat member area Sebarin</a>' : '')
        . '<div class="or">atau</div>' . tu_email_form());
}

/* ---------- membuka link dari email ---------- */
$t = (string)($_POST['t'] ?? $_GET['t'] ?? '');
if ($t !== '') {
    $expired = '<div class="mark">⏳</div><p class="kick">Teman Ummi</p><h1>Link masuk sudah tidak berlaku</h1>'
        . '<p>Link masuk hanya berlaku ' . LINK_MINUTES . ' menit dan sekali pakai. Minta link baru di bawah ini.</p>' . tu_email_form();
    if (!preg_match('/^[\w-]{20,60}$/', $t)) tu_page('Link tidak berlaku', $expired, 400);
    $db = tu_db();
    $st = $db->prepare('SELECT * FROM login_links WHERE hash = ?');
    $st->execute([hash('sha256', $t)]);
    $row = $st->fetch();
    if (!$row || $row['used_at'] || $row['exp'] < time()) tu_page('Link tidak berlaku', $expired, 400);

    if ($method !== 'POST') {
        tu_page('Masuk', '<div class="mark">🌸</div><p class="kick">Teman Ummi</p><h1>Masuk sebagai</h1>'
            . '<p><b>' . tu_h($row['email']) . '</b></p>'
            . '<form method="post" action="' . tu_h(tu_url('masuk.php')) . '"><input type="hidden" name="t" value="' . tu_h($t) . '">'
            . '<button class="btn" type="submit">Masuk sekarang</button></form>'
            . '<p class="small">Tiket masuk berlaku ' . (int)tu_cfg('ticket_days') . ' hari di perangkat ini.</p>');
    }
    $up = $db->prepare('UPDATE login_links SET used_at = ? WHERE hash = ? AND used_at IS NULL');
    $up->execute([time(), $row['hash']]);
    if ($up->rowCount() === 0) tu_page('Link tidak berlaku', $expired, 400);
    tu_ticket_issue($row['email']);
    tu_log('login-email', true, 'masuk lewat link email', $row['email']);
    tu_redirect($back(isset($kits[$row['kit']]) ? $row['kit'] : ''));
}

/* ---------- minta link masuk ---------- */
if ($method === 'POST') {
    $email = tu_email((string)($_POST['email'] ?? ''));
    $sent = '<div class="mark">📩</div><p class="kick">Teman Ummi</p><h1>Cek email kamu</h1>'
        . '<p>Kalau <b>' . tu_h($email) . '</b> terdaftar sebagai pembeli, link masuk sudah kami kirim. Berlaku ' . LINK_MINUTES . ' menit.</p>'
        . '<div class="note">Belum masuk dalam beberapa menit? Periksa folder <b>Spam</b> atau <b>Promosi</b>. Pastikan email sama dengan yang dipakai saat membeli di Sebarin.</div>'
        . '<p class="small" style="margin-top:16px"><a href="' . tu_h(tu_url('masuk.php' . ($ke ? '?ke=' . $ke : ''))) . '">Kirim ulang / pakai email lain</a></p>';
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        tu_page('Masuk', '<div class="mark">✉️</div><h1>Email belum benar</h1><p>Periksa lagi penulisan emailnya, ya.</p>' . tu_email_form($ke, $email), 400);
    }
    if (!tu_rate_ok('ip:' . tu_ip(), 10, 3600) || !tu_rate_ok('em:' . $email, 3, 900)) {
        tu_page('Masuk', '<div class="mark">⏳</div><h1>Tunggu sebentar, ya</h1><p>Sudah beberapa kali meminta link. Coba lagi 15 menit lagi, dan cek folder Spam.</p>', 429);
    }
    if (tu_codes($email)) {
        $tok = tu_b64u(random_bytes(24));
        tu_db()->prepare('INSERT INTO login_links (hash, email, kit, exp) VALUES (?,?,?,?)')
            ->execute([hash('sha256', $tok), $email, $ke, time() + LINK_MINUTES * 60]);
        $link = tu_abs('masuk.php?t=' . $tok);
        $kitName = $ke ? $kits[$ke]['title'] : 'Teman Ummi';
        $html = '<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;color:#3b2f33">'
            . '<h2 style="font-family:Georgia,serif;color:#a4505f">Link masuk ' . tu_h($kitName) . '</h2>'
            . '<p>Assalamu\'alaikum. Klik tombol di bawah ini untuk membuka ' . tu_h($kitName) . '. Link berlaku ' . LINK_MINUTES . ' menit dan hanya bisa dipakai sekali.</p>'
            . '<p><a href="' . tu_h($link) . '" style="display:inline-block;background:#c46f7e;color:#fff;padding:12px 22px;border-radius:10px;text-decoration:none;font-weight:bold">Masuk ke ' . tu_h($kitName) . '</a></p>'
            . '<p style="font-size:13px;color:#8a7a7f">Kalau kamu tidak meminta link ini, abaikan saja email ini.</p></div>';
        $text = "Assalamu'alaikum.\n\nBuka link ini untuk masuk ke $kitName (berlaku " . LINK_MINUTES . " menit, sekali pakai):\n$link\n\nKalau kamu tidak meminta link ini, abaikan saja email ini.";
        $ok = tu_send_mail($email, "Link masuk $kitName", $html, $text);
        tu_log('login-email', $ok, $ok ? 'link dikirim' : 'link GAGAL dikirim', $email);
    } else {
        tu_log('login-email', false, 'email belum tercatat sebagai pembeli', $email);
    }
    tu_page('Cek email', $sent);
}

/* ---------- formulir ---------- */
tu_page('Masuk', '<div class="mark">🌸</div><p class="kick">Teman Ummi</p><h1>Masuk ke e-course</h1>'
    . (tu_cfg('member_url') ? '<a class="btn" href="' . tu_h((string)tu_cfg('member_url')) . '">Masuk lewat member area Sebarin</a><div class="or">atau</div>' : '')
    . '<p>Tulis email yang kamu pakai saat membeli. Kami kirim link masuk ke sana.</p>' . tu_email_form($ke));
