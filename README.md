# Zeno CLI

CLI app to store and find websites using AI - Ứng dụng dòng lệnh để lưu trữ và tìm kiếm websites với công nghệ AI.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-ISC-green)
![Node.js](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen)

## 📋 Giới Thiệu

Zeno CLI là một ứng dụng dòng lệnh mạnh mẽ giúp bạn:
- 🌐 Lưu trữ và quản lý danh sách websites
- 🤖 Tìm kiếm websites bằng AI
- ➕ Thêm, chỉnh sửa, xóa websites một cách dễ dàng
- 🔍 Tìm kiếm nhanh theo từ khóa

## 🔧 Yêu Cầu Hệ Thống

- **Node.js**: v16.0.0 hoặc cao hơn
- **npm**: v7.0.0 hoặc cao hơn

## 📦 Cài Đặt

### 1. Clone Repository

```bash
git clone https://github.com/sundayydev/zeno-cli.git
cd zeno-cli
```

### 2. Cài Đặt Dependencies

```bash
npm install
```

### 3. Đăng Ký Lệnh Toàn Cục

```bash
npm link
```

### 4. Cấu Hình API Key

Tạo file `.env`:

```bash
cp .env.example .env
```

Thêm API key vào file `.env`:

```env
GROQ_API_KEY=your_api_key_here
```

## 🚀 Cách Sử Dụng

```bash
# Liệt kê tất cả websites
zeno list

# Thêm website mới
zeno add

# Tìm kiếm website
zeno find "từ khóa"

# Chỉnh sửa website
zeno edit <id>

# Xóa website
zeno remove <id>

# Xem trợ giúp
zeno --help
```

## 📝 License

ISC License - Xem [LICENSE](LICENSE) để chi tiết.

## 👤 Tác Giả

**sundayydev** - [GitHub](https://github.com/sundayydev)

---

**Happy Coding! 🚀**
