import { Platform } from 'react-native';

// Khi chạy thử nghiệm, thiết bị giả lập Android sẽ truy cập máy tính chủ qua IP 10.0.2.2.
// Thiết bị giả lập iOS hoặc trình duyệt có thể truy cập qua localhost.
// Nếu bạn chạy trên điện thoại thật qua Expo Go, hãy thay thế bằng IP nội bộ của máy tính bạn (ví dụ: 'http://192.168.1.5:8081/api').
export const API_BASE_URL = Platform.select({
  android: 'http://192.168.1.95:8081/api',
  ios: 'http://192.168.1.95:8081/api',
  default: 'http://localhost:8081/api',
});

console.log('Using API Base URL:', API_BASE_URL);

