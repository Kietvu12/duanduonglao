import outside1 from "../assets/Outside1.png";
import outside2 from "../assets/Outside2.png";

const BlogSession2 = ({ onPostClick }) => {
  // Các bài viết với category tương ứng
  const contentBlocks = [
    {
      id: 1,
      title: "Khu vực ngoài trời",
      description:
        "Không gian ngoài trời rộng rãi, thoáng mát, giúp cư dân tận hưởng không khí trong lành và thư giãn tinh thần.",
      date: "07/11/2025",
      category: "Dịch vụ",
      image: outside1,
    },
    {
      id: 2,
      title: "Phòng sinh hoạt cộng đồng",
      description:
        "Khu vực sinh hoạt chung thoáng đãng, tiện nghi, nơi cư dân có thể trò chuyện và tham gia các hoạt động tập thể.",
      date: "07/11/2025",
      category: "Dịch vụ",
      image: outside2,
    },
    {
      id: 3,
      title: "Vườn cây & cảnh quan",
      description:
        "Vườn cây xanh mát, thích hợp cho các hoạt động đi dạo, thiền định và tập thể dục nhẹ nhàng.",
      date: "07/11/2025",
      category: "Đời sống",
      image: outside1,
    },
    {
      id: 4,
      title: "Khu vực nghỉ ngơi ngoài trời",
      description:
        "Ghế dài và khu vực nghỉ ngơi ngoài trời giúp cư dân thư giãn và tận hưởng không khí trong lành.",
      date: "07/11/2025",
      category: "Đời sống",
      image: outside2,
    },
  ];

  const sections = [
    { id: 1, title: "Tin tức & Hoạt động Dịch vụ", category: "Dịch vụ" },
    { id: 2, title: "Đời sống & Hoạt động thường nhật", category: "Đời sống" },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {sections.map((section, sectionIndex) => {
          // Lọc 2 bài viết đầu tiên theo category của section
          const filteredBlocks = contentBlocks
            .filter((block) => block.category === section.category)
            .slice(0, 2);

          return (
            <div
              key={section.id}
              className={sectionIndex > 0 ? "mt-20 md:mt-24" : ""}
            >
              {/* Section Title */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-raleway-bold text-gray-800 mb-12 md:mb-16 leading-tight">
                {section.title}
              </h2>

              {/* Content Blocks Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {filteredBlocks.map((block) => (
                  <div
                    key={block.id}
                    className="flex flex-col cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => onPostClick && onPostClick(block)}
                  >
                    {/* Image */}
                    <div className="w-full h-64 md:h-72 lg:h-80 overflow-hidden mb-4">
                      <img
                        src={block.image}
                        alt={block.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl md:text-2xl font-raleway-bold text-gray-800 mb-3">
                      {block.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm md:text-base text-gray-600 font-raleway-regular leading-relaxed">
                      {block.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BlogSession2;
