<?php
/*
 * Teman Ummi · gerbang member untuk e-course di temanummi.my.id (pembelian di sebarin.my.id)
 * ------------------------------------------------------------------------
 * Cara masuk utama: KUNCI HARIAN.
 *   Pembeli melihat "kunci hari ini" di Halaman Kunci (materi HTML di member area Sebarin, yang mengambil
 *   kunci dari api/kunci.php), lalu memasukkannya di halaman kit. Kunci benar → "tiket" (cookie bertanda
 *   tangan) untuk kit itu, berlaku `ticket_days` hari di perangkat tersebut.
 *   Kunci dibuat dari kata Indonesia yang mudah dibaca, berganti tiap hari (WIB), berbeda per kit.
 * Cara lama (opsional, tetap ada): token Averion (api/login.php) & link email (masuk.php, bila email_login = true).
 *
 * Folder _data/ WAJIB tertutup dari luar (lihat _data/.htaccess). Jangan pernah menaruh
 * kunci rahasia di luar config.php, dan jangan menuliskan token/secret ke log.
 */
declare(strict_types=1);

const TU_DATA = __DIR__;
date_default_timezone_set("Asia/Jakarta");

/* ---------------- konfigurasi ---------------- */
function tu_cfg(?string $key = null)
{
    static $c = null;
    if ($c === null) {
        $f = TU_DATA . '/config.php';
        if (!is_file($f)) {
            http_response_code(500);
            header('Content-Type: text/plain; charset=utf-8');
            exit("Konfigurasi belum ada.\nSalin _data/config.sample.php menjadi _data/config.php, lalu isi nilainya.");
        }
        $c = require $f;
        $bp = trim((string)($c['base_path'] ?? '/'), '/');
        $c['base_path'] = $bp === '' ? '/' : '/' . $bp . '/';
        $c['ticket_days'] = max(1, (int)($c['ticket_days'] ?? 7));
        $c['all_code'] = strtoupper($c['all_code'] ?? 'TEMANUMMI_ALL');
        // nilai bawaan untuk config.php versi lama
        $c['key_origins'] ??= ['https://sebarin.my.id'];
        $c['key_grace_hour'] ??= 6;
        $c['email_login'] ??= false;
    }
    return $key === null ? $c : ($c[$key] ?? null);
}

/** Kunci penanda tangan tiket: dibuat otomatis sekali, disimpan di _data/rahasia-tiket.php */
function tu_ticket_secret(): string
{
    $f = TU_DATA . '/rahasia-tiket.php';
    if (!is_file($f)) {
        $s = bin2hex(random_bytes(32));
        if (@file_put_contents($f, "<?php return '" . $s . "';\n", LOCK_EX) === false) {
            tu_fail(500, 'Folder _data tidak bisa ditulis. Atur izin folder _data menjadi 755 (atau 775).');
        }
        @chmod($f, 0600);
    }
    return (string) require $f;
}

/* ---------------- util ---------------- */
function tu_b64u(string $bin): string { return rtrim(strtr(base64_encode($bin), '+/', '-_'), '='); }
function tu_unb64u(string $s): string
{
    $r = base64_decode(strtr($s, '-_', '+/') . str_repeat('=', (4 - strlen($s) % 4) % 4), true);
    return $r === false ? '' : $r;
}
function tu_h(?string $s): string { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
function tu_url(string $path = ''): string { return tu_cfg('base_path') . ltrim($path, '/'); }
function tu_abs(string $path = ''): string { return rtrim((string)tu_cfg('site_url'), '/') . tu_url($path); }
function tu_email(?string $e): string { return strtolower(trim((string)$e)); }
function tu_is_https(): bool
{
    return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https')
        || (($_SERVER['SERVER_PORT'] ?? '') === '443');
}
function tu_ip(): string { return (string)($_SERVER['REMOTE_ADDR'] ?? ''); }
function tu_redirect(string $to): void { header('Location: ' . $to, true, 302); exit; }
function tu_json($data, int $code = 200): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function tu_nocache(): void
{
    header('Cache-Control: private, no-store, max-age=0');
    header('Referrer-Policy: same-origin');
    header('X-Robots-Tag: noindex, nofollow');
    header('X-Content-Type-Options: nosniff');
}

/* ---------------- database (SQLite di _data/) ---------------- */
function tu_db(): PDO
{
    static $db = null;
    if ($db) return $db;
    $db = new PDO('sqlite:' . TU_DATA . '/temanummi.sqlite', null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $db->exec('PRAGMA busy_timeout = 5000');
    $db->exec('CREATE TABLE IF NOT EXISTS grants (
        email TEXT NOT NULL, program_code TEXT NOT NULL, name TEXT, order_id TEXT, source TEXT,
        active INTEGER NOT NULL DEFAULT 1, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL,
        PRIMARY KEY (email, program_code))');
    $db->exec('CREATE TABLE IF NOT EXISTS orders (order_id TEXT PRIMARY KEY, email TEXT, program_code TEXT, status TEXT, received_at INTEGER)');
    $db->exec('CREATE TABLE IF NOT EXISTS used_tokens (hash TEXT PRIMARY KEY, email TEXT, exp INTEGER)');
    $db->exec('CREATE TABLE IF NOT EXISTS login_links (hash TEXT PRIMARY KEY, email TEXT, kit TEXT, exp INTEGER, used_at INTEGER)');
    $db->exec('CREATE TABLE IF NOT EXISTS shares (id TEXT PRIMARY KEY, email TEXT, kit TEXT, book TEXT, kunci TEXT, created_at INTEGER, revoked INTEGER DEFAULT 0)');
    $db->exec('CREATE TABLE IF NOT EXISTS rate (k TEXT, t INTEGER)');
    $db->exec('CREATE TABLE IF NOT EXISTS log (id INTEGER PRIMARY KEY AUTOINCREMENT, t INTEGER, kind TEXT, ok INTEGER, email TEXT, detail TEXT)');
    return $db;
}

function tu_log(string $kind, bool $ok, string $detail, ?string $email = null): void
{
    try {
        $db = tu_db();
        $db->prepare('INSERT INTO log (t, kind, ok, email, detail) VALUES (?,?,?,?,?)')
           ->execute([time(), $kind, $ok ? 1 : 0, $email, mb_substr($detail, 0, 300)]);
        if (random_int(1, 50) === 1) { // bersih-bersih sesekali
            $db->exec('DELETE FROM log WHERE id < (SELECT MAX(id) FROM log) - 2000');
            $db->prepare('DELETE FROM used_tokens WHERE exp < ?')->execute([time() - 86400]);
            $db->prepare('DELETE FROM login_links WHERE exp < ?')->execute([time() - 86400]);
            $db->prepare('DELETE FROM rate WHERE t < ?')->execute([time() - 86400]);
        }
    } catch (Throwable $e) { /* log tidak boleh menggagalkan permintaan */ }
}

/** Sudah mencapai batas? (tidak menambah hitungan) */
function tu_rate_full(string $key, int $max, int $windowSec): bool
{
    $st = tu_db()->prepare('SELECT COUNT(*) FROM rate WHERE k = ? AND t > ?');
    $st->execute([$key, time() - $windowSec]);
    return (int)$st->fetchColumn() >= $max;
}
/** Batasi percobaan: true bila masih boleh. */
function tu_rate_ok(string $key, int $max, int $windowSec): bool
{
    $db = tu_db();
    $st = $db->prepare('SELECT COUNT(*) FROM rate WHERE k = ? AND t > ?');
    $st->execute([$key, time() - $windowSec]);
    if ((int)$st->fetchColumn() >= $max) return false;
    $db->prepare('INSERT INTO rate (k, t) VALUES (?, ?)')->execute([$key, time()]);
    return true;
}

/* ---------------- hak akses ---------------- */
function tu_grant(string $email, string $code, ?string $name, ?string $orderId, string $source): void
{
    $now = time();
    tu_db()->prepare('INSERT INTO grants (email, program_code, name, order_id, source, active, created_at, updated_at)
        VALUES (?,?,?,?,?,1,?,?)
        ON CONFLICT(email, program_code) DO UPDATE SET active = 1, updated_at = excluded.updated_at,
          name = COALESCE(excluded.name, grants.name), order_id = COALESCE(grants.order_id, excluded.order_id)')
        ->execute([tu_email($email), strtoupper($code), $name, $orderId, $source, $now, $now]);
}
function tu_codes(string $email): array
{
    $st = tu_db()->prepare('SELECT program_code FROM grants WHERE email = ? AND active = 1');
    $st->execute([tu_email($email)]);
    return array_map('strtoupper', $st->fetchAll(PDO::FETCH_COLUMN));
}
function tu_known_code(string $code): bool
{
    $code = strtoupper($code);
    if ($code === tu_cfg('all_code')) return true;
    foreach (tu_cfg('kits') as $k) if (strtoupper($k['code']) === $code) return true;
    return false;
}
function tu_kit(string $slug): array
{
    $k = tu_cfg('kits')[$slug] ?? null;
    if (!$k) tu_fail(404, 'Kit tidak ditemukan.');
    return $k + ['slug' => $slug];
}
function tu_kit_by_code(string $code): ?string
{
    foreach (tu_cfg('kits') as $slug => $k) if (strtoupper($k['code']) === strtoupper($code)) return $slug;
    return null;
}
function tu_has_kit(?string $email, string $slug): bool
{
    if (!$email) return false;
    $codes = tu_codes($email);
    return in_array(tu_cfg('all_code'), $codes, true) || in_array(strtoupper(tu_kit($slug)['code']), $codes, true);
}

/* ---------------- tiket (cookie) ---------------- */
// Isi tiket: e = email (bila masuk lewat token/email), k = {slug kit: kedaluwarsa} (bila masuk lewat kunci harian)
const TU_COOKIE = 'tu_tiket';
function tu_ticket(): array
{
    static $t = null;
    if ($t !== null) return $t;
    $t = ['e' => null, 'k' => []];
    $c = (string)($_COOKIE[TU_COOKIE] ?? '');
    if (!preg_match('/^([\w-]+)\.([\w-]+)$/', $c, $m)) return $t;
    $want = tu_b64u(hash_hmac('sha256', $m[1], tu_ticket_secret(), true));
    if (!hash_equals($want, $m[2])) return $t;
    $d = json_decode(tu_unb64u($m[1]), true);
    if (!is_array($d)) return $t;
    $now = time();
    if (!empty($d['e']) && ($d['x'] ?? 0) >= $now) $t['e'] = (string)$d['e'];
    foreach ((array)($d['k'] ?? []) as $slug => $exp) if ((int)$exp >= $now) $t['k'][(string)$slug] = (int)$exp;
    return $t;
}
function tu_ticket_write(array $t): void
{
    $exp = time() + 86400 * tu_cfg('ticket_days');
    $max = max(array_merge([$t['e'] ? $exp : 0], array_values($t['k'])));
    $payload = tu_b64u(json_encode(['e' => $t['e'], 'x' => $t['e'] ? $exp : 0, 'k' => (object)$t['k']]));
    $val = $payload . '.' . tu_b64u(hash_hmac('sha256', $payload, tu_ticket_secret(), true));
    setcookie(TU_COOKIE, $val, ['expires' => $max, 'path' => tu_cfg('base_path'), 'secure' => tu_is_https(), 'httponly' => true, 'samesite' => 'Lax']);
    $_COOKIE[TU_COOKIE] = $val;
}
function tu_ticket_issue(string $email): void
{
    $t = tu_ticket();
    $t['e'] = tu_email($email);
    tu_ticket_write($t);
}
function tu_ticket_add_kit(string $slug): void
{
    $t = tu_ticket();
    $t['k'][$slug] = time() + 86400 * tu_cfg('ticket_days');
    tu_ticket_write($t);
}
function tu_ticket_email(): ?string { return tu_ticket()['e']; }
function tu_ticket_clear(): void
{
    setcookie(TU_COOKIE, '', ['expires' => time() - 3600, 'path' => tu_cfg('base_path'), 'secure' => tu_is_https(), 'httponly' => true, 'samesite' => 'Lax']);
}
/** Apakah perangkat ini boleh membuka kit: lewat kunci harian, atau lewat email pembeli yang tercatat. */
function tu_access(string $slug): bool
{
    $t = tu_ticket();
    return isset($t['k'][$slug]) || tu_has_kit($t['e'], $slug);
}

/* ---------------- kunci harian ---------------- */
/** Rahasia pembuat kunci: dibuat otomatis sekali di _data/rahasia-kunci.php. Ganti = semua kunci berubah. */
function tu_key_secret(bool $renew = false): string
{
    $f = TU_DATA . '/rahasia-kunci.php';
    if ($renew || !is_file($f)) {
        if (@file_put_contents($f, "<?php return '" . bin2hex(random_bytes(32)) . "';\n", LOCK_EX) === false) {
            tu_fail(500, 'Folder _data tidak bisa ditulis. Atur izin folder _data menjadi 755 (atau 775).');
        }
        @chmod($f, 0600);
        if (function_exists('opcache_invalidate')) @opcache_invalidate($f, true);
        if ($renew) return (string)(require $f);
    }
    static $s = null;
    return $s ??= (string)(require $f);
}
function tu_words(): array
{
    static $w = null;
    return $w ??= require TU_DATA . '/kata-kunci.php';
}
/** Kunci untuk kit pada tanggal (Y-m-d, WIB). Contoh: "melatiteduh27" (kata + kata + 2 angka) */
function tu_key_for(string $slug, string $date): string
{
    [$a, $b] = tu_words();
    $h = hash_hmac('sha256', $slug . '|' . $date, tu_key_secret(), true);
    $n = unpack('N2', $h);
    return $a[$n[1] % count($a)] . $b[$n[2] % count($b)] . (10 + ord($h[8]) % 90);
}
function tu_key_norm(string $s): string { return preg_replace('/[^a-z0-9]/', '', strtolower($s)); }
/** Tanggal yang kuncinya masih diterima saat ini: hari ini, ditambah kemarin sampai jam `key_grace_hour` pagi. */
function tu_key_dates(?int $now = null): array
{
    $now ??= time();
    $d = [date('Y-m-d', $now)];
    if ((int)date('G', $now) < (int)(tu_cfg('key_grace_hour') ?? 6)) $d[] = date('Y-m-d', $now - 86400);
    return $d;
}
function tu_key_check(string $slug, string $input, ?int $now = null): bool
{
    $in = tu_key_norm($input);
    if ($in === '') return false;
    foreach (tu_key_dates($now) as $d) if (hash_equals(tu_key_for($slug, $d), $in)) return true;
    return false;
}
/** Token Halaman Kunci: ikut di HTML Halaman Kunci (diambil dari admin.php). Ganti = Halaman Kunci di Sebarin harus ditempel ulang. */
function tu_page_token(bool $renew = false): string
{
    $f = TU_DATA . '/rahasia-halaman.php';
    if ($renew || !is_file($f)) {
        if (@file_put_contents($f, "<?php return '" . tu_b64u(random_bytes(18)) . "';\n", LOCK_EX) === false) {
            tu_fail(500, 'Folder _data tidak bisa ditulis. Atur izin folder _data menjadi 755 (atau 775).');
        }
        @chmod($f, 0600);
        if (function_exists('opcache_invalidate')) @opcache_invalidate($f, true);
    }
    return (string)(require $f);
}
/** HTML Halaman Kunci siap tempel ke materi HTML Sebarin */
function tu_key_page_html(string $kit): string
{
    $titles = ['all' => 'Semua Seri'] + array_map(fn($k) => $k['title'], tu_cfg('kits'));
    $server = rtrim((string)tu_cfg('site_url'), '/');
    return strtr((string)file_get_contents(TU_DATA . '/halaman-kunci.html'), [
        '{{SERVER}}' => $server, '{{KIT}}' => $kit, '{{JUDUL}}' => $titles[$kit] ?? $kit,
        '{{BUKA}}' => $kit === 'all' ? tu_abs('') : tu_abs($kit . '/'), '{{TOKEN}}' => tu_page_token(),
    ]);
}
/** Data kunci hari ini untuk Halaman Kunci. $want = slug kit atau 'all'. null bila kit tidak dikenal. */
function tu_key_payload(string $want): ?array
{
    $kits = tu_cfg('kits');
    $slugs = $want === 'all' ? array_keys($kits) : (isset($kits[$want]) ? [$want] : []);
    if (!$slugs) return null;
    $now = time();
    $out = [];
    foreach ($slugs as $slug) {
        $ready = is_file(tu_kit_dir($slug) . '/app.html');
        $out[] = ['kit' => $slug, 'title' => $kits[$slug]['title'], 'url' => tu_abs($slug . '/'),
            'kunci' => $ready ? tu_key_for($slug, date('Y-m-d', $now)) : null, 'siap' => $ready];
    }
    return ['tanggal' => tu_tanggal($now), 'berganti' => 'pukul 00.00 WIB', 'hari_berlaku' => (int)tu_cfg('ticket_days'), 'kits' => $out];
}
/** Asal (https://host) dari header Referer, atau '' */
function tu_referer_origin(): string
{
    $u = parse_url((string)($_SERVER['HTTP_REFERER'] ?? ''));
    return isset($u['scheme'], $u['host']) ? strtolower($u['scheme'] . '://' . $u['host'] . (isset($u['port']) ? ':' . $u['port'] : '')) : '';
}
function tu_origin_allowed(string $o): bool
{
    $allowed = array_map(fn($x) => rtrim(strtolower((string)$x), '/'), (array)tu_cfg('key_origins'));
    return $o !== '' && in_array(rtrim(strtolower($o), '/'), $allowed, true);
}
function tu_key_reject_log(string $via, string $why): void
{
    if (tu_rate_ok('kunci-api-log:' . $via . $why, 3, 3600)) tu_log('kunci-api', false, "$via ditolak: $why");
}

function tu_tanggal(int $t): string
{
    $hari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    $bln = [1 => 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    return $hari[(int)date('w', $t)] . ', ' . (int)date('j', $t) . ' ' . $bln[(int)date('n', $t)] . ' ' . date('Y', $t);
}

/* ---------------- JWT HS256 dari Averion ---------------- */
/** Kembalikan klaim, atau lempar Exception berisi alasan (tanpa menyebut isi token). */
function tu_jwt_verify(string $token, string $secret): array
{
    if ($secret === '') throw new Exception('redirect_secret belum diisi di config.php');
    $p = explode('.', $token);
    if (count($p) !== 3) throw new Exception('format token salah');
    $hdr = json_decode(tu_unb64u($p[0]), true);
    if (!is_array($hdr) || ($hdr['alg'] ?? '') !== 'HS256') throw new Exception('algoritma token bukan HS256');
    $want = tu_b64u(hash_hmac('sha256', $p[0] . '.' . $p[1], $secret, true));
    if (!hash_equals($want, $p[2])) throw new Exception('tanda tangan token tidak cocok');
    $cl = json_decode(tu_unb64u($p[1]), true);
    if (!is_array($cl)) throw new Exception('isi token rusak');
    if (!isset($cl['exp']) || (int)$cl['exp'] < time() - 30) throw new Exception('token kedaluwarsa');
    if (isset($cl['iat']) && (int)$cl['iat'] > time() + 60) throw new Exception('waktu token tidak wajar');
    if (empty($cl['sub']) || !filter_var($cl['sub'], FILTER_VALIDATE_EMAIL)) throw new Exception('email di token tidak sah');
    return $cl;
}

/* ---------------- email ---------------- */
function tu_send_mail(string $to, string $subject, string $html, string $text): bool
{
    $m = tu_cfg('mail') ?: [];
    $from = $m['from'] ?? ('noreply@' . parse_url((string)tu_cfg('site_url'), PHP_URL_HOST));
    $fromName = $m['from_name'] ?? 'Teman Ummi';
    $mode = $m['mode'] ?? 'smtp';
    $boundary = 'tu' . bin2hex(random_bytes(8));
    $subj = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $headers = [
        'From: =?UTF-8?B?' . base64_encode($fromName) . "?= <$from>",
        'MIME-Version: 1.0',
        "Content-Type: multipart/alternative; boundary=\"$boundary\"",
    ];
    $body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($text))
        . "--$boundary\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($html)) . "--$boundary--\r\n";

    if ($mode === 'log') { // untuk uji coba: simpan ke _data/surat-uji.log, tidak benar-benar dikirim
        file_put_contents(TU_DATA . '/surat-uji.log', "TO: $to\nSUBJECT: $subject\n$text\n-----\n", FILE_APPEND | LOCK_EX);
        return true;
    }
    if ($mode === 'mail' || empty($m['host'])) {
        return @mail($to, $subj, $body, implode("\r\n", $headers), '-f' . $from);
    }
    // SMTP sederhana (SSL 465 atau STARTTLS 587) dengan AUTH LOGIN
    $secure = $m['secure'] ?? 'ssl';
    $port = (int)($m['port'] ?? ($secure === 'ssl' ? 465 : 587));
    $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $fp = @stream_socket_client(($secure === 'ssl' ? 'ssl://' : 'tcp://') . $m['host'] . ':' . $port, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) { tu_log('email', false, "SMTP gagal terhubung: $errstr"); return false; }
    stream_set_timeout($fp, 15);
    $read = function () use ($fp) { $out = ''; while (($l = fgets($fp, 515)) !== false) { $out .= $l; if (isset($l[3]) && $l[3] === ' ') break; } return $out; };
    $cmd = function (string $c, array $ok) use ($fp, $read) { fwrite($fp, $c . "\r\n"); $r = $read(); if (!in_array((int)substr($r, 0, 3), $ok, true)) throw new Exception(trim(substr($r, 0, 120))); return $r; };
    try {
        $read();
        $host = parse_url((string)tu_cfg('site_url'), PHP_URL_HOST) ?: 'localhost';
        $cmd("EHLO $host", [250]);
        if ($secure === 'tls') {
            $cmd('STARTTLS', [220]);
            if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) throw new Exception('STARTTLS gagal');
            $cmd("EHLO $host", [250]);
        }
        $cmd('AUTH LOGIN', [334]);
        $cmd(base64_encode((string)($m['user'] ?? $from)), [334]);
        $cmd(base64_encode((string)($m['pass'] ?? '')), [235]);
        $cmd("MAIL FROM:<$from>", [250]);
        $cmd("RCPT TO:<$to>", [250, 251]);
        $cmd('DATA', [354]);
        $msg = "To: <$to>\r\nSubject: $subj\r\nDate: " . date('r') . "\r\nMessage-ID: <" . bin2hex(random_bytes(12)) . "@$host>\r\n"
            . implode("\r\n", $headers) . "\r\n\r\n" . $body;
        $msg = preg_replace('/^\./m', '..', $msg);
        $cmd($msg . "\r\n.", [250]);
        $cmd('QUIT', [221]);
        fclose($fp);
        return true;
    } catch (Throwable $e) {
        tu_log('email', false, 'SMTP: ' . $e->getMessage());
        @fclose($fp);
        return false;
    }
}

/* ---------------- tampilan halaman gerbang ---------------- */
function tu_page(string $title, string $body, int $code = 200): void
{
    http_response_code($code);
    tu_nocache();
    header('Content-Type: text/html; charset=utf-8');
    echo '<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        . '<meta name="robots" content="noindex"><title>' . tu_h($title) . ' · Teman Ummi</title><style>'
        . ':root{--ink:#3b2f33;--soft:#6f5f64;--rose:#c46f7e;--rosed:#a4505f;--blush:#fcefee;--line:#efe3df}'
        . '*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fbf6f2;font:16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);padding:20px}'
        . '.card{background:#fff;max-width:440px;width:100%;border-radius:18px;padding:30px 26px;box-shadow:0 8px 30px rgba(80,40,50,.08);text-align:center}'
        . '.mark{font-size:38px;margin-bottom:6px}.kick{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--rosed);font-weight:700;margin:0}'
        . 'h1{font:600 26px/1.2 Georgia,serif;margin:6px 0 10px}p{color:var(--soft);margin:0 0 14px}'
        . '.btn{display:block;width:100%;background:var(--rose);color:#fff;border:0;border-radius:12px;padding:13px 16px;font-size:16px;font-weight:700;text-decoration:none;cursor:pointer;margin:6px 0}'
        . '.btn.ghost{background:#fff;color:var(--rosed);border:1.5px solid var(--rose)}'
        . 'input[type=email]{width:100%;padding:13px 14px;border:1.5px solid var(--line);border-radius:12px;font-size:16px;margin:4px 0 6px}'
        . '.or{display:flex;align-items:center;gap:10px;color:#a99;font-size:13px;margin:18px 0 12px}.or:before,.or:after{content:"";flex:1;height:1px;background:var(--line)}'
        . '.note{background:var(--blush);border-radius:12px;padding:12px 14px;font-size:14px;color:var(--soft);margin:12px 0 0;text-align:left}'
        . '.small{font-size:13px;color:#a99}a{color:var(--rosed)}'
        . 'input.key{width:100%;padding:14px;border:1.5px solid var(--line);border-radius:12px;font-size:20px;text-align:center;letter-spacing:.06em;margin:4px 0 6px;text-transform:lowercase}'
        . '.err{color:#b23b3b;font-size:14px;margin:4px 0 8px}'
        . '</style></head><body><main class="card">' . $body . '</main></body></html>';
    exit;
}
function tu_fail(int $code, string $msg): void
{
    tu_page('Ada kendala', '<div class="mark">🌿</div><h1>Ada kendala kecil</h1><p>' . tu_h($msg) . '</p>', $code);
}

/** Formulir masuk lewat email (hanya bila email_login = true di config.php) */
function tu_email_form(string $kit = '', string $email = ''): string
{
    if (!tu_cfg('email_login')) return '';
    return '<form method="post" action="' . tu_h(tu_url('masuk.php')) . '">'
        . '<input type="hidden" name="ke" value="' . tu_h($kit) . '">'
        . '<input type="email" name="email" required placeholder="email yang dipakai saat membeli" value="' . tu_h($email) . '" autocomplete="email">'
        . '<button class="btn ghost" type="submit">Kirim link masuk ke email</button></form>';
}

/** Halaman "Masukkan kunci" untuk kit tertentu */
function tu_gate(array $kit, string $err = '', int $code = 401): void
{
    $member = (string)tu_cfg('member_url');
    $days = (int)tu_cfg('ticket_days');
    $email = tu_email_form($kit['slug']);
    tu_page($kit['title'], '<div class="mark">🔑</div><p class="kick">Teman Ummi</p><h1>' . tu_h($kit['title']) . '</h1>'
        . '<p>Masukkan <b>kunci hari ini</b> untuk membuka ' . tu_h($kit['title']) . '.</p>'
        . '<form method="post" action="' . tu_h(tu_url($kit['slug'] . '/')) . '" autocomplete="off">'
        . '<input class="key" name="kunci" required placeholder="kunci hari ini" autocapitalize="none" autocorrect="off" spellcheck="false" autofocus>'
        . ($err ? '<p class="err">' . tu_h($err) . '</p>' : '')
        . '<button class="btn" type="submit">Buka ' . tu_h($kit['title']) . '</button></form>'
        . '<div class="note"><b>Di mana kuncinya?</b><br>Login ke member area Sebarin, buka produk ' . tu_h($kit['title'])
        . ', lalu lihat <b>Halaman Kunci</b>. Kunci berganti setiap hari pukul 00.00 WIB. Setelah terbuka, perangkat ini tetap masuk selama ' . $days . ' hari.</div>'
        . ($member ? '<a class="btn ghost" style="margin-top:14px" href="' . tu_h($member) . '">Lihat kunci di member area Sebarin</a>' : '')
        . ($email ? '<div class="or">atau</div>' . $email : '')
        . '<p class="small" style="margin-top:14px"><a href="' . tu_h(tu_url('')) . '">← Semua seri Teman Ummi</a></p>', $code);
}

/* ---------------- menyajikan e-course & bonus ---------------- */
function tu_kit_dir(string $slug): string { return TU_DATA . '/' . basename($slug); }
function tu_manifest(string $slug): array
{
    $f = tu_kit_dir($slug) . '/manifest.json';
    return is_file($f) ? (json_decode((string)file_get_contents($f), true) ?: []) : [];
}

/** Sisipkan pengaturan server ke HTML e-course sebelum <script> pertama */
function tu_inject(string $html, array $vars): string
{
    $js = '<script>' . implode('', array_map(
        fn($k, $v) => 'window.' . $k . '=' . json_encode($v, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) . ';',
        array_keys($vars), $vars)) . '</script>';
    $i = stripos($html, '<script');
    return $i === false ? $html . $js : substr($html, 0, $i) . $js . substr($html, $i);
}

function tu_serve_kit(string $slug): void
{
    $kit = tu_kit($slug);
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && isset($_POST['kunci'])) {
        // hanya percobaan SALAH yang dihitung: 20 per jam per alamat IP
        if (tu_rate_full('kunci:' . tu_ip(), 20, 3600)) {
            tu_log('kunci', false, "$slug: terlalu banyak percobaan salah dari " . tu_ip());
            tu_gate($kit, 'Terlalu banyak percobaan yang salah. Coba lagi satu jam lagi.', 429);
        }
        if (!tu_key_check($slug, (string)$_POST['kunci'])) {
            tu_rate_ok('kunci:' . tu_ip(), PHP_INT_MAX, 3600);
            tu_log('kunci', false, "$slug: kunci salah");
            tu_gate($kit, 'Kunci belum cocok. Pastikan itu kunci HARI INI dari Halaman Kunci ' . $kit['title'] . '.');
        }
        tu_ticket_add_kit($slug);
        tu_log('kunci', true, "$slug: terbuka");
        tu_redirect(tu_url($slug . '/'));
    }
    if (!tu_access($slug)) tu_gate($kit);
    $email = tu_ticket_email();
    $f = tu_kit_dir($slug) . '/app.html';
    if (!is_file($f)) tu_fail(503, 'Isi ' . $kit['title'] . ' belum diunggah ke server.');
    $base = tu_url($slug . '/');
    tu_nocache();
    header('Content-Type: text/html; charset=utf-8');
    echo tu_inject((string)file_get_contents($f), ['TU_SERVER' => [
        'bonus' => $base . 'bonus.php?f=',
        'share' => $base . 'share.php',
        'minibook' => $base . '{book}.php', // halaman minibook: <slug>/<book>.php
        'keluar' => tu_url('masuk.php?keluar=1'),
        'home' => tu_url(''),
    ]]);
    exit;
}

function tu_stream_pdf(string $slug, string $file): void
{
    $path = tu_kit_dir($slug) . '/bonus/' . $file;
    if (!is_file($path)) tu_fail(404, 'File bonus belum tersedia.');
    tu_nocache();
    header('Content-Type: application/pdf');
    header('Content-Length: ' . filesize($path));
    header('Content-Disposition: inline; filename="' . $file . '"');
    readfile($path);
    exit;
}

function tu_serve_bonus(string $slug): void
{
    $kit = tu_kit($slug);
    if (!tu_access($slug)) tu_gate($kit);
    $email = tu_ticket_email();
    $file = basename((string)($_GET['f'] ?? ''));
    $man = tu_manifest($slug)['bonus'] ?? [];
    if (!isset($man[$file])) tu_fail(404, 'File bonus tidak ditemukan.');
    tu_log('bonus', true, $file, $email);
    tu_stream_pdf($slug, $file);
}

/** Pembeli membuat link minibook untuk pasangan/keluarga (dipanggil dari tombol Kirim) */
function tu_share(string $slug): void
{
    if (!tu_access($slug)) tu_json(['error' => 'Sesi masuk sudah habis. Muat ulang halaman, lalu masukkan kunci lagi.'], 401);
    $email = tu_ticket_email();
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') tu_json(['error' => 'metode salah'], 405);
    $in = json_decode((string)file_get_contents('php://input'), true) ?: [];
    $kunci = (string)($in['kunci'] ?? '');
    $book = (string)($in['book'] ?? '');
    if (!preg_match('/^[\w-]{8,40}\.[\w-]{16,40}$/', $kunci) || !isset((tu_manifest($slug)['books'] ?? [])[$book])) {
        tu_json(['error' => 'data tidak lengkap'], 400);
    }
    if (!tu_rate_ok('share:' . ($email ?: tu_ip()), 120, 3600)) tu_json(['error' => 'Terlalu sering. Coba lagi sebentar lagi.'], 429);
    $id = tu_b64u(random_bytes(12));
    tu_db()->prepare('INSERT INTO shares (id, email, kit, book, kunci, created_at) VALUES (?,?,?,?,?,?)')
        ->execute([$id, $email, $slug, $book, $kunci, time()]);
    tu_log('share', true, "$slug/$book", $email);
    tu_json(['s' => $id]);
}

/** Penerima membuka minibook lewat link dari pembeli. Bonus minibook juga lewat sini (&f=). */
function tu_minibook(string $slug, string $book): void
{
    $kit = tu_kit($slug);
    $id = (string)($_GET['s'] ?? '');
    $st = tu_db()->prepare('SELECT * FROM shares WHERE id = ? AND kit = ? AND book = ?');
    $st->execute([$id, $slug, $book]);
    $sh = $st->fetch();
    $bad = '<div class="mark">📘</div><p class="kick">Teman Ummi</p><h1>Tautan tidak berlaku</h1>'
        . '<p>Tautan minibook ini tidak lengkap atau sudah tidak berlaku. Minta orang yang mengirimnya mengirim ulang tautannya dari halaman ' . tu_h($kit['title']) . ', ya.</p>';
    // Tautan berlaku setahun sejak dibuat (bisa dicabut dari database: shares.revoked = 1)
    if (!$sh || $sh['revoked'] || $sh['created_at'] < time() - 366 * 86400) tu_page('Minibook', $bad, 404);

    if (isset($_GET['f'])) { // unduh bonus milik minibook
        $file = basename((string)$_GET['f']);
        $man = tu_manifest($slug)['bonus'] ?? [];
        if (!in_array($book, $man[$file] ?? [], true)) tu_fail(404, 'File bonus tidak ditemukan.');
        tu_stream_pdf($slug, $file);
    }
    if (!hash_equals((string)$sh['kunci'], (string)($_GET['kunci'] ?? ''))) tu_page('Minibook', $bad, 404);

    $f = tu_kit_dir($slug) . '/minibook-' . basename($book) . '.html';
    if (!is_file($f)) tu_fail(503, 'Minibook belum diunggah ke server.');
    tu_nocache();
    header('Content-Type: text/html; charset=utf-8');
    echo tu_inject((string)file_get_contents($f), [
        'BOOK_FORCE_MODE' => $book,
        'TU_SERVER' => ['bonus' => tu_url($slug . '/' . basename($book) . '.php') . '?s=' . rawurlencode($id) . '&f='],
    ]);
    exit;
}
