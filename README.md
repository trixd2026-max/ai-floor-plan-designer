# AI Floor Plan Designer V1.0

**Trợ lý AI phân tích, thiết kế và tối ưu mặt bằng kiến trúc**

Ứng dụng web hoàn toàn bằng tiếng Việt, giúp người dùng mô tả ý tưởng và nhận phương án mặt bằng sơ bộ có logic, khoa học.

## Cách dùng nhanh

1. Mở file `AI-Floor-Plan-Designer-V1.html` bằng trình duyệt (Chrome / Edge / Safari).
2. Chọn **Thiết kế mặt bằng mới**.
3. Điền thông tin khu đất → công trình → công năng → ý tưởng.
4. Nhấn **Tạo phương án mặt bằng**.
5. Xem 3 phương án, bảng diện tích, sơ đồ SVG, báo cáo đánh giá và copy prompt tạo ảnh.

Không cần cài đặt, không cần server.

## Tính năng chính

- Giao diện Architectural Design Studio, responsive
- Wizard 4 bước nhập liệu
- Tính toán diện tích tự động
- Phân bổ công năng theo quy tắc kiến trúc Việt Nam
- 3 phương án: Công năng / Thông thoáng / Linh hoạt
- Bảng phân bổ diện tích + sơ đồ SVG từng tầng
- Báo cáo đánh giá (Đạt / Cần xem xét / Chưa đủ dữ liệu)
- Prompt chuyên nghiệp cho ảnh 2D / 3D / Isometric / Sketch
- Lưu dự án trên trình duyệt (localStorage)

## Giới hạn

Đây là công cụ hỗ trợ **thiết kế ý tưởng sơ bộ**. Không thay thế kiến trúc sư hoặc kỹ sư có chứng chỉ hành nghề. Kết quả cần được kiểm tra trước khi xin phép xây dựng hoặc thi công.

## Thư mục source (module)

- `src/lib/` – types, calculations, room catalog
- `src/components/` – FloorPlanSVG, AreaTable
- `backend/` – AppDeploy backend (AI extract, image gen, projects)
- `AI-Floor-Plan-Designer-V1.html` – bản chạy độc lập

## License

MIT – tự do sử dụng và phát triển tiếp.
