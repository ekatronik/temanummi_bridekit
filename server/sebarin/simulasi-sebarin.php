<?php
// UJI LOKAL SAJA: meniru halaman member Sebarin. CSP sama dengan Sebarin (connect-src 'self' …),
// materi HTML ditampilkan di dalam iframe srcdoc. ?blokir=bingkai → frame-src 'self' (uji cadangan gambar).
$f = basename($_GET['f'] ?? 'kunci-bridekit.html');
$csp = "connect-src 'self' https://www.facebook.com https://connect.facebook.net https://analytics.tiktok.com";
if (isset($_GET['blokir'])) $csp .= "; frame-src 'self'";
header('Referrer-Policy: no-referrer'); // Sebarin tampaknya tidak mengirim Referer
header('Content-Security-Policy: ' . $csp);
?><!doctype html><html><head><meta charset="utf-8"><title>Simulasi Sebarin</title></head>
<body style="background:#eef1f6;font-family:sans-serif"><p>Bride Kit (temanummi)</p>
<iframe id="materi" style="width:100%;height:1100px;border:0" srcdoc="<?= htmlspecialchars(file_get_contents(__DIR__ . '/' . $f)) ?>"></iframe>
</body></html>
