# Slack リンクをブラウザで開く（Chrome 拡張）

`https://<workspace>.slack.com/archives/...` のリンクを、デスクトップアプリを呼ぶ中継ページ（「Slack を立ち上げています…」）を読み込む前に、Slack 自身の「このリンクをブラウザで開く」と同じ URL（`/messages/...?skip_today=1`）へ書き換える。Claude Code やブラウザで Slack のリンクを踏んだとき、Slack アプリに飛ばされず、そのタブでメッセージが開く。

`https://slack.com/shortcuts/...`（ワークフローを起動するリンク）も、中継ページの「このリンクをブラウザで開く」先（`https://app.slack.com/client/.../workflows/...`）で開く。

## 仕組み

- `rules.json` … declarativeNetRequest でメインフレームの `/archives/` を `/messages/` にリダイレクトする（ページ読み込み前に効く）
- `redirect.js` … ルールが効かず中継ページが読み込まれたときの保険。`document_start` で読み込みを止めて同じ URL へ移る
- `shortcuts.js` … `/shortcuts/` の中継ページを `document_start` で止め、同じページを取り直して「ブラウザで開く」先の URL を取り出し、そこへ移る。取り出せなかったときは1回だけ普通に読み込み直す
- 権限は `https://*.slack.com/*` だけ。`shortcuts.js` が読むのは中継ページの HTML の中の URL だけ

## インストール（新しい Mac）

1. clone する

   ```bash
   gh repo clone woopsdez/slack-links-in-browser ~/Code/slack-links-in-browser
   ```

   `gh` が未設定なら `git clone git@github.com:woopsdez/slack-links-in-browser.git ~/Code/slack-links-in-browser`

2. Chrome で **Slack を使うプロファイル**を開き、アドレスバーに `chrome://extensions` → 右上「デベロッパーモード」を ON
3. 「パッケージ化されていない拡張機能を読み込む」→ `~/Code/slack-links-in-browser` を選ぶ

パッケージ化されていない拡張は Chrome 同期で配布されないので、プロファイルごと・Mac ごとにこの手順で読み込む。

## 更新

```bash
git -C ~/Code/slack-links-in-browser pull
```

その後 `chrome://extensions` でこの拡張の「↻」（再読み込み）を押す。
