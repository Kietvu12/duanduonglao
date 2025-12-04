import AboutUsSession1 from "../components/AboutUsSession1";
import AboutUsSession2 from "../components/AboutUsSession2";
import AboutUsSession3 from "../components/AboutUsSession3";
import AboutUsSession4 from "../components/AboutUsSession4";
import AnimatedSection from "../components/AnimatedSection";

const AboutUs = () => {
  return (
    <div className="min-h-screen">
      {/* Session1 không cần animation vì là hero section */}
      <AboutUsSession1 />
      <AnimatedSection delay={0} animation="fadeLeft" duration={800}>
        <AboutUsSession2 />
      </AnimatedSection>
      <AnimatedSection delay={0} animation="fadeUp" duration={700}>
        <AboutUsSession3 />
      </AnimatedSection>
      <AnimatedSection delay={0} animation="scale" duration={900}>
        <AboutUsSession4 />
      </AnimatedSection>
    </div>
  );
};

export default AboutUs;
