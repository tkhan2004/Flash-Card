# Flashcard Quiz Generator

Ứng dụng web tạo bài trắc nghiệm từ tài liệu PDF/DOCX sử dụng Google Gemini AI.

## ✨ Tính năng

- 🤖 **AI-Powered**: Sử dụng Google Gemini AI để tạo câu hỏi trắc nghiệm tự động
- 📄 **Hỗ trợ nhiều định dạng**: Upload file PDF hoặc DOCX, hoặc paste text trực tiếp
- 🎯 **Tùy chỉnh linh hoạt**: Cấu hình số câu hỏi, số đề thi, hoặc sử dụng prompt tùy chỉnh
- 💾 **Session Restore**: Tự động lưu tiến trình, không lo mất dữ liệu khi tắt tab
- 🔒 **Bảo mật**: API Key chỉ lưu trên localStorage của trình duyệt
- 📱 **Responsive**: Hoạt động tốt trên mọi thiết bị
- 🎨 **Modern UI**: Giao diện đẹp mắt, hiện đại với animations mượt mà

## 🚀 Cài đặt

### Yêu cầu

- Node.js 16+ và npm

### Các bước cài đặt

1. **Clone repository**
```bash
cd flashcard-quiz-app
```

2. **Cài đặt dependencies**
```bash
npm install
```

3. **Chạy development server**
```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`

## 📦 Build cho Production

```bash
npm run build
```

File build sẽ được tạo trong thư mục `dist/`

## 🌐 Deploy lên Vercel

1. **Cài đặt Vercel CLI** (nếu chưa có)
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

Hoặc kết nối repository với Vercel qua dashboard để auto-deploy.

## 🔑 Lấy Google Gemini API Key

1. Truy cập [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Đăng nhập bằng tài khoản Google
3. Nhấn "Create API Key" hoặc "Get API Key"
4. Copy API Key (bắt đầu với `AIza...`)
5. Paste vào ứng dụng

**Lưu ý**: API Key hoàn toàn miễn phí với giới hạn sử dụng hợp lý.

## 🛠️ Tech Stack

- **Framework**: Vue.js 3 (Composition API)
- **Build Tool**: Vite
- **State Management**: Pinia
- **Routing**: Vue Router
- **Styling**: CSS Variables (Modern Clean Design)
- **AI**: Google Gemini API
- **PDF Parser**: pdfjs-dist
- **DOCX Parser**: mammoth

## 📁 Cấu trúc thư mục

```
src/
├── assets/
│   └── styles/          # CSS variables, base styles, animations
├── components/
│   ├── common/          # Reusable components (Button, Input, Modal...)
│   ├── welcome/         # Welcome screen components
│   ├── input/           # Input screen components
│   ├── quiz/            # Quiz screen components
│   └── results/         # Results screen components
├── views/               # Main views
├── services/            # API services (Gemini, PDF, DOCX parsers)
├── stores/              # Pinia stores
├── utils/               # Helper functions
├── router/              # Vue Router config
├── App.vue
└── main.js
```

## 🎯 Cách sử dụng

1. **Nhập API Key**: Nhập Google Gemini API Key của bạn
2. **Upload tài liệu**: Chọn file PDF/DOCX hoặc paste text
3. **Cấu hình**: Chọn số câu hỏi, số đề, hoặc nhập yêu cầu tùy chỉnh
4. **Tạo Quiz**: Nhấn "Tạo Quiz" và đợi AI xử lý
5. **Làm bài**: Trả lời các câu hỏi
6. **Xem kết quả**: Xem điểm số và đáp án chi tiết

## 🔐 Bảo mật

- API Key chỉ được lưu trong `localStorage` của trình duyệt
- Không có backend server, mọi xử lý đều ở client-side
- Dữ liệu không được gửi đến bất kỳ server nào ngoài Google Gemini API

## 📝 License

MIT License

## 👨‍💻 Author

Được xây dựng với ❤️ bởi AI Assistant
