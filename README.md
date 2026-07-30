# HealthTracker - Ứng Dụng Theo Dõi Sức Khỏe Cá Nhân
 
Dự án này là hệ thống theo dõi sức khoẻ cá nhân (MVP v1.0) được xây dựng theo kiến trúc Monorepo chia làm hai thành phần chính: Backend (Spring Boot + Security JWT + JPA) và Frontend (React Native Expo + TypeScript).
 
---
 
## 📁 Cấu Trúc Thư Mục Monorepo
 
```text
healthTrackingApp/
├── BE/                 # Spring Boot Backend (Maven)
│   ├── pom.xml
│   ├── mvnw / mvnw.cmd # Maven Wrapper
│   └── src/
├── FE/                 # React Native Frontend (Expo + TypeScript)
│   ├── package.json
│   └── src/
├── docker-compose.yml  # Định nghĩa CSDL MySQL Docker (cổng 13306)
├── README.md           # Hướng dẫn khởi chạy dự án
└── .gitignore          # Cấu hình bỏ qua tệp tin rác Git
```
 
---
 
## 🛠️ Yêu Cầu Hệ Thống
 
Để chạy dự án cục bộ, máy tính của bạn cần cài đặt sẵn:
- **Java SDK 17**
- **Docker & Docker Desktop**
- **Node.js v18 hoặc v20**
- **IntelliJ IDEA** (hoặc IDE Java tương đương)
 
---
 
## 🚀 Hướng Dẫn Khởi Chạy Dự Án (Chạy Local)
 
Thực hiện lần lượt các bước dưới đây để chạy hệ thống:
 
### Bước 1: Khởi chạy CSDL MySQL qua Docker
Mở terminal tại thư mục gốc của dự án và chạy:
```bash
docker-compose up -d
```
*Lưu ý: Database MySQL sẽ lắng nghe tại cổng `13306` của máy tính.*
 
### Bước 2: Chạy Spring Boot Backend
Di chuyển vào thư mục `/BE` và chạy ứng dụng thông qua **Maven Wrapper** được đính kèm sẵn:
```bash
cd BE
./mvnw spring-boot:run
```
*(Hoặc bạn mở thư mục `/BE` trên IntelliJ IDEA, mở file `HealthTrackingAppApplication.java` và ấn nút **Run**).*
*Lưu ý: Server backend sẽ lắng nghe tại cổng `8081`.*
 
### Bước 3: Chạy React Native Frontend
Mở một terminal mới, di chuyển vào thư mục `/FE` và khởi chạy server phát triển Expo:
```bash
cd FE
npm run start
```
*Lưu ý: Bạn có thể cài đặt ứng dụng **Expo Go** trên điện thoại cùng mạng Wi-Fi và quét mã QR hiển thị trong terminal để chạy trực tiếp trên điện thoại.*
 
---
 
## 💻 Đăng Nhập & Kiểm Tra Hoạt Động
1. Khởi chạy app trên thiết bị hoặc giả lập.
2. Hệ thống sẽ hiển thị giao diện đăng nhập. Bạn có thể nhấn **Đăng ký ngay** để tạo tài khoản mới.
3. Ở bước 2 của đăng ký, bạn có thể lựa chọn vai trò **USER** hoặc **ADMIN** để kiểm nghiệm tính năng định tuyến phân quyền:
   - Đăng nhập với vai trò **USER** ➔ Được đưa tới màn hình Home Dashboard dành cho người dùng thường.
   - Đăng nhập với vai trò **ADMIN** ➔ Được đưa tới màn hình Admin Dashboard dành cho quản trị viên.
