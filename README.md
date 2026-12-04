# Barry PM

Web tool quản lý dự án game: chỉ số, plan/idea, REA → GDD, gen ảnh.

Plan chi tiết: [docs/PLAN.md](docs/PLAN.md)

## Cấu trúc

| Thư mục | Vai trò |
|---------|---------|
| `apps/web` | Vue 3 + Vite + Tailwind v4 + Reka UI |
| `apps/api` | Hono trên Cloudflare Workers (phục vụ cả SPA) |
| `apps/agent` | Agent Runner chạy trên máy local (claude, codex, jadx…) |
| `packages/shared` | Kiểu dữ liệu dùng chung |

## Chạy local

```bash
npm install
npm run build          # build SPA vào apps/web/dist
npm run dev:api        # Worker tại http://127.0.0.1:8787
npm run dev:web        # Vite tại http://localhost:5173 (proxy /api → 8787)
npm run doctor         # kiểm tra công cụ REA / gen ảnh trên máy
```

## Deploy

Push lên `main` → GitHub Actions chạy `npm run deploy`.
Cần secret `CLOUDFLARE_API_TOKEN` và `CLOUDFLARE_ACCOUNT_ID` trong repo.
