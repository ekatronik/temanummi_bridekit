<?php
/*
 * Cadangan: kunci hari ini sebagai GAMBAR (SVG), bila Sebarin juga melarang bingkai (iframe).
 *   <img src="https://temanummi.my.id/api/kunci-gambar.php?kit=bridekit">
 * Hanya dilayani bila browser memintanya sebagai gambar, dari halaman yang alamatnya ada di key_origins
 * (header Referer) atau, bila Referer tidak dikirim, yang membawa token Halaman Kunci (&tk=…).
 */
declare(strict_types=1);
require __DIR__ . '/../_data/lib.php';

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
header('Content-Type: image/svg+xml; charset=utf-8');
$dest = (string)($_SERVER['HTTP_SEC_FETCH_DEST'] ?? '');
$ref = tu_referer_origin();
$tokOk = hash_equals(tu_page_token(), (string)($_GET['tk'] ?? ''));
$why = '';
// Harus diminta SEBAGAI GAMBAR (link yang dibuka langsung di browser ditolak), dan dari Halaman Kunci:
// dikenali dari alamat asal (Referer) atau, bila Sebarin tidak mengirim Referer, dari token Halaman Kunci.
if ($dest !== '' && $dest !== 'image') $why = 'dibuka langsung, bukan sebagai gambar';
elseif ($ref !== '' && !tu_origin_allowed($ref)) $why = "dipasang di $ref";
elseif ($ref === '' && !$tokOk) $why = 'tanpa Referer & token Halaman Kunci salah/lama (tempel ulang HTML dari admin.php)';
$data = $why ? null : tu_key_payload((string)($_GET['kit'] ?? ''));
if ($why) tu_key_reject_log('gambar', $why);
if (!$why && !$data) $why = 'kit tidak dikenal';

$lines = [];
if ($why) {
    $lines[] = ['Kunci hanya tampil di member area Sebarin', 18, '#a33', 'normal'];
} else {
    $lines[] = ['Kunci untuk ' . $data['tanggal'], 16, '#6f5f64', 'normal'];
    foreach ($data['kits'] as $k) {
        if (count($data['kits']) > 1) $lines[] = [$k['title'], 15, '#a4505f', 'bold'];
        $lines[] = [$k['siap'] ? $k['kunci'] : 'Segera hadir', $k['siap'] ? 34 : 16, '#3b2f33', $k['siap'] ? 'bold' : 'normal'];
    }
}
$y = 8; $svg = '';
foreach ($lines as [$t, $fs, $col, $w]) {
    $y += (int)($fs * 1.5);
    $font = $fs >= 30 ? 'ui-monospace,Menlo,Consolas,monospace' : 'system-ui,Segoe UI,Roboto,sans-serif';
    $svg .= '<text x="260" y="' . $y . '" text-anchor="middle" font-family="' . $font . '" font-size="' . $fs . '" font-weight="' . $w . '" fill="' . $col . '">' . tu_h($t) . '</text>';
}
$h = $y + 16;
echo '<svg xmlns="http://www.w3.org/2000/svg" width="520" height="' . $h . '" viewBox="0 0 520 ' . $h . '">'
    . '<rect x="1" y="1" width="518" height="' . ($h - 2) . '" rx="16" fill="#fdf6f5" stroke="#c46f7e" stroke-dasharray="6 5" stroke-width="1.5"/>'
    . $svg . '</svg>';
