import event1 from "../assets/event_1.jpg";
import event2 from "../assets/event_2.jpg";
import event3 from "../assets/event_3.jpg";
import event4 from "../assets/event_4.jpg";
import event5 from "../assets/event_5.jpg";

const Session5 = () => {
  const events = [
    {
      id: 1,
      image: event1,
      category: "SỰ KIỆN",
      title: "Tiệc Mùa Hè Trong Vườn",
      date: "15/07/2024",
      description:
        "Sự kiện đặc biệt sắp tới! Hãy tham gia cùng chúng tôi trong ngày hội mùa hè với âm nhạc, trò chơi và tiếng cười. Gia đình và bạn bè đều được chào đón!",
    },
    {
      id: 2,
      image: event2,
      category: "TIN TỨC",
      title: "Chương Trình Trị Liệu Mới Sắp Ra Mắt",
      date: "20/07/2024",
      description:
        "Chúng tôi sắp ra mắt chương trình trị liệu thú cưng mới, giúp cải thiện tinh thần và giảm căng thẳng cho cư dân. Đăng ký ngay để được tham gia!",
    },
    {
      id: 3,
      image: event3,
      category: "THÔNG BÁO",
      title: "Lễ Kỷ Niệm 20 Năm Sắp Đến",
      date: "25/07/2024",
      description:
        "Viện dưỡng lão Golden Years tự hào tổ chức lễ kỷ niệm 20 năm mang đến dịch vụ chăm sóc tận tâm cho cộng đồng. Mời quý vị cùng tham dự!",
    },
    {
      id: 4,
      image: event4,
      category: "SỰ KIỆN",
      title: "Hội Thảo Sức Khỏe & Thể Chất Tháng Tới",
      date: "05/08/2024",
      description:
        "Hội thảo hàng tháng về dinh dưỡng, luyện tập thể dục và chăm sóc sức khỏe tinh thần dành cho người cao tuổi. Đăng ký tham gia ngay hôm nay!",
    },
    {
      id: 5,
      image: event5,
      category: "TIN TỨC",
      title: "Chương Trình Hỗ Trợ Cộng Đồng Sắp Khởi Động",
      date: "10/08/2024",
      description:
        "Chương trình mới của chúng tôi sắp khởi động nhằm hỗ trợ chăm sóc người cao tuổi tại các khu vực còn hạn chế về dịch vụ. Hãy theo dõi để cập nhật!",
    },
  ];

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="w-full h-64 md:h-72 overflow-hidden flex-shrink-0">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Content */}
              <div className="p-6 bg-[#FFF9FB] flex-1 rounded-b-xl flex flex-col">
                {/* Category */}
                <div className="text-primary font-raleway-regular text-xs md:text-sm uppercase mb-2">
                  {event.category}
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-raleway-bold text-gray-800 mb-2 min-h-[3rem] md:min-h-[3.5rem]">
                  {event.title}
                </h3>

                {/* Date */}
                {event.date && (
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs md:text-sm text-gray-500 font-raleway-regular">
                      {event.date}
                    </span>
                  </div>
                )}

                {/* Description */}
                <p className="text-sm md:text-base text-gray-600 font-raleway-regular mb-4 leading-relaxed flex-1">
                  {event.description}
                </p>

                {/* Read More Link */}
                <a
                  href="#"
                  className="inline-flex items-center text-primary font-raleway-regular text-sm md:text-base hover:underline mt-auto"
                >
                  Xem thêm →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Session5;
