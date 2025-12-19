import image1 from "../assets/1.jpg";
import image2 from "../assets/2.jpg";
import image3 from "../assets/3.jpg";
import image4 from "../assets/4.jpg";

const AboutUsSession5 = () => {
  const philosophyItems = [
    {
      image: image1,
      text: "Lấy người cao tuổi làm trung tâm",
    },
    {
      image: image2,
      text: "Chăm sóc bằng sự thấu hiểu",
    },
    {
      image: image3,
      text: "Kết nối gia đình – cộng đồng – khoa học",
    },
    {
      image: image4,
      text: "Mang lại cuộc sống an yên, ý nghĩa và trọn vẹn hơn",
    },
  ];

  return (
    <section className="w-full bg-pink-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-raleway-bold text-gray-800 mb-4 md:mb-6 text-center leading-tight">
          TRIẾT LÝ HOẠT ĐỘNG
        </h2>

        {/* Subtitle */}
        <p className="text-lg md:text-xl lg:text-2xl text-gray-800 font-raleway-regular mb-12 md:mb-16 text-center">
          Tôn trọng – Chăm sóc – Kết nối
        </p>

        {/* Images Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {philosophyItems.map((item, index) => (
            <div
              key={index}
              className="relative w-full aspect-[4/3] rounded-lg overflow-hidden group"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.text}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              {/* Dark overlay for better text readability */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300"></div>

              {/* Overlay Text */}
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <p className="text-white text-base md:text-lg lg:text-xl font-raleway-bold text-center leading-tight">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUsSession5;

