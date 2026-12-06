<?php
/*
 * Halaman admin Teman Ummi: cek pemasangan, catatan webhook/login, tambah/cabut akses manual, uji email.
 * Buka https://temanummi.my.id/admin.php lalu masukkan admin_key dari _data/config.php.
 */
declare(strict_types=1);
require __DIR__ . '/_data/lib.php';

session_name('tu_admin');
session_set_cookie_params(['path' => tu_cfg('base_path'), 'secure' => tu_is_https(), 'httponly' => true, 'samesite' => 'Strict']);
session_start();
tu_nocache();

$key = (string)tu_cfg('admin_key');
$keyOk = strlen($key) >= 16 && !str_starts_with($key, 'ISI_');
$post = ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST';

if (isset($_GET['keluar'])) { $_SESSION = []; session_destroy(); tu_redirect(tu_url('admin.php')); }
if ($post && isset($_POST['key'])) {
    if (!tu_rate_ok('admin:' . tu_ip(), 10, 900)) tu_fail(429, 'Terlalu banyak percobaan. Tunggu 15 menit.');
    if ($keyOk && hash_equals($key, (string)$_POST['key'])) { session_regenerate_id(true); $_SESSION['ok'] = 1; $_SESSION['csrf'] = bin2hex(random_bytes(16)); tu_redirect(tu_url('admin.php')); }
    tu_log('admin', false, 'kunci admin salah');
}
if (empty($_SESSION['ok'])) {
    tu_page('Admin', '<div class="mark">🛠️</div><h1>Admin Teman Ummi</h1>'
        . ($keyOk ? '' : '<div class="note">Isi <b>admin_key</b> (minimal 16 karakter) di _data/config.php dulu.</div>')
        . '<form method="post"><input type="email" style="display:none"><input type="password" name="key" placeholder="admin_key" style="width:100%;padding:13px;border:1.5px solid #efe3df;border-radius:12px;font-size:16px;margin:8px 0" autocomplete="current-password">'
        . '<button class="btn" type="submit">Masuk</button></form>', 401);
}

$db = tu_db();
$msg = '';
if ($post) {
    if (!hash_equals((string)($_SESSION['csrf'] ?? ''), (string)($_POST['csrf'] ?? ''))) tu_fail(400, 'Formulir kedaluwarsa. Muat ulang halaman admin.');
    $act = (string)($_POST['act'] ?? '');
    $em = tu_email((string)($_POST['email'] ?? ''));
    $code = strtoupper(trim((string)($_POST['code'] ?? '')));
    if (in_array($act, ['grant', 'revoke'], true)) {
        if (!filter_var($em, FILTER_VALIDATE_EMAIL) || !tu_known_code($code)) $msg = 'Email atau kode program tidak sah.';
        elseif ($act === 'grant') { tu_grant($em, $code, null, null, 'admin'); tu_log('admin', true, "akses ditambah $code", $em); $msg = "Akses $code untuk $em ditambahkan."; }
        else { $db->prepare('UPDATE grants SET active = 0, updated_at = ? WHERE email = ? AND program_code = ?')->execute([time(), $em, $code]); tu_log('admin', true, "akses dicabut $code", $em); $msg = "Akses $code untuk $em dicabut."; }
    } elseif ($act === 'rotate' && ($_POST['yakin'] ?? '') === 'GANTI') {
        tu_key_secret(true);
        tu_log('admin', true, 'semua kunci harian diganti');
        $msg = 'Semua kunci sudah diganti. Halaman Kunci di Sebarin otomatis menampilkan kunci baru. Perangkat yang sudah terbuka tetap terbuka sampai masa 7 harinya habis.';
    } elseif ($act === 'rotate') {
        $msg = 'Ketik GANTI (huruf besar) untuk mengganti semua kunci.';
    } elseif ($act === 'token' && ($_POST['yakin'] ?? '') === 'GANTI') {
        tu_page_token(true);
        tu_log('admin', true, 'token Halaman Kunci diganti');
        $msg = 'Token Halaman Kunci sudah diganti. SALIN ULANG HTML Halaman Kunci di bawah dan tempel ke materi Sebarin, karena yang lama tidak bisa menampilkan kunci lagi.';
    } elseif ($act === 'token') {
        $msg = 'Ketik GANTI (huruf besar) untuk mengganti token Halaman Kunci.';
    } elseif ($act === 'mail' && filter_var($em, FILTER_VALIDATE_EMAIL)) {
        $ok = tu_send_mail($em, 'Uji email Teman Ummi', '<p>Email uji dari server Teman Ummi berhasil terkirim. 🌸</p>', 'Email uji dari server Teman Ummi berhasil terkirim.');
        $msg = $ok ? "Email uji dikirim ke $em. Cek kotak masuk & Spam." : 'Email GAGAL dikirim. Lihat catatan di bawah (jenis: email).';
    }
}

/* ---------- pemeriksaan ---------- */
$c = tu_cfg();
$filled = fn($v) => is_string($v) && $v !== '' && !str_starts_with($v, 'ISI_');
$checks = [
    ['admin_key ≥ 16 karakter', $keyOk],
    ['situs memakai https', tu_is_https()],
    ['folder _data bisa ditulis', is_writable(TU_DATA)],
    ['daftar kata kunci ada', is_file(TU_DATA . '/kata-kunci.php')],
    ['Halaman Kunci boleh dari: ' . implode(', ', (array)$c['key_origins']), (bool)$c['key_origins']],
];
if ($c['email_login']) {
    $checks[] = ['link email: pengaturan mail diisi', ($c['mail']['mode'] ?? 'smtp') !== 'smtp' || ($filled($c['mail']['host'] ?? '') && $filled($c['mail']['user'] ?? '') && $filled($c['mail']['pass'] ?? ''))];
}
foreach ($c['kits'] as $slug => $k) {
    if (!is_dir(tu_kit_dir($slug))) continue;
    $man = tu_manifest($slug);
    $pdf = 0; foreach (array_keys($man['bonus'] ?? []) as $f) $pdf += is_file(tu_kit_dir($slug) . '/bonus/' . $f) ? 1 : 0;
    $checks[] = [$k['title'] . ': isi e-course terunggah', is_file(tu_kit_dir($slug) . '/app.html')];
    $checks[] = [$k['title'] . ": bonus PDF $pdf/" . count($man['bonus'] ?? []), $pdf === count($man['bonus'] ?? [])];
}
$keys = '';
foreach ($c['kits'] as $slug => $k) {
    if (!is_file(tu_kit_dir($slug) . '/app.html')) continue;
    $keys .= '<tr><td>' . tu_h($k['title']) . '</td><td><code style="font-size:15px">' . tu_h(tu_key_for($slug, date('Y-m-d'))) . '</code></td><td><code>' . tu_h(tu_key_for($slug, date('Y-m-d', time() + 86400))) . '</code></td></tr>';
}
$pages = '';
$pageKits = [];
foreach ($c['kits'] as $slug => $k) if (is_file(tu_kit_dir($slug) . '/app.html')) $pageKits[$slug] = 'Halaman Kunci ' . $k['title'];
$pageKits['all'] = 'Halaman Kunci paket bundling (semua seri)';
foreach ($pageKits as $slug => $label) {
    $pages .= '<details style="margin:0 0 8px"><summary style="cursor:pointer;font-weight:600">' . tu_h($label) . '</summary>'
        . '<textarea readonly id="hk-' . tu_h($slug) . '" style="width:100%;height:120px;font:12px ui-monospace,monospace;margin:8px 0">' . tu_h(tu_key_page_html($slug)) . '</textarea>'
        . '<button type="button" onclick="var t=document.getElementById(\'hk-' . tu_h($slug) . '\');t.select();(navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).then(()=>this.textContent=\'✓ Tersalin\',()=>document.execCommand(\'copy\'))">Salin HTML</button></details>';
}
$rows = '';
foreach ($checks as [$label, $ok]) $rows .= '<tr><td>' . ($ok ? '✅' : '❌') . '</td><td>' . tu_h($label) . '</td></tr>';

$stats = $db->query('SELECT program_code, COUNT(*) n FROM grants WHERE active = 1 GROUP BY program_code')->fetchAll();
$statTxt = $stats ? implode(' · ', array_map(fn($r) => tu_h($r['program_code']) . ': ' . (int)$r['n'], $stats)) : 'belum ada';

$find = tu_email((string)($_GET['cari'] ?? ''));
$found = '';
if ($find !== '') {
    $st = $db->prepare('SELECT * FROM grants WHERE email LIKE ? ORDER BY updated_at DESC LIMIT 50');
    $st->execute(['%' . $find . '%']);
    foreach ($st->fetchAll() as $g) $found .= '<tr><td>' . tu_h($g['email']) . '</td><td>' . tu_h($g['program_code']) . '</td><td>' . ($g['active'] ? 'aktif' : 'dicabut') . '</td><td>' . tu_h($g['source']) . '</td><td>' . date('d/m/Y H:i', (int)$g['updated_at']) . '</td></tr>';
    $found = '<table>' . ($found ?: '<tr><td>Tidak ditemukan.</td></tr>') . '</table>';
}
$logs = '';
foreach ($db->query('SELECT * FROM log ORDER BY id DESC LIMIT 60')->fetchAll() as $l) {
    $logs .= '<tr><td>' . date('d/m H:i:s', (int)$l['t']) . '</td><td>' . tu_h($l['kind']) . '</td><td>' . ($l['ok'] ? '✓' : '✗') . '</td><td>' . tu_h($l['email']) . '</td><td>' . tu_h($l['detail']) . '</td></tr>';
}
$codes = '<select name="code">' . implode('', array_map(fn($k) => '<option>' . tu_h($k['code']) . '</option>', $c['kits'])) . '<option>' . tu_h($c['all_code']) . '</option></select>';
$csrf = '<input type="hidden" name="csrf" value="' . tu_h($_SESSION['csrf']) . '">';

http_response_code(200);
header('Content-Type: text/html; charset=utf-8');
?><!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Admin · Teman Ummi</title>
<style>body{font:15px/1.5 system-ui,sans-serif;color:#3b2f33;background:#fbf6f2;margin:0;padding:20px}main{max-width:980px;margin:auto}section{background:#fff;border-radius:14px;padding:16px 18px;margin:0 0 14px;box-shadow:0 4px 16px rgba(80,40,50,.06)}h1{font:600 24px Georgia,serif}h2{font-size:16px;margin:0 0 10px;color:#a4505f}table{border-collapse:collapse;width:100%;font-size:13px}td{border-bottom:1px solid #f1e6e3;padding:5px 6px;vertical-align:top}code{background:#fcefee;padding:2px 6px;border-radius:6px;word-break:break-all}input,select,button{font:inherit;padding:7px 10px;border:1px solid #e5d6d2;border-radius:8px}button{background:#c46f7e;color:#fff;border:0;cursor:pointer}.msg{background:#e9f6ec;padding:10px 14px;border-radius:10px}</style></head><body><main>
<h1>🛠️ Admin Teman Ummi <small style="font-size:13px"><a href="?keluar=1">keluar</a></small></h1>
<?php if ($msg) echo '<p class="msg">' . tu_h($msg) . '</p>'; ?>
<section><h2>Pemeriksaan</h2><table><?= $rows ?></table></section>
<section><h2>Kunci harian · <?= tu_h(tu_tanggal(time())) ?></h2>
<table><tr><td><b>Seri</b></td><td><b>Hari ini</b></td><td><b>Besok</b></td></tr><?= $keys ?: '<tr><td>Belum ada seri yang terunggah.</td></tr>' ?></table>
<p style="font-size:13px;color:#7a6a6f">Berganti pukul 00.00 WIB. Kunci kemarin masih diterima sampai pukul <?= (int)$c['key_grace_hour'] ?>.00 WIB.
Halaman Kunci di Sebarin menampilkan kunci ini secara otomatis.</p>
<form method="post" onsubmit="return confirm('Ganti SEMUA kunci sekarang? Kunci hari ini langsung tidak berlaku.')"><?= $csrf ?>
Kunci bocor? Ketik <b>GANTI</b>: <input name="yakin" size="8"> <button name="act" value="rotate" style="background:#8a4a4a">Ganti semua kunci</button></form></section>
<section><h2>Halaman Kunci untuk Sebarin</h2>
<p style="font-size:13px;color:#7a6a6f;margin-top:0">Salin HTML di bawah, lalu tempel ke materi HTML produk di member area Sebarin (ganti seluruh isi yang lama).
HTML ini berisi token rahasia server Anda, jadi kunci hanya tampil dari Halaman Kunci ini. Jangan dibagikan di tempat lain.</p>
<?= $pages ?>
<form method="post" onsubmit="return confirm('Ganti token? Halaman Kunci di Sebarin harus ditempel ulang.')"><?= $csrf ?>
Halaman Kunci tersebar di luar Sebarin? Ketik <b>GANTI</b>: <input name="yakin" size="8"> <button name="act" value="token" style="background:#8a4a4a">Ganti token Halaman Kunci</button></form></section>
<details><summary style="cursor:pointer;margin:0 0 12px;color:#a4505f;font-weight:600">Opsional: webhook Sebarin, akses per email, uji email</summary>
<section><h2>Alamat untuk Sebarin</h2>
<p>Webhook (Konfigurasi → Integrasi Webhook):<br><code><?= tu_h(tu_abs('api/webhook.php')) ?></code></p>
<p>Redirect Setelah Bayar / link Member Akses tiap produk:<br><code><?= tu_h(tu_abs('api/login.php')) ?>?token={token}</code></p>
<p>Kode Program Eksternal: <?php foreach ($c['kits'] as $k) echo '<code>' . tu_h($k['code']) . '</code> '; ?> · bundling <code><?= tu_h($c['all_code']) ?></code></p>
<p>Pembeli aktif: <?= $statTxt ?></p></section>
<section><h2>Cari / tambah / cabut akses</h2>
<form method="get" style="margin-bottom:8px"><input name="cari" placeholder="cari email" value="<?= tu_h($find) ?>"> <button>Cari</button></form><?= $found ?>
<form method="post" style="margin-top:10px"><?= $csrf ?><input type="email" name="email" placeholder="email pembeli" required> <?= $codes ?>
<button name="act" value="grant">Tambah akses</button> <button name="act" value="revoke" style="background:#8a4a4a" onclick="return confirm('Cabut akses ini?')">Cabut akses</button></form></section>
<section><h2>Uji kirim email</h2><form method="post"><?= $csrf ?><input type="email" name="email" placeholder="email tujuan" required> <button name="act" value="mail">Kirim email uji</button></form></section>
</details>
<section><h2>Catatan terbaru</h2><table><?= $logs ?: '<tr><td>Belum ada catatan.</td></tr>' ?></table></section>
</main></body></html>
