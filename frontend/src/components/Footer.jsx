import { Link } from 'react-router-dom';
import bgFooter from '../assets/bg_footer.png';
import logoImage from '../assets/footer_logo.png';

const Footer = () => {
  const navLinks = [
    { path: '/', label: 'Trang chủ' },
    { path: '/ve-chung-toi', label: 'Về chúng tôi' },
    { path: '/dich-vu', label: 'Dịch vụ' },
    { path: '/tien-ich', label: 'Tiện ích cho bạn' },
    { path: '/blog', label: 'Blog' },
    { path: '/lien-he', label: 'Liên hệ' },
  ];

  return (
    <div className="top-40 relative">
      {/* Legal and CTA Section - Half overlapping footer */}
      <div className="absolute top-10 left-0 right-0 transform -translate-y-1/2 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg border-primary border-2 shadow-xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6">
              {/* Legal Section - Left */}
              <div>
                <h3 className="text-primary font-raleway-bold text-lg md:text-xl mb-3 md:mb-4">
                  Legal
                </h3>
                <div className="flex flex-col space-y-2">
                  <div
                    className="text-primary/80 hover:text-primary font-raleway-regular text-sm md:text-base transition-colors duration-200"
                  >
                    Terms of Service
                  </div>
                  <div
                    className="text-primary/80 hover:text-primary font-raleway-regular text-sm md:text-base transition-colors duration-200"
                  >
                    Privacy Policy
                  </div>
                </div>
              </div>

              {/* CTA Button - Right */}
              <div className="w-full md:w-auto">
                <div
                  className="inline-block bg-primary text-white font-raleway-bold text-base md:text-lg px-8 md:px-12 py-3 md:py-4 rounded-lg hover:opacity-90 transition-opacity duration-200 shadow-md text-center w-full md:w-auto"
                >
                  ĐẾN VỚI CHÚNG TÔI
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer 
        className="w-full relative bg-cover bg-center bg-no-repeat pt-32 md:pt-36 lg:pt-24"
        style={{ 
          backgroundImage: `url(${bgFooter})`
        }}
      >
        <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {/* Logo and Description */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block mb-4">
                <img
                  src={logoImage}
                  alt="XUÂN HOA Logo"
                  className="h-20 md:h-24 lg:h-28 w-auto object-contain"
                  loading="eager"
                  decoding="async"
                  style={{ 
                    width: 'auto',
                    height: '100%',
                    maxHeight: '112px',
                    display: 'block'
                  }}
                  onLoad={(e) => {
                    e.target.style.opacity = '1';
                  }}
                />
              </Link>
              <p className="text-white text-sm md:text-base font-raleway-regular leading-relaxed">
                Chăm sóc người cao tuổi với tình yêu thương và trách nhiệm. 
                Mang đến cuộc sống chất lượng và hạnh phúc cho người thân của bạn.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white text-lg md:text-xl font-raleway-bold mb-4 md:mb-6">
                Liên kết nhanh
              </h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <div
                      to={link.path}
                      className="text-white/90 text-sm md:text-base font-raleway-regular hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-white text-lg md:text-xl font-raleway-bold mb-4 md:mb-6">
                Thông tin liên hệ
              </h3>
              <ul className="space-y-3 text-white/90 text-sm md:text-base font-raleway-regular">
                <li className="flex items-start">
                  <svg
                    className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>123 Đường ABC, Quận XYZ, TP.HCM</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-3 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>0123 456 789</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-3 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>info@xuanhoa.com</span>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-white text-lg md:text-xl font-raleway-bold mb-4 md:mb-6">
                Theo dõi chúng tôi
              </h3>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-200"
                  aria-label="Facebook"
                >
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-200"
                  aria-label="Instagram"
                >
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-200"
                  aria-label="YouTube"
                >
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/20 mt-8 md:mt-12 pt-6 md:pt-8">
            <p className="text-white/80 text-center text-sm md:text-base font-raleway-regular">
              © {new Date().getFullYear()} XUÂN HOA. Tất cả quyền được bảo lưu.
            </p>
          </div>
        </div>
      </div>
    </footer>
    </div>
  );
};

export default Footer;

