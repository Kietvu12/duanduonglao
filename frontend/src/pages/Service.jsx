import { useState } from "react";
import ServiceSession1 from "../components/ServiceSession1";
import ServiceSession2 from "../components/ServiceSession2";
import ServiceSession3 from "../components/ServiceSession3";
import ServiceSession4 from "../components/ServiceSession4";
import ServiceDetail from "../components/ServiceDetail";
import AnimatedSection from "../components/AnimatedSection";

const Service = () => {
  const [selectedService, setSelectedService] = useState(null);

  const handleServiceClick = (service) => {
    setSelectedService(service);
  };

  const handleBack = () => {
    setSelectedService(null);
  };

  return (
    <div className="min-h-screen">
      {/* Session1 không cần animation vì là hero section */}
      <ServiceSession1 />
      {selectedService ? (
        <AnimatedSection delay={0} animation="fadeUp" duration={700}>
          <ServiceDetail service={selectedService} onBack={handleBack} />
        </AnimatedSection>
      ) : (
        <AnimatedSection delay={0} animation="fadeUp" duration={700}>
          <ServiceSession2 onServiceClick={handleServiceClick} />
        </AnimatedSection>
      )}
      <AnimatedSection delay={100} animation="fadeLeft" duration={800}>
        <ServiceSession3 />
      </AnimatedSection>
      <AnimatedSection delay={0} animation="scale" duration={900}>
        <ServiceSession4 />
      </AnimatedSection>
    </div>
  );
};

export default Service;
