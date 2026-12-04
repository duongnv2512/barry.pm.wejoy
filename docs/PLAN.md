# Barry PM — Kế hoạch tổng

Web tool quản lý dự án game: theo dõi chỉ số, lên plan/idea, chạy REA (đọc APK → GDD) và gen ảnh.

## 1. Kiến trúc (đã chốt)

```
┌──────────── Cloudflare ────────────┐        ┌──────── Máy local (PC) ────────┐
│  Worker "barry-pm"                 │        │  Agent Runner (Node.js)         │
│   ├─ Static assets: Vue SPA        │◄──────►│   ├─ claude CLI  (phân tích)    │
│   ├─ /api/*  : Hono                │  job   │   ├─ codex CLI   (gen ảnh)      │
│   ├─ D1      : dữ liệu dự án       │ queue  │   ├─ jadx / apktool (REA)       │
│   └─ R2      : GDD, ảnh, asset     │        │   └─ java, adb                  │
│  Cloudflare Access: login email    │        └─────────────────────────────────┘
└────────────────────────────────────┘
```

- **Web**: Vue 3 + Vite + TypeScript, Vue Router, Pinia, Tailwind v4, Reka UI (headless). Design system tự build.
- **API**: Hono trên Cloudflare Workers, D1 (SQLite), R2 (file). Một Worker phục vụ cả SPA và `/api`.
- **Auth**: Cloudflare Access (whitelist email). Agent dùng Access service token.
- **Agent**: Node.js chạy trên máy anh, long-poll job từ API, chạy CLI, đẩy log + kết quả lên.
- **Deploy**: GitHub Actions → `wrangler deploy` khi push `main`.

## 2. Cấu trúc repo

```
apps/web      Vue SPA
apps/api      Hono Worker (+ wrangler.jsonc, migrations D1)
apps/agent    Agent Runner local
packages/shared  Kiểu dữ liệu + hằng số dùng chung
docs/         Plan, wireframe, quyết định
```

## 3. Module chức năng

| # | Module | Nội dung chính |
|---|--------|----------------|
| A | Tổng quan | Danh sách dự án, trạng thái, KPI chính, update mới nhất |
| B | Dự án (chi tiết) | Timeline update, biểu đồ chỉ số, file, GDD liên quan |
| C | Phân tích & Plan | Ghi chú phân tích, idea board, plan theo sprint; AI hỗ trợ qua agent |
| D | GDD / REA | Upload APK → decompile → quét asset + flow code + core logic → GDD draft → chỉnh sửa → gửi dev |
| E | Gen ảnh | Prompt → Codex image gen → thư viện ảnh theo dự án |
| F | Cài đặt | Trạng thái agent; kiểm tra/cài claude, codex, jadx, apktool, java; nút login |

## 4. Mô hình dữ liệu (D1, phác thảo)

`projects` · `project_metrics(project_id, date, key, value)` · `updates` · `ideas` · `plans` · `gdds` · `assets` · `jobs(type, status, payload, result, logs)` · `agents(last_seen, capabilities)`

## 5. Lộ trình

| Phase | Việc | Kết quả |
|-------|------|---------|
| 0 | Setup môi trường, repo, monorepo, Cloudflare | Build + deploy được trang trống |
| 1 | Design system + wireframe | Token, font, dark/light, component chung, layout shell |
| 2 | Module A + B | Xem dự án và chỉ số |
| 3 | Module C | Plan/idea, phân tích |
| 4 | Agent + Module F | Nút cài đặt/login chạy thật |
| 5 | Module D + E | REA → GDD, gen ảnh |
| 6 | Hoàn thiện | Access, CI/CD, backup D1 |

## 6. Quy tắc UI

- Ngôn ngữ: tiếng Việt. Text ngắn, chia block rõ ràng.
- Google Font hỗ trợ tiếng Việt đầy đủ.
- Dark/light theo hệ thống + nút chuyển (lưu lựa chọn).
- Responsive: mobile → desktop.
- Mọi màn hình chỉ dùng component trong design system.

## 7. Câu hỏi mở (hỏi dần)

1. Chỉ số dự án lấy từ đâu: nhập tay, Google Sheets, hay API (Firebase, AppsFlyer, store…)?
2. "Gửi GDD cho dev" qua kênh nào: link web, Google Docs, Slack/Discord?
3. Danh sách email được truy cập web.
4. Pipeline REA hiện tại (prompt, cấu trúc GDD mẫu) để đưa vào agent.
