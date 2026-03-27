# 🃏 Flashcard HSK - Backend API

> Backend API service for the Flashcard HSK application, built with **FastAPI**.

---

## 🚀 Local Development (Môi trường Local)

### 1. Khởi tạo môi trường
Kích hoạt môi trường ảo (ví dụ với Conda) và cài đặt các thư viện cần thiết:
```bash
# Kích hoạt conda environment
conda activate nhat

# Cài đặt thư viện
pip install -r requirements.txt
```

### 2. Khởi chạy Server
Bạn có thể chạy server ở chế độ phát triển (tự khởi động lại khi có thay đổi code) bằng `uvicorn` hoặc chạy trực tiếp bằng Python:
```bash
# Ưu tiên: Chạy bằng uvicorn (tự động reload)
uvicorn main:app --reload

# Hoặc chạy bằng file script main
python main.py
```

### 3. Xử lý lỗi trùng Port (Windows)
Nếu bạn không thể chạy vì port `8000` đang bị chiếm dụng, hãy tìm và tắt process đó:
```cmd
# Tìm Process ID (PID) đang chạy trên cổng 8000
netstat -ano | findstr :8000 

# Kill process đó (Thay 6116 bằng PID tìm được ở lệnh trên)
taskkill /F /PID 6116
```

---

## 🐳 Docker Guide (Hướng dẫn dùng Docker)

Việc chạy bằng Docker giúp môi trường luôn đồng nhất, không bị lỗi lặt vặt liên quan đến máy cá nhân.

### 1. Build Image (Đóng gói ứng dụng)
```bash
docker build -t flashcard-backend .
```
> **📌 Giải thích tham số:**
> - `-t`: Gắn tag (tên) cho image. Ở đây tên image là `flashcard-backend`.

### 2. Run Container (Khởi chạy ứng dụng)

**Tùy chọn A: Chế độ Debug (Interactive)**
*Thích hợp khi bạn muốn xem log trực tiếp và tự động dọn dẹp biến mất sau khi tắt.*
```bash
docker run -it --rm -p 8000:8000 --name flashcard-backend flashcard-backend
```
> **📌 Giải thích tham số:**
> - `-it`: Interactive mode (chạy ở terminal hiện tại, cho phép tương tác).
> - `--rm`: Tự động xóa bỏ container ngay khi bạn bấm `Ctrl+C` thoát ra.
> - `-p 8000:8000`: Ánh xạ (Map) port 8000 ở máy tính thật vào port 8000 ở trong Docker.
> - `--name`: Đặt tên cho container.

**Tùy chọn B: Chế độ Background (Daemon)**
*Thích hợp khi muốn ứng dụng chạy ngầm liên tục ở phía sau.*
```bash
docker run -d -p 8000:8000 --name flashcard-backend flashcard-backend
```
> **📌 Giải thích tham số:**
> - `-d`: Detached mode (chạy ngầm). 

### 3. Quản lý Container

**Dừng container đang chạy:**
```bash
docker stop flashcard-backend
```

**Xóa container:**
*(Lưu ý: Bạn phải stop container trước khi xóa, hoặc dùng cờ `-f` để ép buộc xóa).*
```bash
docker rm flashcard-backend

# Hoặc ép xóa ngay cả khi đang chạy:
# docker rm -f flashcard-backend
```