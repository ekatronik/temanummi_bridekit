<?php
/*
 * Kunci hari ini dalam bentuk BINGKAI (iframe) untuk Halaman Kunci di member area Sebarin.
 *   <iframe src="https://temanummi.my.id/api/kunci-bingkai.php?kit=bridekit">
 * Dipakai karena Sebarin melarang skrip menghubungi domain lain (CSP connect-src 'self').
 * Pengaman:
 *   - Content-Security-Policy frame-ancestors: browser HANYA mau menampilkan bingkai ini di dalam halaman
 *     yang alamatnya ada di key_origins (mis. sebarin.my.id). Situs lain tidak bisa memasangnya.
 *   - Dibuka langsung di browser (bukan sebagai bingkai) → ditolak.
 */
declare(strict_types=1);
require __DIR__ . '/../_data/lib.php';

$origins = array_values(array_filter((array)tu_cfg('key_origins'), fn($o) => $o !== 'null'));
header('Content-Security-Policy: frame-ancestors ' . (implode(' ', $origins) ?: "'none'"));
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
header('Referrer-Policy: no-referrer');
header('Content-Type: text/html; charset=utf-8');

$dest = (string)($_SERVER['HTTP_SEC_FETCH_DEST'] ?? '');
$ref = tu_referer_origin();
$why = '';
if ($dest !== '' && $dest !== 'iframe' && $dest !== 'frame') $why = 'dibuka langsung, bukan sebagai bingkai';
elseif ($ref !== '' && !tu_origin_allowed($ref)) $why = "dipasang di $ref (tambahkan ke key_origins bila ini Sebarin)";
$data = $why ? null : tu_key_payload((string)($_GET['kit'] ?? ''));
if ($why) tu_key_reject_log('bingkai', $why);
elseif (!$data) $why = 'kit tidak dikenal';
if (!$why && !tu_rate_ok('kunci-api:' . tu_ip(), 120, 3600)) $why = 'terlalu sering, coba beberapa menit lagi';
?><!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<style>
:root{--rose:#c46f7e;--rosed:#a4505f;--ink:#3b2f33;--soft:#6f5f64}
*{box-sizing:border-box}html,body{margin:0;background:transparent}
body{font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);text-align:center;padding:2px}
.date{color:var(--soft);margin:0 0 14px;font-size:15px}
.kit{border:1.5px dashed var(--rose);border-radius:16px;padding:16px 14px;margin:0 0 12px;background:#fdf6f5}
.kit h3{margin:0 0 6px;font-size:15px;color:var(--rosed)}
.key{font:700 clamp(24px,7vw,34px)/1.2 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.04em;word-break:break-all;margin:2px 0 12px;user-select:all;-webkit-user-select:all}
.row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.btn{display:inline-block;border:0;border-radius:12px;padding:11px 16px;font:700 15px system-ui,sans-serif;cursor:pointer;text-decoration:none;background:var(--rose);color:#fff}
.btn.ghost{background:#fff;color:var(--rosed);border:1.5px solid var(--rose)}
.soon{color:var(--soft);font-style:italic;margin:4px 0}
.err{color:#a33;background:#fdeeee;border-radius:12px;padding:14px;margin:0}
</style></head><body>
<?php if ($why): ?>
<p class="err">Kunci hanya bisa dilihat dari Halaman Kunci di member area Sebarin.<br><small>(<?= tu_h($why) ?>)</small></p>
<?php else: ?>
<p class="date">Kunci untuk <?= tu_h($data['tanggal']) ?></p>
<?php foreach ($data['kits'] as $k): ?>
<div class="kit"><?php if (count($data['kits']) > 1) echo '<h3>' . tu_h($k['title']) . '</h3>'; ?>
<?php if ($k['siap']): ?>
  <div class="key"><?= tu_h($k['kunci']) ?></div>
  <div class="row"><button type="button" class="btn ghost" data-k="<?= tu_h($k['kunci']) ?>">Salin kunci</button>
  <a class="btn" href="<?= tu_h($k['url']) ?>" target="_blank" rel="noopener">Buka <?= tu_h($k['title']) ?> →</a></div>
<?php else: ?><p class="soon">Segera hadir</p><?php endif; ?>
</div>
<?php endforeach; endif; ?>
<script>
(function () {
  function fallback(text) { window.prompt("Salin kunci ini:", text); }
  Array.prototype.forEach.call(document.querySelectorAll("button[data-k]"), function (b) {
    b.onclick = function () {
      var k = b.getAttribute("data-k");
      function done() { var t = b.textContent; b.textContent = "✓ Tersalin"; setTimeout(function () { b.textContent = t; }, 1800); }
      try { if (navigator.clipboard) { navigator.clipboard.writeText(k).then(done, function () { fallback(k); }); return; } } catch (e) {}
      fallback(k);
    };
  });
  function size() { try { parent.postMessage({ tuKunci: <?= $why ? '"gagal"' : '"siap"' ?>, h: Math.ceil(document.body.getBoundingClientRect().height) + 6 }, "*"); } catch (e) {} }
  size(); window.addEventListener("load", size); window.addEventListener("resize", size);
})();
</script>
</body></html>
