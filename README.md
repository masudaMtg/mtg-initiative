# イニシアチブ・トラッカー

Magic: The Gathering の「地下街」ダンジョンを管理するイニシアチブ・トラッカー。

## 起動
```sh
npm install
npm run dev   # → http://localhost:3000
```

## 公開
- https://masuda-mtg.com/initiative/ （Cloudflare Workers。`wrangler.toml`）
- masuda-mtg.com/* は jacerun の Worker が受け持っているが、`/initiative*` はこちらの route の方が細かいので優先される（phrasebook と同じ仕組み。jacerun 側の変更は不要）。

デプロイ手順：
```sh
npm run build          # dist/initiative/ に出力（vite.config.ts の base / outDir で設定済み）
npx wrangler login      # 初回だけ
npx wrangler deploy
```

「イニシアチブ」はファンコンテンツ・ポリシーに沿った非公式のファンコンテンツです。ウィザーズ社の認可/許諾は得ていません。題材の一部に、ウィザーズ・オブ・ザ・コースト社の財産を含んでいます。©Wizards of the Coast LLC.
