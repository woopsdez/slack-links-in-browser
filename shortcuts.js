// slack.com/shortcuts/...（ワークフローを起動するリンク）用。
// このリンクは中継ページ（「〜を立ち上げています」）を経てデスクトップアプリを呼ぶ。
// 中継ページの HTML には「このリンクをブラウザで開く」先（https://app.slack.com/client/...）が
// 入っているので、中継ページのスクリプトが slack:// を呼ぶ前に読み込みを止め、
// 同じページを取り直してその URL を取り出し、そこへ移る。
// 取り出せなかったときは、1回だけ普通に読み込み直して Slack の画面に任せる。
(async () => {
  const guardKey = "slib-shortcuts-fallback:" + location.pathname;
  try {
    if (sessionStorage.getItem(guardKey)) {
      sessionStorage.removeItem(guardKey);
      return; // 前回取り出せなかったので、今回は何もしない
    }
  } catch (_) {}

  window.stop();
  try {
    const res = await fetch(location.href, { credentials: "include" });
    const html = await res.text();
    const m = html.match(/https:(?:\\?\/){2}app\.slack\.com(?:\\?\/)client(?:\\?\/)[^"'&<\s\\]*(?:\\\/[^"'&<\s\\]*)*/);
    if (m) {
      location.replace(m[0].replace(/\\\//g, "/"));
      return;
    }
  } catch (_) {}

  try { sessionStorage.setItem(guardKey, "1"); } catch (_) {}
  location.reload();
})();
