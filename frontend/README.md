# 🃏 Flashcard HSK - Frontend Application

> Giao diện người dùng cho ứng dụng học từ vựng tiếng Trung Flashcard HSK. Cung cấp trải nghiệm học tập hiện đại, mượt mà và trực quan, được tăng cường bởi AI.

---

## 🛠 Công nghệ sử dụng
- **React (v18)**: Thư viện cốt lõi phát triển giao diện (UI Framework).
- **Vite (v5)**: Dev server và build tool siêu tốc, cho trải nghiệm phát triển tối ưu.
- **Tailwind CSS (v4)**: Utility-first CSS framework giúp thiết kế giao diện (UI) hiện đại, full responsive và hỗ trợ dark/light/modern aesthetics.
- **Axios**: Quản lý các lệnh gọi HTTP sang Backend API (giao tiếp với AI).
- **Lucide React**: Thư viện Icon động gọn nhẹ và sắc nét.

---

## 📖 Cơ chế và Chức năng chính

Ứng dụng cung cấp 2 không gian trải nghiệm (Views) chính: **Không gian Học tập (Study View)** và **Không gian Quản trị (Manager View)**.

### 1. Không gian Học tập (Study View)
Đây là màn hình mặc định nơi người dùng tương tác trực tiếp với các Thẻ từ (Flashcards):
- **Cơ chế Lật bài (Card Flip)**: Giao diện thẻ bài đa chiều. Mặt trước chỉ hiển thị *Chữ Hán (Hanzi)* để rèn luyện trí nhớ. Click chuột vào thẻ để quay lật thẻ sang mặt sau xem *Phiên âm (Pinyin)* và *Nghĩa (Meaning)*. Đi kèm hiệu ứng 3D mượt mà.
- **Hệ thống Điều hướng (Controls)**: Cho phép chuyển "Thẻ tiếp theo" (Next) hoặc quay lại "Thẻ trước đó" (Prev).
- **Trộn thẻ thuật toán bộ nhớ (Shuffle)**: Trộn ngẫu nhiên câu hỏi (Shuffle) để tăng cường quá trình ghi nhớ, ngăn chặn việc 'học vẹt' theo thứ tự vị trí thẻ.

### 2. Không gian Quản trị Thẻ (Manager View)
Nơi người dùng toàn quyền kiểm soát thiết kế bộ bài học cho riêng mình, tích hợp sâu với mô hình AI Backend:

#### A. AI Tạo Chuyên đề (Topic Generator)
- **Cơ chế**: Người dùng nhập tên một Chủ đề bất kỳ (VD: *"Công nghệ blockchain"*, *"Mua sắm"*) và chọn độ khó HSK (HSK1 - HSK6).
- **Thực thi**: Frontend gọi API `generateCards` lên tới Backend. Trí tuệ nhân tạo sẽ sinh ra nhóm từ vựng cực kỳ bám sát chuyên đề. Sau trả về, Frontend sẽ ngẫu nhiên bốc ra 5 thẻ chất lượng nhất tự động thêm vào bộ bài học.

#### B. Thêm thẻ thủ công qua "Điền tự động với AI" (AI Autofill)
- **Cơ chế**: Vấn đề lớn nhất của học ngoại ngữ là tự tra cứu quá phiền. Ở đây người dùng chỉ cần nhập *Chữ Hán* vào ô trống "Từ vựng".
- **Thực thi**: Bấm nút "Điền tự động", Frontend kết nối API `autofillCard`. AI của Backend sẽ tra cứu chính xác chữ Hán đó, trả thẳng về *Pinyin* và *Giải nghĩa* điền vào Form ngay lập tức. Cực kỳ tối ưu thời gian. 

#### C. Quản lý Danh sách (Card List)
- Hiển thị danh sách tất cả các thẻ đang tồn tại trong "Bộ nhớ đệm" (state `cards`). Chức năng xoá trực tiếp (Delete card) để gỡ bỏ những thẻ không mong muốn.

---

## 🚀 Hướng dẫn Cài đặt & Khởi chạy (Local)

### Bước 1: Cài đặt dependencies
Yêu cầu hệ thống đã cài đặt `Node.js` (Nên dùng bản LTS 18+). Mở terminal tại thư mục `frontend/` và chạy:
```bash
# Tải và cài đặt toàn bộ thư viện
npm install
```

### Bước 2: Run Development Server
```bash
# Bật server phát triển bằng Vite
npm run dev
```
> **📌 Lưu ý:** Vite server mặc định sẽ chạy ở `http://localhost:5173`. Frontend đã được cấu hình CORS tương thích trực tiếp với Backend chạy ở cổng `8000`.

### Bước 3: Build Production (Dành cho việc Triển khai)
Khi bạn cần đóng gói mang lên server thật:
```bash
# Đóng gói và nén tất cả file tĩnh vào folder /dist
npm run build

# Chạy thử bản Build ra để test dưới local
npm run preview
```

> **⚠️ Quan trọng:** Để toàn bộ tính năng liên quan đến Trí Tuệ Nhân Tạo (Tự động điền, Sinh chuyên đề) hoạt động, bạn bắt buộc phải khởi chạy Server Backend ở cổng 8000 và đã config OpenAPI key. Vui lòng tham khảo tài liệu `backend/README.md`.
