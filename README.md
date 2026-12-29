# Mầm Tư Duy — MVP Rèn luyện tư duy cho trẻ 3–10 tuổi

Ứng dụng web ưu tiên điện thoại (PWA-ready) giúp cha mẹ dễ dàng tổ chức các hoạt động rèn luyện tư duy cho con ngay tại nhà mà không cần chuyên môn giáo dục. Trọng tâm nội dung MVP: **nhóm tuổi 6–8**, kiến trúc dữ liệu sẵn sàng mở rộng lên **3–10 tuổi**.

## 1. Tính năng chính đã triển khai

- **Tài khoản cha mẹ & hồ sơ trẻ**: Đăng ký/đăng nhập (băm mật khẩu `scrypt`, cookie `HttpOnly` `SameSite=Lax`), cách ly dữ liệu tuyệt đối giữa các tài khoản, tạo/sửa/xóa/xuất JSON hồ sơ trẻ.
- **Ngân hàng bài tập có cấu trúc**:
  `Năng lực → Dạng trò chơi → Mẫu gốc → Bài tập cụ thể → Biến thể → Cấp độ → Lịch luyện tập`
  - **3 nhóm năng lực**: Quy luật (`pattern`), Phân loại (`classification`), Suy luận (`reasoning`).
  - **18 dạng trò chơi** (6 dạng/nhóm) với **18 engine tương tác trực quan** riêng biệt.
  - **36 mẫu gốc** (2 mẫu/dạng) làm nền tảng mở rộng lên 100 bài/dạng.
  - **90 bài tập đã kiểm duyệt** (5 bài/dạng) + **180 biến thể** bối cảnh (tổng 270 tình huống).
  - Đầy đủ 15 trường chuẩn + câu hỏi diễn đạt lại, câu hỏi "Vì sao?", thử thách sáng tạo và gợi ý đồ vật gia đình/vận động.
- **Trải nghiệm 12 bước đồng hành**:
  Hướng dẫn cha mẹ → Chọn bài gốc / biến thể → Trẻ chơi trực quan → Gợi ý 3 mức & diễn đạt lại → Giải thích / tự tạo thử thách → Cha mẹ ghi nhận (mức hỗ trợ, cách giải thích, sẵn sàng vận dụng, cảm xúc, tiêu chí quan sát) → Lưu lịch sử → Đề xuất bài mới vận dụng hoặc ôn nhẹ lại.
- **Chống mất dữ liệu khi tải lại / mất mạng**: Lưu nháp phiên đang chơi trong `sessionStorage` + đồng bộ máy chủ, xếp hàng chờ đồng bộ kết quả (`localStorage`) khi ngoại tuyến và tự động gửi lại khi có mạng, có Service Worker cache app shell.
- **Quản trị nội dung (`/admin`)**: Chỉ mở cho tài khoản `admin`. Hỗ trợ xem tiến độ tới mục tiêu 100 bài/dạng, quản lý mẫu gốc, lọc/tìm/sửa bài tập (tự nâng phiên bản & lưu snapshot lịch sử), duyệt/ngừng dùng, xuất JSON và nhập JSON hàng loạt ở trạng thái **`pending_review`** (không tự xuất bản nội dung chưa duyệt).

## 2. Kiến trúc & Công nghệ

- **Zero external paid services / zero runtime npm dependencies**:
  - **Backend**: Node.js (>= 22.5, kiểm thử trên Node 24.16) với `node:http`, `node:crypto`, `node:sqlite` (`DatabaseSync`).
  - **Database**: SQLite file cục bộ tại `data/mam_tu_duy.sqlite` (tự tạo bảng, khóa ngoại, WAL mode, idempotent seeding không ghi đè dữ liệu người dùng).
  - **Frontend**: SPA vanilla ES Modules, CSS design system ưu tiên điện thoại, đồ họa SVG/emoji nội tuyến không phụ thuộc mạng ngoài, PWA manifest + Service Worker.
  - **Testing**: `node --test` (unit + content validation + API integration tests).

## 3. Cách chạy ứng dụng

```bash
# 1. Kiểm tra tính toàn vẹn của ngân hàng 90 bài tập & 180 biến thể
npm run validate:content

# 2. Chạy ứng dụng (tự khởi tạo SQLite và nạp ngân hàng bài tập lần đầu)
npm start
# Mở trình duyệt: http://127.0.0.1:3000

# 3. (Tuỳ chọn) Tạo sẵn tài khoản demo để thử nghiệm nhanh cả vai trò cha mẹ & admin
npm run seed:demo
# - Tài khoản cha mẹ: giadinh@mamtuduy.local / MamTuDuy@2026 (có sẵn hồ sơ Bé Sóc)
# - Tài khoản admin kiểm duyệt: admin@mamtuduy.local / Admin@2026

# 4. Nâng quyền admin cho một tài khoản đã đăng ký
npm run make-admin -- email@cua-ban.com admin

# 5. Chạy bộ kiểm thử tự động
npm test
```

## 4. Biến môi trường tùy chọn

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `PORT` | `3000` | Cổng HTTP server |
| `HOST` | `127.0.0.1` | Địa chỉ lắng nghe |
| `DB_PATH` | `data/mam_tu_duy.sqlite` | Đường dẫn file SQLite |
| `ADMIN_EMAILS` | `` | Danh sách email (ngăn cách dấu phẩy) tự được cấp quyền `admin` khi đăng ký |
| `COOKIE_SECURE` | `false` | Đặt `true` khi chạy sau HTTPS |

## 5. An toàn & Quyền riêng tư

- Chỉ cha mẹ quản lý tài khoản; trẻ không tự tạo tài khoản.
- Không có chatbot AI trò chuyện tự do với trẻ.
- Không yêu cầu quyền camera, microphone hoặc vị trí.
- Mọi truy vấn hồ sơ trẻ và lịch sử hoạt động đều kiểm tra `parent_id`.
- Cha mẹ có thể xuất bản sao JSON hoặc xóa hồ sơ & dữ liệu bất cứ lúc nào.
- Không gắn nhãn trẻ "thông minh / kém thông minh", không tuyên bố tăng IQ, không tạo cơ chế áp lực hay gây nghiện.

## Triển khai Vercel + Supabase

1. Supabase: tạo project, bấm **Connect**, chép chuỗi **Transaction pooler** (cổng 6543), thay mật khẩu vào.
2. Trên máy (Node 22): `npm install`, rồi `DATABASE_URL="<chuỗi>" npm run setup:db` (tạo bảng, bật RLS, nạp bài).
3. Vercel → Settings → Environment Variables: thêm `DATABASE_URL` (và `ADMIN_EMAILS` nếu cần). Root Directory trỏ vào thư mục chứa `vercel.json`. Deploy lại.
4. Mở `/api/health`: thấy `"ok":true` và `"approvedExercises":90` là được.

Không có `DATABASE_URL` thì `npm start` chạy bằng PGlite trong bộ nhớ (tắt là mất dữ liệu). Không cần khóa anon hay service_role.
