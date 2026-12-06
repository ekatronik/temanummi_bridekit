<?php
/* Daftar kit Teman Ummi milik pembeli (juga halaman paket bundling: temanummi.my.id/all/) */
declare(strict_types=1);
require __DIR__ . '/_data/lib.php';

$email = tu_ticket_email();
if (!$email) {
    tu_page('Teman Ummi', '<div class="mark">🌸</div><p class="kick">Teman Ummi</p><h1>Kit Teman Ummi</h1>'
        . '<p>Halaman ini khusus pembeli. Masuk dulu, ya.</p>'
        . (tu_cfg('member_url') ? '<a class="btn" href="' . tu_h((string)tu_cfg('member_url')) . '">Masuk lewat member area Sebarin</a><div class="or">atau</div>' : '')
        . tu_email_form(), 401);
}
$list = '';
$owned = 0;
foreach (tu_cfg('kits') as $slug => $k) {
    $has = tu_has_kit($email, $slug);
    $ready = is_file(tu_kit_dir($slug) . '/app.html');
    if ($has && $ready) {
        $owned++;
        $list .= '<a class="btn" href="' . tu_h(tu_url($slug . '/')) . '">' . tu_h($k['title']) . '</a>';
    } elseif ($has) {
        $list .= '<span class="btn ghost" aria-disabled="true">' . tu_h($k['title']) . ' · segera hadir</span>';
    }
}
if ($owned === 1 && !isset($_GET['daftar'])) { // hanya punya satu kit: langsung buka
    foreach (tu_cfg('kits') as $slug => $k) if (tu_has_kit($email, $slug) && is_file(tu_kit_dir($slug) . '/app.html')) tu_redirect(tu_url($slug . '/'));
}
tu_page('Kit saya', '<div class="mark">🌸</div><p class="kick">Teman Ummi</p><h1>Kit milikmu</h1>'
    . ($list ?: '<p>Email <b>' . tu_h($email) . '</b> belum tercatat membeli kit Teman Ummi. Kalau baru saja membayar, tunggu satu menit lalu muat ulang halaman ini.</p>')
    . '<p class="small" style="margin-top:14px">Masuk sebagai ' . tu_h($email) . ' · <a href="' . tu_h(tu_url('masuk.php?keluar=1')) . '">Keluar</a></p>');
