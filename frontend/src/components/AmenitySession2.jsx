import bed1 from "../assets/Bed1.png";
import bed2 from "../assets/Bed2.png";

const AmenitySession2 = ({ onRoomClick }) => {
  const rooms = [
    {
      id: 1,
      image: bed1,
      modelPath: "/models/room1.glb",
      title: "Phòng Riêng",
      description:
        "Không gian yên tĩnh và riêng tư, được bố trí tiện nghi để mang đến sự thoải mái tối đa cho cư dân. Mỗi phòng đều có giường tiêu chuẩn y tế, tủ đồ cá nhân, hệ thống chuông gọi khẩn và ánh sáng dễ chịu, giúp người cao tuổi nghỉ ngơi an toàn và thư thái.",
    },
    {
      id: 2,
      image: bed2,
      modelPath: "/models/room2.glb",
      title: "Phòng Bán Riêng",
      description:
        "Lựa chọn lý tưởng cho những cư dân thích sự kết nối và đồng hành. Phòng được chia thành các khu vực riêng biệt, đảm bảo sự riêng tư nhưng vẫn tạo điều kiện sinh hoạt thân thiện và ấm áp. Không gian rộng rãi, sạch sẽ và được chăm sóc hằng ngày.",
    },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-raleway-bold text-gray-800 mb-12 md:mb-16 leading-tight">
          PHÒNG NỘI TRÚ
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col cursor-pointer"
              onClick={() => onRoomClick && onRoomClick(room)}
            >
              {/* Image */}
              <div className="w-full h-64 md:h-72 lg:h-80 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex-1">
                {/* Title */}
                <h3 className="text-xl md:text-2xl font-raleway-bold text-gray-800 mb-3">
                  {room.title}
                </h3>

                {/* Description */}
                <p className="text-sm md:text-base text-gray-600 font-raleway-regular leading-relaxed">
                  {room.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitySession2;
