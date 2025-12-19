/**
 * Utility functions để xử lý URL ảnh
 */

/**
 * Normalize image URL - xử lý cả URL cũ (localhost) và URL mới (production)
 * @param {string} imagePath - Đường dẫn ảnh từ database hoặc API
 * @returns {string|null} - URL ảnh đã được normalize hoặc null nếu không hợp lệ
 */
export const normalizeImageUrl = (imagePath) => {
  if (!imagePath) return null;
  
  // Kiểm tra xem đang chạy ở localhost hay production
  const isLocalhost = typeof window !== 'undefined' && (
    window.location.hostname === 'localhost' || 
    window.location.hostname === '127.0.0.1' || 
    window.location.hostname.startsWith('192.168.')
  );
  
  const API_BASE_URL = import.meta.env.VITE_API_URL || (isLocalhost ? 'http://localhost:4545/api' : 'https://vietdemo.com/api_quanlyduonglao/api');
  // Fix: Xóa "/api" ở cuối để có BASE_URL đúng
  const BASE_URL = API_BASE_URL.replace(/\/api$/, '');
  
  // Nếu là URL đầy đủ
  if (imagePath.startsWith('http')) {
    // Nếu đang ở localhost, giữ nguyên localhost URL
    if (isLocalhost && (imagePath.includes('localhost') || imagePath.includes('127.0.0.1') || imagePath.includes('192.168.'))) {
      // Chỉ sửa nếu có /api trong path
      if (imagePath.includes('/api/uploads/')) {
        const normalized = imagePath.replace('/api/uploads/', '/uploads/');
        console.log('Normalized localhost URL with /api:', imagePath, '->', normalized);
        return normalized;
      }
      console.log('Using localhost URL:', imagePath);
      return imagePath;
    }
    
    // Production: Thay thế localhost/old URLs bằng production URL
    if (!isLocalhost && (imagePath.includes('localhost') || imagePath.includes('192.168.') || imagePath.includes('127.0.0.1'))) {
      // Extract path từ URL cũ
      const urlMatch = imagePath.match(/\/uploads\/.+$/);
      if (urlMatch) {
        const normalized = `${BASE_URL}${urlMatch[0]}`;
        console.log('Normalized old URL to production:', imagePath, '->', normalized);
        return normalized;
      }
    }
    
    // Fix URL nếu thiếu /api_quanlyduonglao (ví dụ: https://vietdemo.com/uploads/...)
    // Phải là: https://vietdemo.com/api_quanlyduonglao/uploads/...
    if (imagePath.includes('vietdemo.com') && !imagePath.includes('api_quanlyduonglao')) {
      const urlMatch = imagePath.match(/https?:\/\/vietdemo\.com(\/uploads\/.+)$/);
      if (urlMatch) {
        const normalized = `${BASE_URL}${urlMatch[1]}`;
        console.log('Fixed URL missing api_quanlyduonglao:', imagePath, '->', normalized);
        return normalized;
      }
    }
    
    // Nếu URL đã đúng format nhưng có /api trong path, loại bỏ
    if (imagePath.includes('/api/uploads/')) {
      const normalized = imagePath.replace('/api/uploads/', '/uploads/');
      console.log('Normalized URL with /api:', imagePath, '->', normalized);
      return normalized;
    }
    
    console.log('Using original URL:', imagePath);
    return imagePath;
  }
  
  // Nếu là path tương đối, thêm base URL
  // Đảm bảo path bắt đầu bằng /
  const normalizedPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
  const normalized = `${BASE_URL}${normalizedPath}`;
  console.log('Normalized relative path:', imagePath, '->', normalized);
  return normalized;
};

/**
 * Normalize URLs trong HTML content (thay thế localhost URLs)
 * @param {string} htmlContent - Nội dung HTML có thể chứa URLs localhost
 * @returns {string} - HTML content đã được normalize
 */
export const normalizeHtmlContent = (htmlContent) => {
  if (!htmlContent) return '';
  
  // Kiểm tra environment
  const isLocalhost = typeof window !== 'undefined' && (
    window.location.hostname === 'localhost' || 
    window.location.hostname === '127.0.0.1' || 
    window.location.hostname.startsWith('192.168.')
  );
  
  // Nếu đang ở localhost, GIỮ NGUYÊN HTML - không normalize
  if (isLocalhost) {
    return htmlContent;
  }
  
  // Production: Normalize localhost URLs to production URLs
  const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://vietdemo.com/api_quanlyduonglao/api';
  const BASE_URL = API_BASE_URL.replace(/\/api$/, '');
  
  console.log('[normalizeHtmlContent] BASE_URL:', BASE_URL);
  
  // Thay thế các URL localhost/old trong HTML
  let normalized = htmlContent;
  
  // Pattern để tìm URLs trong src attributes
  normalized = normalized.replace(
    /(src=["'])(https?:\/\/(?:localhost|192\.168\.|127\.0\.0\.1)[^"']+)(["'])/gi,
    (match, prefix, url, suffix) => {
      console.log('[normalizeHtmlContent] Found localhost URL:', url);
      // Extract path từ URL cũ
      const urlMatch = url.match(/\/uploads\/.+$/);
      if (urlMatch) {
        const newUrl = `${BASE_URL}${urlMatch[0]}`;
        console.log('[normalizeHtmlContent] Normalized to:', newUrl);
        return `${prefix}${newUrl}${suffix}`;
      }
      return match;
    }
  );
  
  return normalized;
};

