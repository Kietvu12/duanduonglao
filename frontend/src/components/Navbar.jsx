import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImage from '../assets/logo.png';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Scroll to top ngay lập tức khi route thay đổi
  useEffect(() => {
    // Scroll ngay lập tức (không smooth) để reset scroll position
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [location.pathname]);

  const navLinks = [
    { path: '/', label: 'Trang chủ' },
    { path: '/ve-chung-toi', label: 'Về chúng tôi' },
    { path: '/dich-vu', label: 'Dịch vụ' },
    { path: '/tien-ich', label: 'Tiện ích cho bạn' },
    { path: '/blog', label: 'Blog' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const openContactModal = () => {
    setIsMobileMenuOpen(false);
    setIsContactModalOpen(true);
  };

  const closeContactModal = () => {
    setIsContactModalOpen(false);
  };

  // Hàm scroll to top
  const scrollToTop = () => {
    // Scroll ngay lập tức để reset scroll position trước khi chuyển route
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    closeMobileMenu();
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex items-center justify-between h-20">
            {/* Logo Section */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center" onClick={scrollToTop}>
                <img
                  src={logoImage}
                  alt="XUÂN HOA Logo"
                  className="h-12 md:h-14 lg:h-16 w-auto object-contain"
                  loading="eager"
                  decoding="async"
                  style={{ 
                    width: 'auto',
                    height: '100%',
                    maxHeight: '64px',
                    display: 'block'
                  }}
                  onLoad={(e) => {
                    e.target.style.opacity = '1';
                  }}
                  onError={(e) => {
                    console.error('Failed to load logo image');
                  }}
                />
              </Link>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-6 lg:gap-10 flex-1 justify-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={scrollToTop}
                  className={`text-sm lg:text-base font-raleway-regular transition-colors duration-200 whitespace-nowrap ${
                    isActive(link.path)
                      ? 'text-primary'
                      : 'text-gray-700 hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Contact Button - Desktop Only */}
            <div className="hidden md:flex items-center">
              <button
                type="button"
                onClick={openContactModal}
                className="px-6 py-2.5 bg-primary text-white rounded-tr-lg rounded-bl-lg rounded-tl-none rounded-br-none font-raleway-bold text-sm shadow-md hover:bg-primary-light transition-colors duration-200 whitespace-nowrap"
              >
                Liên lạc với chúng tôi
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden ml-4">
              <button
                type="button"
                onClick={toggleMobileMenu}
                className="text-gray-700 hover:text-primary focus:outline-none transition-colors duration-200"
                aria-label="Menu"
              >
                {isMobileMenuOpen ? (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4 animate-fadeIn">
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={scrollToTop}
                    className={`text-sm font-raleway-regular transition-colors duration-200 px-4 py-2 ${
                      isActive(link.path)
                        ? 'text-primary'
                        : 'text-gray-700 hover:text-primary'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                {/* Contact Button - Mobile */}
                <button
                  type="button"
                  onClick={openContactModal}
                  className="mx-4 px-6 py-2.5 bg-primary text-white rounded-tr-lg rounded-bl-lg rounded-tl-none rounded-br-none font-raleway-bold text-sm shadow-md hover:bg-primary-light transition-colors duration-200 text-center"
                >
                  Liên lạc với chúng tôi
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {isContactModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={closeContactModal}
          />
          <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-primary/10 overflow-hidden animate-fadeIn">
            <div className="h-1 bg-gradient-to-r from-primary via-primary-light to-primary" />
            <div className="p-6 md:p-8 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-raleway-semibold text-primary uppercase tracking-[0.08em]">
                    Thông tin liên lạc
                  </p>
                  <h3 className="text-2xl font-raleway-bold text-gray-900 leading-tight">
                    Kết nối cùng XUÂN HOA
                  </h3>
                  <p className="text-sm text-gray-600 font-raleway-regular">
                    Chúng tôi luôn sẵn sàng hỗ trợ bạn bất cứ lúc nào.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeContactModal}
                  className="text-gray-500 hover:text-primary transition-colors duration-200"
                  aria-label="Đóng"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="space-y-3">
                <a
                  href="tel:0123456789"
                  className="flex items-start gap-3 p-4 rounded-xl border border-primary/10 bg-primary/5 hover:border-primary/40 hover:shadow-md transition-all duration-200"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-md">
                    <svg
                      className="h-5 w-5"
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
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-xs uppercase tracking-[0.06em] text-gray-500 font-raleway-semibold">
                      Hotline
                    </p>
                    <p className="text-lg font-raleway-bold text-gray-900">
                      0123 456 789
                    </p>
                    <p className="text-sm text-gray-600 font-raleway-regular">
                      Gọi ngay để được tư vấn trực tiếp
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:info@xuanhoa.com"
                  className="flex items-start gap-3 p-4 rounded-xl border border-primary/10 hover:border-primary/40 hover:shadow-md transition-all duration-200"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shadow-inner">
                    <svg
                      className="h-5 w-5"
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
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-xs uppercase tracking-[0.06em] text-gray-500 font-raleway-semibold">
                      Email
                    </p>
                    <p className="text-lg font-raleway-bold text-gray-900">
                      info@xuanhoa.com
                    </p>
                    <p className="text-sm text-gray-600 font-raleway-regular">
                      Gửi cho chúng tôi yêu cầu hoặc câu hỏi của bạn
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-4 rounded-xl border border-primary/10 hover:border-primary/40 hover:shadow-md transition-all duration-200">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shadow-inner">
                    <svg
                      className="h-5 w-5"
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
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-xs uppercase tracking-[0.06em] text-gray-500 font-raleway-semibold">
                      Địa chỉ
                    </p>
                    <p className="text-lg font-raleway-bold text-gray-900">
                      123 Đường ABC, Quận XYZ, TP.HCM
                    </p>
                    <p className="text-sm text-gray-600 font-raleway-regular">
                      Đến trực tiếp hoặc đặt lịch tham quan
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to="/lien-he"
                  onClick={() => {
                    closeContactModal();
                    scrollToTop();
                  }}
                  className="flex-1 text-center px-5 py-3 bg-primary text-white rounded-tr-lg rounded-bl-lg rounded-tl-none rounded-br-none font-raleway-bold text-sm shadow-md hover:bg-primary-light transition-colors duration-200"
                >
                  Xem trang liên hệ
                </Link>
                <button
                  type="button"
                  onClick={closeContactModal}
                  className="px-5 py-3 border border-gray-200 rounded-xl font-raleway-semibold text-gray-700 hover:border-primary/50 hover:text-primary transition-colors duration-200"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;

