import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { suKienAPI } from '../services/api';
import { normalizeImageUrl } from '../utils/imageUtils';

const Session5 = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      // Lấy tất cả sự kiện (sắp diễn ra, đang diễn ra, kết thúc)
      const response = await suKienAPI.getAll({ 
        limit: 6,
        // Có thể filter theo trang_thai nếu cần
      });
      
      if (response && response.success) {
        setEvents(response.data || []);
      }
    } catch (error) {
      console.error('Error loading events:', error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getCategoryLabel = (trangThai) => {
    switch (trangThai) {
      case 'sap_dien_ra':
        return 'SỰ KIỆN';
      case 'dang_dien_ra':
        return 'ĐANG DIỄN RA';
      case 'ket_thuc':
        return 'ĐÃ KẾT THÚC';
      default:
        return 'SỰ KIỆN';
    }
  };

  const handleEventClick = (eventId) => {
    navigate(`/su-kien/${eventId}`);
  };

  return (
    <section className="w-full py-16 mt-20 md:mt-20 lg:mt-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Section */}
        <div className="text-center mb-12 md:mb-16">
          {/* Subtitle */}
          <div className="text-primary font-raleway-regular text-sm md:text-base mb-2 uppercase">
            CẬP NHẬT
          </div>

          {/* Main Title */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-raleway-bold text-gray-800 leading-tight">
            Tin Tức & Sự Kiện Sắp Tới
          </h2>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="text-center py-12 text-gray-600">Đang tải sự kiện...</div>
        ) : events.length === 0 ? (
          <div className="text-center py-12 text-gray-600">Chưa có sự kiện nào</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col cursor-pointer"
                onClick={() => handleEventClick(event.id)}
              >
                {/* Image */}
                <div className="w-full h-64 md:h-72 overflow-hidden flex-shrink-0">
                  {event.anh_dai_dien ? (
                    <img
                      src={normalizeImageUrl(event.anh_dai_dien)}
                      alt={event.tieu_de}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : event.media && event.media.length > 0 && event.media[0].loai === 'anh' ? (
                    <img
                      src={normalizeImageUrl(event.media[0].url)}
                      alt={event.tieu_de}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400">Không có ảnh</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 bg-[#FFF9FB] flex-1 rounded-b-xl flex flex-col">
                  {/* Category */}
                  <div className="text-primary font-raleway-regular text-xs md:text-sm uppercase mb-2">
                    {getCategoryLabel(event.trang_thai)}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-raleway-bold text-gray-800 mb-2 min-h-[3rem] md:min-h-[3.5rem]">
                    {event.tieu_de}
                  </h3>

                  {/* Date */}
                  {event.ngay && (
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs md:text-sm text-gray-500 font-raleway-regular">
                        {formatDate(event.ngay)}
                      </span>
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-sm md:text-base text-gray-600 font-raleway-regular mb-4 leading-relaxed flex-1 line-clamp-3">
                    {event.mo_ta || 'Không có mô tả'}
                  </p>

                  {/* Read More Link */}
                  <div className="inline-flex items-center text-primary font-raleway-regular text-sm md:text-base hover:underline mt-auto">
                    Xem thêm →
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Session5;
