import aboutUsSession2Image from "../assets/Aboutus_session2.png";
import AnimatedSection from "./AnimatedSection";

const AboutUsSession2 = () => {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Text Content */}
          <AnimatedSection delay={0} animation="fadeLeft" duration={800}>
            <div className="space-y-6">
              {/* Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-raleway-bold text-gray-800 leading-tight">
                TẦM NHÌN
              </h2>

              {/* Description */}
              <p className="text-base md:text-lg text-gray-600 font-raleway-regular leading-relaxed">
                Tầm nhìn của chúng tôi là xây dựng một hệ sinh thái giáo dục
                hiện đại, nơi mọi trẻ em đều có cơ hội tiếp cận kiến thức theo
                cách tự nhiên, trực quan và đầy hứng thú. Chúng tôi tin rằng học
                tập không chỉ nằm trong sách vở, mà phải được tạo nên từ trải
                nghiệm, sự chủ động và niềm vui khám phá. Bằng việc kết hợp công
                nghệ với phương pháp giáo dục sáng tạo, chúng tôi hướng tới việc
                tạo ra môi trường học tập thông minh – nơi mỗi bài học đều trở
                thành một cuộc phiêu lưu, giúp trẻ phát triển tư duy, cảm xúc và
                kỹ năng một cách toàn diện.
              </p>
            </div>
          </AnimatedSection>

          {/* Right Side - Image */}
          <AnimatedSection delay={100} animation="fadeRight" duration={800}>
            <div className="relative">
              <img
                src={aboutUsSession2Image}
                alt="Đội ngũ nhân viên y tế"
                className="w-full h-auto rounded-lg object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSession2;
