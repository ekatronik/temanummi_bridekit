<?php
// UJI LOKAL SAJA: meniru halaman member Sebarin. CSP sama dengan Sebarin (connect-src 'self' …),
// materi HTML ditampilkan di dalam iframe srcdoc. ?blokir=bingkai → frame-src 'self' (uji cadangan gambar), ?polos → tanpa Referer sama sekali.
$f = basename($_GET['f'] ?? 'kunci-bridekit.html');
$csp = "connect-src 'self' https://www.facebook.com https://connect.facebook.net https://analytics.tiktok.com";
if (isset($_GET['blokir'])) $csp .= "; frame-src 'self'";
header('Referrer-Policy: no-referrer'); // Sebarin tampaknya tidak mengirim Referer
$html = file_get_contents(__DIR__ . '/' . $f);
// ?polos → buang referrerpolicy dari materi: meniru Sebarin asli yang tetap tidak mengirim Referer sama sekali
if (isset($_GET['polos'])) $html = preg_replace('/\s+referrerpolicy="[^"]*"/', '', $html);
header('Content-Security-Policy: ' . $csp);
?><!doctype html><html><head><meta charset="utf-8"><title>Simulasi Sebarin</title></head>
<body style="background:#eef1f6;font-family:sans-serif"><p>Bride Kit (temanummi)</p>
<iframe id="materi" style="width:100%;height:1100px;border:0" srcdoc="<?= htmlspecialchars($html) ?>"></iframe>
</body></html>
