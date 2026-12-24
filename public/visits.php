<?php
// WYL visitor counter. The total is kept in visits-data.php next to this file.
// Keep that file when you re-upload the site, or the count restarts at 1,000.
header('Content-Type: application/json');
header('Cache-Control: no-store');

$file   = __DIR__ . '/visits-data.php';
$guard  = "<?php exit; ?>\n";   // stops anyone reading the file in a browser
$cookie = 'wyl_visitor';
$agent  = $_SERVER['HTTP_USER_AGENT'] ?? '';
$isNew  = !isset($_COOKIE[$cookie]) && !preg_match('/bot|crawl|spider|preview/i', $agent);

$fp = @fopen($file, 'c+');
if (!$fp || !flock($fp, LOCK_EX)) {
    http_response_code(500);
    exit(json_encode(['error' => 'Counter storage is not writable']));
}

$saved = str_replace($guard, '', stream_get_contents($fp));
// 999 so that the very first visitor sees 1,000.
$count = ctype_digit(trim($saved)) ? (int) trim($saved) : 999;

if ($isNew || $count < 1000) {
    $count++;
    rewind($fp);
    ftruncate($fp, 0);
    fwrite($fp, $guard . $count);
    fflush($fp);
    $https = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
    setcookie($cookie, '1', [
        'expires' => time() + 31536000, 'path' => '/',
        'secure' => $https, 'httponly' => true, 'samesite' => 'Lax',
    ]);
}

flock($fp, LOCK_UN);
fclose($fp);
echo json_encode(['count' => $count]);