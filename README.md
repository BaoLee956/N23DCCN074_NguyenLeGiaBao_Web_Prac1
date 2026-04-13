# [Thực hành 1] Xây dựng Blog Listing Page với NextJS & Tailwind CSS

## Thông tin sinh viên
- **Họ và tên:** Nguyễn Lê Gia Bảo
- **Mã sinh viên:** N23DCCN074
- **Lớp:** Nhóm 2 - Thực hành Lập trình Web
- **Trường:** Học viện Công nghệ Bưu chính Viễn thông (PTIT)

## Giới thiệu dự án
Dự án này là bài thực hành đầu tiên trong học phần Lập trình Web, tập trung vào việc xây dựng một trang danh sách bài viết (Blog Listing) sử dụng các công nghệ hiện đại như Next.js App Router và Tailwind CSS. Dữ liệu được lấy trực tiếp từ REST API để mô phỏng một hệ thống thực tế.

## Công nghệ sử dụng
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS (v4)
- **API:** [JSONPlaceholder](https://jsonplaceholder.typicode.com/)

## Các tính năng chính
1. **Trang chủ (Blog Listing):**
   - Fetch dữ liệu 12 bài viết đầu tiên từ API.
   - Hiển thị giao diện Grid thông minh: 1 cột trên Mobile, 2 cột trên Tablet và 3 cột trên Desktop.
   - Áp dụng `line-clamp` để đồng nhất độ dài tiêu đề (2 dòng) và mô tả (3 dòng).
2. **Trang chi tiết (Blog Detail):**
   - Sử dụng Dynamic Routing `/blog/[id]`.
   - Hiển thị nội dung đầy đủ của bài viết dựa trên ID.
   - Chức năng quay lại trang chủ mượt mà.
3. **Responsive Design:** Tối ưu hóa hiển thị trên mọi thiết bị (Mobile/Desktop).
4. **Quy trình Git:** Tuân thủ quy trình quản lý mã nguồn với các commit message rõ ràng.