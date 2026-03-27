# 🤖 Công cụ Dịch thuật HSK tự động (GPT Translate)

> Thư mục này chứa bộ công cụ viết bằng Python (Script `build-hsk.py`) để dịch tự động toàn bộ dataset từ Tiếng Trung (Hán tự) sang Tiếng Việt bằng cách gọi trực tiếp hệ thống AI (LLM) thông qua Codex CLI.

## ✨ Điểm nổi bật
- **Batching & Resume-safe**: Dịch theo từng batch nhỏ (vd: 30-100 từ/batch). Có khả năng lưu tạm và *resume* (tiếp tục) từ file output nếu tiến trình bị treo hoặc lỗi mạng mà không phải dịch lại từ đầu.
- **Tự động Parse/Retry Output**: Yêu cầu AI chỉ trả về một cấu trúc định dạng JSON cứng. Nếu trả về sai định dạng, cấu trúc hỏng hoặc thiếu thông tin, công cụ sẽ tự động `retry` sinh lại kết quả.
- **Tiêu chuẩn hoá Nghĩa Tiếng Việt**: Tránh nghĩa từ điển khô ráp, nhờ sức mạnh của AI để tìm ra nghĩa tiếng Việt mượt mà và thông dụng nhất cho từ vực mức độ HSK.

## 📦 Thành phần File
- `build-hsk.py`: Script logic chính thực việc đọc file, batch, gọi AI và ghi đè file.
- `hsk-dataset-with-meaningVi.json`: File Input ban đầu chứa danh sách các từ vựng cần dịch.
- `hsk-dataset-with-meaningVi-final.json`: File Output cuối cùng sau khi AI chạy dịch hoàn tất.

## 🚀 Hướng dẩn Khởi chạy

### Điều kiện tiên quyết:
- Đã cài đặt **Python 3**.
- Đã cài đặt và config CLI của **codex** (Thư viện dùng để forward lệnh text sang OpenAI). Tool này sử dụng dòng lệnh lệnh `codex exec --skip-git-repo-check`.

### Thực thi:
Mở Terminal ở folder hiện tại và chạy:
```bash
python build-hsk.py
```

Tiến trình sẽ mở, xuất log từng từ đã dịch thành công `✅`, tự động retry những batch hỏng `❌` và tự lưu thông tin dịch sau mỗi batch thành công vào `hsk-dataset-with-meaningVi-final.json`.
