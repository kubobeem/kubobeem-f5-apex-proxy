# kubobeem-f5-apex-proxy

`kubobeem.f5.si/*` → `www.kubobeem.f5.si` へ中継する Cloudflare Worker。

Pages へのカスタムドメイン追加が f5.si で 400 invalid TLD になるため、apex を直接 Pages に繋げず Worker で中継している。

中継時に HTML から `<script>` を全部除去する。Cloudflare の JS Detections が差し込む challenge-platform スクリプト（`__CF$cv$params` / `jsd/main.js`）を消すため。配信するページ自体に script はない。

デプロイ：`wrangler deploy`（Workers Scripts 編集権限のあるトークンが必要）
