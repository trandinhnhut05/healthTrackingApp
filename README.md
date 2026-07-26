# HealthTracker - Ứng Dụng Theo Dõi Sức Khỏe Cá Nhân

Dự án này là hệ thống theo dõi sức khoẻ cá nhân (MVP v1.0) được xây dựng theo kiến trúc Monorepo chia làm hai thành phần chính: Backend (Spring Boot + Security JWT + JPA) và Frontend (React Vite TypeScript + Tailwind CSS + React Query).

---

## 📁 Cấu Trúc Thư Mục Monorepo

```text
healthTrackingApp/
├── backend/            # Spring Boot Backend (Maven)
│   ├── pom.xml
│   ├── mvnw / mvnw.cmd # Maven Wrapper
│   └── src/
├── frontend/           # React Frontend (Vite + TypeScript)
│   ├── package.json
│   ├── vite.config.ts  # Cấu hình proxy /api -> localhost:8081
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

Thực hiện lần lượt 3 bước dưới đây để chạy hệ thống:

### Bước 1: Khởi chạy CSDL MySQL qua Docker
Mở terminal tại thư mục gốc của dự án và chạy:
```bash
docker-compose up -d
```
*Lưu ý: Database MySQL sẽ lắng nghe tại cổng `13306` của máy tính.*

### Bước 2: Chạy Spring Boot Backend
Di chuyển vào thư mục `/backend` và chạy ứng dụng thông qua **Maven Wrapper** được đính kèm sẵn:
```bash
cd backend
./mvnw spring-boot:run
```
*(Hoặc bạn mở thư mục `/backend` trên IntelliJ IDEA, mở file `HealthTrackingAppApplication.java` và ấn nút **Run**).*
*Lưu ý: Server backend sẽ lắng nghe tại cổng `8081`.*

### Bước 3: Chạy React Frontend
Mở một terminal mới, di chuyển vào thư mục `/frontend` và khởi chạy server phát triển:
```bash
cd frontend
npm run dev
```
*Lưu ý: Trình duyệt sẽ khởi chạy giao diện tại địa chỉ: **[http://localhost:3000/](http://localhost:3000/)**.*

---

## 💻 Đăng Nhập & Kiểm Tra Hoạt Động
1. Truy cập **[http://localhost:3000/](http://localhost:3000/)** trên máy tính hoặc **`http://<IP-MÁY-TÍNH>:3000`** trên điện thoại (đảm bảo kết nối chung Wi-Fi).
2. Hệ thống sẽ tự chuyển hướng bạn đến trang `/login`. Bấm **Đăng ký ngay** để tạo tài khoản mới.
3. Khi đăng ký thành công, tài khoản sẽ được lưu vào MySQL Docker và bạn sẽ tự động đăng nhập vào giao diện chính!
