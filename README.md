# 🧠 Flashcard HSK OpenAI

Chào mừng bạn đến với dự án **Flashcard HSK OpenAI** - Nền tảng học Từ Vựng Tiếng Trung thông minh, siêu cấp và mượt mà, sử dụng thiết kế UI hiện đại và tích hợp sâu công nghệ Trí tuệ Nhân tạo (AI).

Dự án này là một Fullstack Application, chia tách rõ ràng 2 phần: **Frontend** (Giao diện hiển thị) và **Backend** (Xử lý dữ liệu & AI).

---

## 🌟 Chức năng Cốt lõi & Điểm nhấn
1. **Lật thẻ mượt mà (Flip Card)**: Trải nghiệm học và rèn luyện trí nhớ thông qua việc lật Chữ Hán -> Pinyin và Nghĩa. Giao diện trực quan tích hợp hoạt ảnh 3D, hỗ trợ "Trộn thẻ" (Shuffle) chống học vẹt.
2. **AI Sinh Chuyên Đề (Topic Generator)**: Nhập một chủ đề hoặc ngữ cảnh nào đó (VD "Giao tiếp công sở", "Du lịch") và mức độ HSK, AI sẽ tự động trả về bộ từ ngữ thiết thực và cập nhật nhất.
3. **AI Tự động điền (AI Autofill)**: Gõ mỗi chữ Hán, AI sẽ đút sẵn Phiên âm và giải nghĩa Tiếng Việt (hoặc Tiếng Anh) vào các ô trống còn lại cho bạn.
4. **Kiến trúc Hiện đại**: Backend chạy Dockerize, tốc độ phản hồi cực nhanh thông qua kiến trúc FastAPI. Giao diện thiết kế gọn nhẹ, Responsive thông qua Tailwind v4. 

---

## 📂 Cấu trúc Dự án
Dự án bao gồm hai thư mục cực kỳ độc lập:

### 1. 🖥 Frontend (`/frontend`)
Được xây dựng trên nền tảng **React.js + Vite** siêu tốc độ. Bạn xem chi tiết các công nghệ sử dụng, cách build và cơ chế chạy của UI tại:
👉 [Tìm hiểu chi tiết Frontend Desktop App](frontend/README.md)

### 2. ⚙️ Backend (`/backend`)
Được xây dựng bởi framework **FastAPI** mạnh mẽ của Python. Tận dụng OpenAPI để thực hiện các call AI. Hỗ trợ chạy nguyên bản hoặc thông qua container Docker. Phục vụ toàn bộ dữ liệu cho Frontend gọi mượt mà.
👉 [Tìm hiểu chi tiết Backend API server](backend/README.md)

### 3. 🤖 AI Dịch thuật (`/gpt_translate_cn_vn`)
Bộ script Python giúp tiền xử lý, gọi LLM dịch hàng loạt toàn bộ từ vựng HSK sang Tiếng Việt siêu chuẩn xác với cơ chế auto-resume. Phục vụ việc chuẩn bị Data JSON đầu vào.
👉 [Tìm hiểu chi tiết Công cụ Dịch thuật](gpt_translate_cn_vn/README.md)

---

## 🚀 Hướng dẩn Khởi chạy toàn dự án (Quick Start)

Để hệ thống hoạt động đầy đủ tính năng, bạn cần khởi chạy **cả Backend và Frontend**.

### Bước 1: Mở Backend (Server AI & Database của bạn)
Mở một cửa sổ Terminal mới và chạy lệnh (chúng tôi khuyên dùng cấu hình **Docker** cho tiện lợi):
```bash
cd backend

# Chạy bằng docker daemon (Chạy ngầm trên cổng 8000)
docker build -t flashcard-backend .
docker run -d -p 8000:8000 --name flashcard-backend flashcard-backend
```
*(Hãy đảm bảo cổng `8000` của bạn không bị ứng dụng khác chiếm đóng, và bạn có setup đủ OpenAPI keys trong `backend/.env`)*

### Bước 2: Mở Frontend (Giao diện hiển thị)
Bật một cửa sổ Terminal khác ra, di chuyển vào folder frontend và tiến hành install:
```bash
cd frontend

# Cài đặt thư viện Node 
npm install

# Khởi chạy giao diện phát triển
npm run dev
```

Bây giờ bạn mở trình duyệt theo đường link Terminal (Thường là `http://localhost:5173`) và "thực hành" tiếng Trung thôi nào! Xin chúc bạn học tiếng Trung vui vẻ và thuận lợi! 🎉
