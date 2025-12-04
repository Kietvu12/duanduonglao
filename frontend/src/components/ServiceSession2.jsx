import AnimatedSection from "./AnimatedSection";

const ServiceSession2 = ({ onServiceClick }) => {
  const services = [
    {
      id: 1,
      title: "Chăm sóc Nội trú Toàn diện",
      shortDescription:
        "Dịch vụ chăm sóc nội trú 24/7 dành cho người cao tuổi, đảm bảo an toàn, thoải mái và được theo dõi sức khỏe liên tục theo từng nhu cầu cá nhân.",
      serviceDetails:
        "Chúng tôi xây dựng chế độ chăm sóc cá nhân hoá cho từng cư dân, bao gồm theo dõi sức khỏe định kỳ, hỗ trợ sinh hoạt hằng ngày, chăm sóc vệ sinh và theo dõi thuốc men. Đội ngũ điều dưỡng luôn túc trực để hỗ trợ kịp thời trong mọi tình huống, giúp các cụ an tâm và gia đình hoàn toàn tin tưởng.",
      offerings: [
        "Theo dõi sức khỏe 24/7",
        "Nhắc uống thuốc và kiểm tra sinh hiệu",
        "Hỗ trợ vệ sinh cá nhân hằng ngày",
        "Trợ giúp di chuyển và tập vận động nhẹ",
        "Chăm sóc đặc biệt cho người suy giảm trí nhớ",
        "Phòng ở sạch sẽ, thoáng mát và an toàn",
      ],
    },
    {
      id: 2,
      title: "Dinh dưỡng Khoa học Cho Người Cao Tuổi",
      shortDescription:
        "Thực đơn được thiết kế bởi chuyên gia dinh dưỡng, đảm bảo cân bằng dưỡng chất, phù hợp với các bệnh lý thường gặp ở người cao tuổi.",
      serviceDetails:
        "Chúng tôi cung cấp chế độ ăn uống theo từng tình trạng sức khỏe như tiểu đường, tim mạch, huyết áp, bệnh thận hoặc nhu cầu phục hồi sau bệnh. Thực phẩm luôn tươi mới, chế biến theo tiêu chuẩn an toàn, giúp các cụ ăn ngon miệng và khỏe mạnh hơn mỗi ngày.",
      offerings: [
        "Thực đơn thiết kế theo bệnh lý",
        "Đảm bảo dinh dưỡng và vệ sinh an toàn thực phẩm",
        "Chế độ ăn mềm – dễ nhai – dễ tiêu",
        "Kiểm soát khẩu phần cho người tiểu đường",
        "Bổ sung dưỡng chất cho người suy nhược",
        "Theo dõi đáp ứng dinh dưỡng định kỳ",
      ],
    },
    {
      id: 3,
      title: "Điều dưỡng & Chăm sóc Y tế Chuyên nghiệp",
      shortDescription:
        "Đội ngũ điều dưỡng giàu kinh nghiệm luôn đồng hành trong mọi hoạt động y tế: theo dõi sức khỏe, chăm sóc vết thương, hỗ trợ phục hồi sau bệnh.",
      serviceDetails:
        "Dịch vụ điều dưỡng được xây dựng theo quy trình y khoa chuẩn, từ đo sinh hiệu, xử lý vết thương, chăm sóc sau tai biến đến hỗ trợ phục hồi chức năng. Mọi can thiệp đều được thực hiện cẩn thận, nhẹ nhàng và an toàn tuyệt đối cho người cao tuổi.",
      offerings: [
        "Theo dõi huyết áp – đường huyết – nhịp tim",
        "Chăm sóc y tế sau tai biến hoặc phẫu thuật",
        "Chăm sóc vết thương – thay băng",
        "Hỗ trợ vật lý trị liệu phục hồi vận động",
        "Theo dõi thuốc và tuân thủ phác đồ điều trị",
        "Tư vấn y tế và báo cáo định kỳ cho gia đình",
      ],
    },
    {
      id: 4,
      title: "Đội ngũ Chăm sóc Tận Tâm",
      shortDescription:
        "Nhân viên chăm sóc giàu kinh nghiệm, thấu hiểu tâm lý và luôn đồng hành như người thân trong gia đình.",
      serviceDetails:
        "Mỗi thành viên trong đội ngũ chăm sóc đều được đào tạo bài bản về kỹ năng phục vụ người cao tuổi, xử lý tình huống và hỗ trợ các cụ trong cuộc sống hằng ngày. Chúng tôi luôn coi trọng sự ấm áp, kiên nhẫn và tôn trọng nhân phẩm của người lớn tuổi.",
      offerings: [
        "Trò chuyện và hỗ trợ tinh thần mỗi ngày",
        "Giúp ăn uống – tắm gội – thay đồ",
        "Hỗ trợ đi lại và vận động an toàn",
        "Nhắc nghỉ ngơi – uống thuốc đúng giờ",
        "Quan sát và báo cáo những thay đổi bất thường",
        "Đồng hành trong các hoạt động giải trí và trị liệu",
      ],
    },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16 md:space-y-20">
          {services.map((service) => (
            <div
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => onServiceClick && onServiceClick(service)}
            >
              {/* Left Column - Service Description (wider) */}
              <AnimatedSection
                delay={0}
                animation="fadeLeft"
                duration={800}
                className="lg:col-span-2"
              >
                <div className="space-y-4 md:space-y-6">
                  {/* Main Title */}
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-raleway-bold text-gray-800 leading-tight">
                    {service.title}
                  </h2>

                  {/* Short Description */}
                  <p className="text-base md:text-lg text-gray-600 font-raleway-regular leading-relaxed">
                    {service.shortDescription}
                  </p>

                  {/* Subtitle */}
                  <h3 className="text-xl md:text-2xl font-raleway-bold text-gray-800 mt-6 md:mt-8">
                    Chi tiết dịch vụ
                  </h3>

                  {/* Long Description */}
                  <p className="text-base md:text-lg text-gray-600 font-raleway-regular leading-relaxed">
                    {service.serviceDetails}
                  </p>
                </div>
              </AnimatedSection>

              {/* Right Column - Service Offerings (narrower) */}
              <AnimatedSection delay={100} animation="fadeRight" duration={800}>
                <div className="space-y-4">
                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-raleway-bold text-gray-800">
                    Hạng mục cung cấp
                  </h3>

                  {/* List */}
                  <ul className="space-y-3">
                    {service.offerings.map((offering, index) => (
                      <li
                        key={index}
                        className="text-sm md:text-base text-gray-500 font-raleway-regular"
                      >
                        {offering}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSession2;
