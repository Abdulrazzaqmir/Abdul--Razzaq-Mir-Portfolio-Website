<?php
// Admin Panel server: login, save content, upload images, change password.
session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax', 'secure' => !empty($_SERVER['HTTPS'])]);
session_start();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$root = dirname(__DIR__);
$cfgFile = __DIR__ . '/config.php';
function out($a, $c = 200) { http_response_code($c); echo json_encode($a); exit; }
function saveCfg($f, $c) { file_put_contents($f, '<?php return ' . var_export($c, true) . ';', LOCK_EX); }

// First run: create the default login (admin / Admin@123). Change it from Security in the panel.
if (!file_exists($cfgFile)) {
  saveCfg($cfgFile, ['user' => 'admin', 'hash' => password_hash('Admin@123', PASSWORD_DEFAULT), 'default' => true]);
}
$cfg = include $cfgFile;
$a = $_GET['a'] ?? '';
$in = json_decode(file_get_contents('php://input'), true) ?: [];
$authed = !empty($_SESSION['rz']);

if ($a === 'ping') out(['ok' => 1, 'auth' => $authed, 'csrf' => $authed ? $_SESSION['csrf'] : '', 'default' => !empty($cfg['default'])]);

if ($a === 'login') {
  usleep(500000); // slows down password guessing
  if (hash_equals((string)$cfg['user'], (string)($in['u'] ?? '')) && password_verify((string)($in['p'] ?? ''), $cfg['hash'])) {
    session_regenerate_id(true);
    $_SESSION['rz'] = 1;
    $_SESSION['csrf'] = bin2hex(random_bytes(16));
    out(['ok' => 1, 'csrf' => $_SESSION['csrf'], 'default' => !empty($cfg['default'])]);
  }
  out(['ok' => 0, 'err' => 'Wrong username or password.'], 401);
}

if (!$authed) out(['ok' => 0, 'err' => 'auth'], 401);
if (!hash_equals($_SESSION['csrf'], $_SERVER['HTTP_X_CSRF'] ?? '')) out(['ok' => 0, 'err' => 'Security check failed. Reload the page.'], 403);

if ($a === 'logout') { session_destroy(); out(['ok' => 1]); }

if ($a === 'save') {
  $d = $in['data'] ?? null;
  if (!is_array($d)) out(['ok' => 0, 'err' => 'Bad data.'], 400);
  $allowed = ['text','chips','stats','work','quotes','brands','projects','pricing','awards','about','contact','profile','theme'];
  $d = array_intersect_key($d, array_flip($allowed));
  $json = $d ? json_encode($d, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) : '{}';
  $js = 'window.SITE_OVERRIDE=' . $json . ';';
  if (strlen($js) > 3000000) out(['ok' => 0, 'err' => 'Content too large.'], 400);
  if (!is_dir("$root/data")) @mkdir("$root/data", 0755, true);
  $tmp = "$root/data/site.tmp";
  if (file_put_contents($tmp, $js, LOCK_EX) === false || !rename($tmp, "$root/data/site.js")) out(['ok' => 0, 'err' => 'Could not write data/site.js. Check the data folder is writable.'], 500);
  out(['ok' => 1]);
}

if ($a === 'upload') {
  $f = $_FILES['f'] ?? null;
  if (!$f || $f['error'] !== 0 || $f['size'] > 6 * 1024 * 1024) out(['ok' => 0, 'err' => 'Upload failed or file is over 6 MB.'], 400);
  if (file_get_contents($f['tmp_name'], false, null, 0, 5) === '%PDF-') {
    if (!is_dir("$root/uploads")) @mkdir("$root/uploads", 0755, true);
    $name = 'uploads/cv-' . date('Ymd-His') . '-' . bin2hex(random_bytes(3)) . '.pdf';
    if (!move_uploaded_file($f['tmp_name'], "$root/$name")) out(['ok' => 0, 'err' => 'Could not save the file. Check the uploads folder is writable.'], 500);
    out(['ok' => 1, 'path' => $name]);
  }
  $info = @getimagesize($f['tmp_name']);
  $types = [IMAGETYPE_JPEG => 'jpg', IMAGETYPE_PNG => 'png', IMAGETYPE_WEBP => 'webp', IMAGETYPE_GIF => 'gif'];
  $ext = $types[$info[2] ?? 0] ?? null;
  if (!$ext) out(['ok' => 0, 'err' => 'Only JPG, PNG, WEBP or GIF images are allowed.'], 400);
  if (!is_dir("$root/uploads")) @mkdir("$root/uploads", 0755, true);
  $name = 'uploads/' . date('Ymd-His') . '-' . bin2hex(random_bytes(4)) . '.' . $ext;
  if (!move_uploaded_file($f['tmp_name'], "$root/$name")) out(['ok' => 0, 'err' => 'Could not save the image. Check the uploads folder is writable.'], 500);
  out(['ok' => 1, 'path' => $name]);
}

if ($a === 'passwd') {
  if (!password_verify((string)($in['cur'] ?? ''), $cfg['hash'])) out(['ok' => 0, 'err' => 'Your current password is wrong.'], 400);
  $u = trim((string)($in['u'] ?? ''));
  $p = (string)($in['p'] ?? '');
  if ($u === '' || strlen($p) < 8) out(['ok' => 0, 'err' => 'Use a username and a new password of at least 8 characters.'], 400);
  if ($p === 'Admin@123') out(['ok' => 0, 'err' => 'Please choose a password different from the default one.'], 400);
  saveCfg($cfgFile, ['user' => $u, 'hash' => password_hash($p, PASSWORD_DEFAULT), 'default' => false]);
  out(['ok' => 1]);
}

out(['ok' => 0, 'err' => 'Unknown action.'], 404);
