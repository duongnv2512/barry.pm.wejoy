# Barry PM — quy tắc cho Claude

Plan: `docs/PLAN.md` · Design system: `docs/DESIGN-SYSTEM.md` (xem trực tiếp ở route `/design`).

## Chia việc: Claude code, Codex gen ảnh

- Mọi ảnh raster (icon, minh hoạ, banner, ảnh trạng thái trống, asset game) đều do **Codex** tạo, qua script:
  ```bash
  npm run gen:image -- "<mô tả ảnh, tiếng Anh hoặc Việt>" <ten-file>.png [--ref anh-mau.png] [--dir thu-muc] [--raw]
  ```
- Không tự vẽ SVG minh hoạ hay dùng ảnh stock thay cho việc gen. Icon giao diện vẫn dùng `lucide-vue-next`.
- Ảnh mặc định lưu ở `apps/web/public/generated/`, dùng trong code bằng `` `${import.meta.env.BASE_URL}generated/<file>` ``.
- Mỗi lần gen được ghi vào `manifest.json` cùng thư mục. Muốn gen lại hay làm biến thể thì lấy prompt cũ từ đó, thêm `--ref` ảnh cũ.
- Mỗi lần gen trừ vào hạn mức Codex của người dùng: chỉ gen khi thật sự cần, không gen hàng loạt khi chưa được đồng ý.
- Script tự thêm style chung theo design system (flat, teal + amber, không chữ trong ảnh). Dùng `--raw` khi cần style khác (ví dụ asset game theo art style của dự án).

## Code

- Monorepo npm workspaces: `apps/web` (Vue 3 + Tailwind v4 + Reka UI), `apps/api` (Hono + D1), `apps/agent`, `packages/shared`.
- UI: chỉ dùng token và component trong `apps/web/src/components/ui`. Text tiếng Việt, ngắn, chia block.
- Trước khi báo xong: `npm run typecheck` và `npm run build` phải sạch.
- Commit/push chỉ khi người dùng đồng ý.
