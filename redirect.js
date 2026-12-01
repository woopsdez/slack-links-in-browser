// rules.json のリダイレクトが効かずに中継ページ（「〜を立ち上げています」）が
// 読み込まれた場合の保険。中継ページのスクリプトが slack:// を呼ぶ前に読み込みを止め、
// Slack 自身の「このリンクをブラウザで開く」と同じ URL（/messages/...?skip_today=1）へ移る。
// 読むのは URL だけで、ページの中身には触れない。
if (location.pathname.startsWith("/archives/")) {
  const url = new URL(location.href);
  url.pathname = url.pathname.replace(/^\/archives\//, "/messages/");
  url.searchParams.set("skip_today", "1");
  window.stop();
  location.replace(url.href);
}
