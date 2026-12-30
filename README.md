```txt
npm install
npm run dev
```

```txt
npm run deploy
```

Workerの設定（`cloudflare.config.ts`）から型を作り直す:

```txt
npm run cf-typegen
```

Pass the `CloudflareBindings` as generics when instantiation `Hono`:

```ts
// src/index.ts
const app = new Hono<{ Bindings: CloudflareBindings }>()
```
