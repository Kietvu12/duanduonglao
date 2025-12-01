import home1 from "../assets/Home1.png";
import home2 from "../assets/Home2.png";

const AmenitySession4 = () => {
  const commonAreas = [
    {
      id: 1,
      image: home1,
      title: "Phòng Sinh Hoạt Chung",
      description:
        "Phòng sinh hoạt chung rộng rãi, đầy đủ tiện nghi, là nơi cư dân có thể thư giãn, trò chuyện và tham gia các hoạt động tập thể. Không gian ấm cúng, gần gũi giúp kết nối cộng đồng và tạo cảm giác an toàn, vui vẻ.",
    },
    {
      id: 2,
      image: home2,
      title: "Khu Vực Giao Lưu",
      description:
        "Khu vực giao lưu đa năng, phù hợp cho các buổi sinh hoạt nhóm, xem phim hoặc các sự kiện cộng đồng. Thiết kế mở, ánh sáng tự nhiên và nội thất tiện nghi giúp cư dân tận hưởng những khoảnh khắc thư giãn trọn vẹn.",
    },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-raleway-bold text-gray-800 mb-12 md:mb-16 leading-tight">
          KHU SINH HOẠT CHUNG
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {commonAreas.map((area) => (
            <div
              key={area.id}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="w-full h-64 md:h-72 lg:h-80 overflow-hidden">
                <img
                  src={area.image}
                  alt={area.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex-1">
                {/* Title */}
                <h3 className="text-xl md:text-2xl font-raleway-bold text-gray-800 mb-3">
                  {area.title}
                </h3>

                {/* Description */}
                <p className="text-sm md:text-base text-gray-600 font-raleway-regular leading-relaxed">
                  {area.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitySession4;
