# Vercel セットアップ

Node.js 22、フレームワークは Other を使用します。GitHub リポジトリを Vercel に接続し、プロジェクトの Production に次の環境変数を Secret として登録してからデプロイします。

- `PORTAL_PASSWORD`：共有するパスワード。
- `PORTAL_SIGNING_KEY`：32バイト以上のランダムな文字列。
- `NINJABRAIN_TOOL_ZIP`：配布用ZIPのBase64文字列。ZIPを公開GitHubに置く必要はありません。

別の小さなZIPを追加する場合は、`api/portal.js` の `FILES` にID、表示名、説明、ZIP名と環境変数名を追加します。Vercelの環境変数は全体の容量制限があるので、大きいファイルを追加するときは非公開のオブジェクトストレージを使い、このサイトの認証を通して配布してください。ZIPを静的フォルダや公開URLに置くと保護されません。

依存パッケージ不要。 `npm test` はログイン、ログアウトとダウンロードのアクセス制御を検証します。
