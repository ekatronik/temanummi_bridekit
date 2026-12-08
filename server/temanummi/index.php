<?php
/* Halaman depan temanummi.my.id: 4 seri Teman Ummi, tombol AKSES (ke e-book) dan CARI TAU (ke sales page) */
declare(strict_types=1);
require __DIR__ . '/_data/lib.php';

$defaults = [
    'bridekit'     => ['emoji' => '💍', 'tone' => '#c46f7e', 'desc' => 'Panduan menuju akad: menata niat, bicara sebelum menikah, sehat berdua, biaya, KUA, sampai hari H.'],
    'momtobekit'   => ['emoji' => '🤰', 'tone' => '#8e6c9f', 'desc' => 'Teman perjalanan kehamilan, dari garis dua sampai hari persalinan.'],
    'mombabykit'   => ['emoji' => '👶', 'tone' => '#8e6c9f', 'desc' => 'Menemani Bunda dari 40 hari pertama sampai si kecil 3 tahun: menyusui, tidur, MPASI, tumbuh kembang.'],
    'smartkidskit' => ['emoji' => '🧒', 'tone' => '#3e8a84', 'desc' => 'Menemani Ayah Bunda mendampingi ananda usia 4–10 tahun: karakter, emosi, belajar, gawai, peran Ayah, dan bullying.'],
];
$cards = '';
foreach (tu_cfg('kits') as $slug => $k) {
    $k += $defaults[$slug] ?? ['emoji' => '🌸', 'tone' => '#c46f7e', 'desc' => ''];
    $ready = is_file(tu_kit_dir($slug) . '/app.html');
    $sales = trim((string)($k['sales_url'] ?? ''));
    $open = $ready && tu_access($slug);
    $cards .= '<article class="kit' . ($ready ? '' : ' soon') . '" style="--tone:' . tu_h($k['tone']) . '">'
        . '<div class="ic" aria-hidden="true">' . $k['emoji'] . '</div>'
        . '<h2>' . tu_h($k['title']) . '</h2>'
        . '<p>' . tu_h($k['desc']) . '</p>'
        . ($open ? '<p class="on">✓ Sudah terbuka di perangkat ini</p>' : '')
        . '<div class="acts">'
        . ($ready ? '<a class="b solid" href="' . tu_h(tu_url($slug . '/')) . '">AKSES</a>' : '<span class="b solid off">SEGERA HADIR</span>')
        . ($sales !== '' ? '<a class="b line" href="' . tu_h($sales) . '">CARI TAU</a>' : '<span class="b line off">CARI TAU</span>')
        . '</div></article>';
}
tu_nocache();
header('Content-Type: text/html; charset=utf-8');
?><!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Teman Ummi · Teman setia setiap babak keluarga</title>
<meta name="description" content="Seri e-book Teman Ummi: Bride Kit, Mom To Be Kit, Mom &amp; Baby Kit, dan Smart Kids Kit.">
<style>
:root{--ink:#3b2f33;--soft:#6f5f64;--bg:#fbf6f2;--line:#efe3df}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
header{text-align:center;padding:56px 20px 22px;background:radial-gradient(1200px 380px at 50% -40px,#f6dfe0 0,transparent 70%)}
.logo{font-size:44px;line-height:1}
.kick{margin:10px 0 2px;font-size:12px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:#a4505f}
h1{font:600 clamp(30px,6vw,46px)/1.12 Georgia,"Times New Roman",serif;margin:4px 0 12px}
.lead{max-width:620px;margin:0 auto;color:var(--soft);font-size:17px}
main{max-width:1120px;margin:0 auto;padding:18px 18px 40px;display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.kit{background:#fff;border-radius:20px;padding:26px 22px 22px;box-shadow:0 10px 30px rgba(80,40,50,.07);border-top:5px solid var(--tone);display:flex;flex-direction:column}
.kit .ic{width:58px;height:58px;border-radius:16px;display:grid;place-items:center;font-size:30px;background:color-mix(in srgb,var(--tone) 14%,#fff)}
.kit h2{font:600 24px/1.2 Georgia,serif;margin:16px 0 8px}
.kit p{color:var(--soft);margin:0 0 14px;flex:1}
.kit p.on{flex:0;color:#2f7a4f;font-size:14px;font-weight:600}
.acts{display:grid;gap:9px}
.b{display:block;text-align:center;padding:12px 14px;border-radius:12px;font-weight:800;letter-spacing:.08em;font-size:14px;text-decoration:none}
.b.solid{background:var(--tone);color:#fff}
.b.line{border:1.6px solid var(--tone);color:var(--tone);background:#fff}
.b.off{opacity:.45;cursor:default}
.kit.soon .ic{filter:grayscale(.3)}
.how{max-width:860px;margin:0 auto 40px;padding:0 18px}
.how div{background:#fff;border-radius:18px;padding:20px 22px;box-shadow:0 8px 24px rgba(80,40,50,.05)}
.how h3{margin:0 0 8px;font:600 20px Georgia,serif}
.how ol{margin:0;padding-left:20px;color:var(--soft)}
footer{text-align:center;color:#a99;font-size:13px;padding:0 20px 40px}
</style>
</head>
<body>
<header>
  <div class="logo">🌸</div>
  <p class="kick">Teman Ummi</p>
  <h1>Teman setia setiap babak keluarga</h1>
  <p class="lead">Panduan hangat dan berdasar sumber terpercaya, dari menuju akad, masa kehamilan, tahun pertama si kecil, sampai menemani anak bertumbuh.</p>
</header>
<main><?= $cards ?></main>
<section class="how"><div>
  <h3>Sudah membeli? Begini cara membukanya</h3>
  <ol>
    <li>Login ke member area <b>Sebarin</b>, lalu buka produk yang kamu beli.</li>
    <li>Di <b>Halaman Kunci</b>, salin <b>kunci hari ini</b>.</li>
    <li>Kembali ke sini, klik <b>AKSES</b>, lalu tempel kuncinya.</li>
    <li>Perangkatmu tetap terbuka selama <?= (int)tu_cfg('ticket_days') ?> hari. Setelah itu, ambil kunci baru dengan cara yang sama.</li>
  </ol>
</div></section>
<footer>© <?= date('Y') ?> Teman Ummi</footer>
</body>
</html>
