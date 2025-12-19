import aboutUsSession2Image from "../assets/Aboutus_session2.png";

const AboutUsSession2 = () => {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Text Content (Sứ mệnh và Tầm nhìn) */}
          <div className="space-y-12 md:space-y-16">
            {/* Sứ mệnh Section */}
            <div className="space-y-6">
              {/* Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-raleway-bold text-gray-800 leading-tight">
                SỨ MỆNH
              </h2>

              {/* Description */}
              <p className="text-base md:text-lg text-gray-600 font-raleway-regular leading-relaxed">
                Mang đến môi trường chăm sóc toàn diện, an toàn và nhân văn cho người cao tuổi; đáp ứng đầy đủ nhu cầu chăm sóc sức khỏe, phục hồi chức năng, dinh dưỡng, tinh thần và xã hội; đồng thời xây dựng một cộng đồng sống thân thiện, tôn trọng và phát huy giá trị của người cao tuổi trong xã hội hiện đại.
              </p>
            </div>

            {/* Tầm nhìn Section */}
            <div className="space-y-6">
              {/* Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-raleway-bold text-gray-800 leading-tight">
                TẦM NHÌN
              </h2>

              {/* Description */}
              <p className="text-base md:text-lg text-gray-600 font-raleway-regular leading-relaxed">
                Trở thành viện dưỡng lão kiểu mẫu hàng đầu Việt Nam và vươn tầm khu vực, dẫn đầu về chất lượng chăm sóc người cao tuổi; ứng dụng hiệu quả khoa học – công nghệ trong chăm sóc dài hạn và phục hồi chức năng; xây dựng môi trường sống an toàn, thân thiện và nhân văn, nơi người cao tuổi được tôn trọng, kết nối và tận hưởng cuộc sống ý nghĩa.
              </p>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative">
            <img
              src={aboutUsSession2Image}
              alt="Đội ngũ nhân viên y tế"
              className="w-full h-auto rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSession2;
