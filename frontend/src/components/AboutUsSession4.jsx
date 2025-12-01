import aboutUsDoctor1 from "../assets/Aboutus_Doctor1.png";

const AboutUsSession4 = () => {
  const staffMembers = [
    {
      id: 1,
      name: "Nguyễn Minh Khang",
      designation: "Bác sĩ Nội khoa – Giám đốc Y tế",
      description:
        "Với hơn 20 năm kinh nghiệm trong chăm sóc người cao tuổi, bác sĩ Khang luôn đặt sự an toàn và sức khỏe của các cụ lên hàng đầu. Anh phụ trách xây dựng phác đồ chăm sóc toàn diện và đào tạo đội ngũ y tế.",
      image: aboutUsDoctor1,
    },
    {
      id: 2,
      name: "Trần Thị Thu Hằng",
      designation: "Điều dưỡng trưởng",
      description:
        "Điều dưỡng Hằng nổi tiếng với sự tận tâm và tinh thần trách nhiệm cao. Chị đảm bảo mọi cư dân đều được chăm sóc đúng giờ, đúng nhu cầu và đúng tình trạng sức khỏe.",
      image: aboutUsDoctor1,
    },
    {
      id: 3,
      name: "Phạm Anh Tú",
      designation: "Chuyên viên Vật lý trị liệu",
      description:
        "Anh Tú có kinh nghiệm phục hồi vận động cho người cao tuổi, hỗ trợ trị liệu sau tai biến và các bệnh lý xương khớp. Anh luôn ân cần hướng dẫn từng bài tập phù hợp với thể trạng từng cụ.",
      image: aboutUsDoctor1,
    },
    {
      id: 4,
      name: "Lê Quỳnh Mai",
      designation: "Chuyên gia Dinh dưỡng",
      description:
        "Chị Mai thiết kế chế độ ăn riêng cho từng cư dân, đảm bảo cân bằng dinh dưỡng và phù hợp với các bệnh lý như tiểu đường, huyết áp, xương khớp. Luôn cập nhật thực đơn theo mùa và nhu cầu sức khỏe.",
      image: aboutUsDoctor1,
    },
    {
      id: 5,
      name: "Hoàng Gia Bảo",
      designation: "Nhân viên chăm sóc cao cấp",
      description:
        "Anh Bảo là người luôn mang đến cảm giác ấm áp và thân thiện. Anh hỗ trợ các cụ trong sinh hoạt hằng ngày, theo dõi sức khỏe cơ bản và luôn có mặt khi các cụ cần.",
      image: aboutUsDoctor1,
    },
    {
      id: 6,
      name: "Võ Thị Kim Ngân",
      designation: "Chuyên viên Tâm lý trị liệu",
      description:
        "Chị Ngân thường xuyên trò chuyện, tham vấn và hỗ trợ tinh thần cho người cao tuổi, đặc biệt là các cụ có dấu hiệu trầm cảm, lo âu hoặc suy giảm trí nhớ.",
      image: aboutUsDoctor1,
    },
    {
      id: 7,
      name: "Đặng Quốc Huy",
      designation: "Điều dưỡng hỗ trợ nội trú",
      description:
        "Anh Huy phụ trách theo dõi giấc ngủ, hỗ trợ di chuyển và kiểm tra sinh hiệu cho cư dân vào ban đêm. Sự tận tụy của anh giúp các cụ luôn cảm thấy an tâm.",
      image: aboutUsDoctor1,
    },
    {
      id: 8,
      name: "Ngô Thảo Vy",
      designation: "Điều phối viên hoạt động",
      description:
        "Chị Vy tổ chức các hoạt động vui chơi, thể dục, giải trí và các sự kiện giao lưu hằng tuần giúp các cụ duy trì tinh thần lạc quan và kết nối cộng đồng.",
      image: aboutUsDoctor1,
    },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-raleway-bold text-gray-800 mb-12 md:mb-16 text-center leading-tight">
          ĐẶT NIỀM TIN - TRAO AN BÌNH
        </h2>

        {/* Profile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {staffMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image */}
              <div className="w-full aspect-square bg-gray-100 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4 md:p-6">
                {/* Name */}
                <h3 className="text-lg md:text-xl font-raleway-bold text-gray-800 mb-1">
                  {member.name}
                </h3>

                {/* Designation */}
                <p className="text-sm md:text-base text-gray-600 font-raleway-regular mb-3">
                  {member.designation}
                </p>

                {/* Description */}
                <p className="text-xs md:text-sm text-gray-500 font-raleway-regular leading-relaxed">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUsSession4;
