# Design system — Barry PM

Xem trực tiếp: route `/design`. Nguồn token: `apps/web/src/style.css`.

## Nguyên tắc

- Phẳng, dày thông tin, chia block bằng border thay vì shadow. Shadow chỉ dùng cho lớp nổi (menu, dialog, tooltip).
- Mỗi khu vực chỉ có một nút primary.
- Chữ tiếng Việt, ngắn, viết hoa đầu câu; nút ghi rõ hành động ("Lưu thay đổi", không ghi "OK").
- Màu theo vai trò (`bg-surface`, `text-fg-muted`…); không dùng mã hex trong component.
- Điểm nhận diện: **Phase track** vòng đời game. Các phần khác giữ yên tĩnh.

## Token

| Nhóm | Sáng | Tối | Dùng cho |
|------|------|-----|----------|
| `bg` | `#F4F6F8` | `#131722` | Nền app |
| `surface` | `#FFFFFF` | `#1A1F2C` | Panel, ô nhập |
| `fg` | `#1A1F2C` | `#E8EBF1` | Chữ chính |
| `primary` | `#0F766E` | `#2FB3A6` | Hành động, focus |
| `accent` | `#D97706` | `#F0A23B` | Cần chú ý, bị chặn |
| `success / danger / info` | — | — | Trạng thái, luôn kèm chữ hoặc icon |

- Font: **Be Vietnam Pro** 400/500/600/700 (Google Fonts). Số dùng class `tabular`.
- Cỡ chữ: 12 · 13 · 14 (nội dung) · 16 · 20 · 24 (KPI) · 32.
- Bo góc: `rounded-control` 6px · `rounded-panel` 10px · `rounded-dialog` 14px.
- Breakpoint: mobile < 640 · `sm` 640 · `md` 768 · `lg` 1024 (hiện sidebar) · `xl` 1280.
- Thiết bị cảm ứng: mọi control cao tối thiểu 44px (`pointer-coarse:`).

## Theme

`useTheme()` có 3 chế độ: theo hệ thống, sáng, tối. Lưu trong `localStorage.barry-theme`. Script trong `index.html` gắn class `dark` trước lần vẽ đầu để không bị chớp sáng.

## Component (`apps/web/src/components/ui`)

| Component | Ghi chú |
|-----------|---------|
| `UiButton` | `primary · secondary · ghost · danger`, `sm · md · lg`, `loading`, `as` (RouterLink) |
| `UiIconButton` | Bắt buộc `label` (aria-label + tooltip) |
| `UiBadge` | `neutral · primary · success · warning · danger · info`, `dot` |
| `UiPanel` | Khối chuẩn: `title`, `description`, slot `actions` |
| `UiStat` | KPI; `goodWhen` quyết định màu tăng/giảm |
| `UiPhaseTrack` | Vòng đời game, `blocked`, `compact` |
| `UiProgress` | Tiến độ job; bỏ `value` để chạy không xác định |
| `UiField` + `UiInput` | Nhãn luôn hiện, lỗi ngay dưới ô; `multiline` cho textarea |
| `UiSelect`, `UiSwitch`, `UiTabs` | Reka UI, hỗ trợ bàn phím |
| `UiDialog` | Bottom sheet trên mobile, giữa màn hình trên desktop |
| `UiMenu` | Dropdown; `danger`, `checked`, `separatorBefore` |
| `UiTooltip`, `UiEmpty`, `UiSkeleton` | — |

Layout: `AppShell` (sidebar từ `lg`, drawer trên mobile), `SideNav`, `ThemeToggle`, danh sách menu ở `layout/nav.ts`.
