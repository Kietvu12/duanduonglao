import { useState, useEffect } from 'react';
import { loaiDichVuAPI, dichVuAPI } from '../services/api';

const ServiceSession2 = ({ onServiceClick }) => {
  const [loaiDichVus, setLoaiDichVus] = useState([]);
  const [dichVus, setDichVus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      // Load loại dịch vụ và dịch vụ với limit=-1 để lấy tất cả
      const [loaiDichVuRes, dichVuRes] = await Promise.all([
        loaiDichVuAPI.getAll(),
        dichVuAPI.getAll({ limit: -1 })
      ]);
      
      setLoaiDichVus(loaiDichVuRes.data || []);
      setDichVus(dichVuRes.data || []);
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  };

  // Nhóm dịch vụ theo loại
  const getDichVusByLoai = (idLoaiDichVu) => {
    return dichVus.filter(dv => dv.id_loai_dich_vu === idLoaiDichVu);
  };

  if (loading) {
    return (
      <section className="w-full bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600">Đang tải dịch vụ...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16 md:space-y-20">
          {loaiDichVus.map((loaiDichVu) => {
            const dichVusOfType = getDichVusByLoai(loaiDichVu.id);
            
            // Nếu loại dịch vụ không có dịch vụ nào, bỏ qua
            if (dichVusOfType.length === 0) return null;

            return (
              <div key={loaiDichVu.id} className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                {/* Left Column - Loại dịch vụ Description (wider) */}
                <div className="lg:col-span-2 space-y-4 md:space-y-6">
                  {/* Main Title - Tên loại dịch vụ */}
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-raleway-bold text-gray-800 leading-tight">
                    {loaiDichVu.ten}
                  </h2>

                  {/* Description - Mô tả loại dịch vụ */}
                  {loaiDichVu.mo_ta && (
                    <p className="text-base md:text-lg text-gray-600 font-raleway-regular leading-relaxed">
                      {loaiDichVu.mo_ta}
                    </p>
                  )}
                </div>

                {/* Right Column - Hạng mục cung cấp (danh sách dịch vụ) */}
                <div className="space-y-4">
                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-raleway-bold text-gray-800">
                    Hạng mục cung cấp
                  </h3>

                  {/* List - Danh sách các dịch vụ thuộc loại này */}
                  <ul className="space-y-3">
                    {dichVusOfType.map((dichVu) => (
                      <li
                        key={dichVu.id}
                        className="text-sm md:text-base text-gray-500 font-raleway-regular hover:text-gray-800 cursor-pointer transition-colors"
                        onClick={() => onServiceClick && onServiceClick({ ...dichVu, loai_dich_vu: loaiDichVu, dichVusOfType })}
                      >
                        {dichVu.ten_dich_vu}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceSession2;
