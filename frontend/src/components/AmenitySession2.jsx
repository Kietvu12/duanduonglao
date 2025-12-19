import { useState, useEffect } from 'react';
import { loaiPhongAPI } from '../services/api';
import { normalizeImageUrl } from '../utils/imageUtils';

const AmenitySession2 = ({ onRoomClick }) => {
  const [loaiPhongs, setLoaiPhongs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLoaiPhongs();
  }, []);

  const loadLoaiPhongs = async () => {
    try {
      setLoading(true);
      const response = await loaiPhongAPI.getAll();
      if (response.success) {
        setLoaiPhongs(response.data || []);
      }
    } catch (error) {
      console.error('Error loading loai phong:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-raleway-bold text-gray-800 mb-12 md:mb-16 leading-tight">
          PHÒNG NỘI TRÚ
        </h2>

        {/* Cards Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Đang tải...</p>
          </div>
        ) : loaiPhongs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Chưa có loại phòng nào</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {loaiPhongs.map((loaiPhong) => (
              <div
                key={loaiPhong.id}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col cursor-pointer"
                onClick={() => onRoomClick && onRoomClick(loaiPhong)}
              >
                {/* Image */}
                <div className="w-full h-64 md:h-72 lg:h-80 overflow-hidden bg-gray-100">
                  {loaiPhong.anh_mau ? (
                    <img
                      src={normalizeImageUrl(loaiPhong.anh_mau)}
                      alt="Ảnh mẫu phòng"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        console.error('Error loading image:', loaiPhong.anh_mau);
                        e.target.style.display = 'none';
                        const nextSibling = e.target.nextElementSibling;
                        if (nextSibling && nextSibling.style) {
                          nextSibling.style.display = 'flex';
                        }
                      }}
                    />
                  ) : null}
                  {!loaiPhong.anh_mau && (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex-1">
                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-raleway-bold text-gray-800 mb-3">
                    {loaiPhong.ten || `Loại phòng #${loaiPhong.id}`}
                  </h3>

                  {/* Description */}
                  {loaiPhong.mo_ta && (
                    <p className="text-sm md:text-base text-gray-600 font-raleway-regular leading-relaxed">
                      {loaiPhong.mo_ta}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AmenitySession2;
