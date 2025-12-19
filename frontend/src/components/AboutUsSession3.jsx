const AboutUsSession3 = () => {
  const coreValues = [
    {
      title: "Nhân ái",
      description:
        "Tôn trọng, thấu hiểu và đồng hành với người cao tuổi bằng sự tử tế và lòng trắc ẩn.",
    },
    {
      title: "Chuyên nghiệp",
      description:
        "Cung cấp dịch vụ chăm sóc dựa trên tiêu chuẩn chuyên môn, quy trình chuẩn và đội ngũ nhân lực tận tâm.",
    },
    {
      title: "An toàn & Chất lượng",
      description:
        "Đảm bảo mọi hoạt động chăm sóc đều hướng tới an toàn tối đa và chất lượng bền vững.",
    },
    {
      title: "Hợp tác & Chia sẻ",
      description:
        "Phối hợp chặt chẽ với gia đình, cộng đồng và các tổ chức chuyên môn để nâng cao hiệu quả chăm sóc.",
    },
    {
      title: "Đổi mới & Phát triển",
      description:
        "Không ngừng cải tiến mô hình chăm sóc, ứng dụng công nghệ và nâng cao trình độ nhân lực để đáp ứng nhu cầu ngày càng cao của xã hội.",
    },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-raleway-bold text-gray-800 mb-12 md:mb-16 leading-tight">
          GIÁ TRỊ CỐT LÕI
        </h2>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Events */}
          <div className="space-y-12 md:space-y-16">
            {coreValues.map((value, index) => (
              <div key={index} className="relative pl-20 md:pl-32">
                {/* Timeline Dot */}
                <div className="absolute left-6 md:left-10 top-2 w-4 h-4 bg-primary rounded-full z-10"></div>

                {/* Connecting Line - starts below the dot, ends before next dot */}
                {index < coreValues.length - 1 && (
                  <>
                    {/* Line for mobile - centered on circle: left-6 (24px) + w-4/2 (8px) - w-0.5/2 (1px) = 31px */}
                    <div
                      className="absolute left-[31px] top-6 w-0.5 bg-gray-300 z-0 md:hidden"
                      style={{
                        height: "calc(100% + 2rem)",
                      }}
                    ></div>
                    {/* Line for desktop - centered on circle: left-10 (40px) + w-4/2 (8px) - w-0.5/2 (1px) = 47px */}
                    <div
                      className="absolute left-[47px] top-6 w-0.5 bg-gray-300 z-0 hidden md:block"
                      style={{
                        height: "calc(100% + 3rem)",
                      }}
                    ></div>
                  </>
                )}

                {/* Content */}
                <div className="space-y-2 md:space-y-3">
                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-raleway-bold text-gray-800 leading-tight">
                    {value.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base md:text-lg text-gray-600 font-raleway-regular leading-relaxed max-w-3xl">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSession3;
