import { useState, useEffect } from "react";
import AmenitySession1 from "../components/AmenitySession1";
import AmenitySession2 from "../components/AmenitySession2";
import AmenitySession3 from "../components/AmenitySession3";
import AmenitySession4 from "../components/AmenitySession4";
import AmenitySession5 from "../components/AmenitySession5";
import RoomDetail from "../components/RoomDetail";
import AnimatedSection from "../components/AnimatedSection";

const Amenity = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);

  useEffect(() => {
    console.log("selectedRoom changed:", selectedRoom);
    console.log("selectedRoom modelPath:", selectedRoom?.modelPath);
  }, [selectedRoom]);

  const handleRoomClick = (room) => {
    console.log("Room clicked:", room);
    console.log("Room modelPath:", room.modelPath);
    console.log("Current selectedRoom before update:", selectedRoom);
    // Tạo object mới hoàn toàn để đảm bảo React detect được sự thay đổi
    const newRoom = {
      id: room.id,
      image: room.image,
      modelPath: room.modelPath,
      title: room.title,
      description: room.description,
    };
    console.log("Setting new room:", newRoom);
    setSelectedRoom(newRoom);
  };

  const handleBack = () => {
    setSelectedRoom(null);
  };

  return (
    <div className="min-h-screen">
      {/* Session1 không cần animation vì là hero section */}
      <AmenitySession1 />
      {selectedRoom ? (
        <AnimatedSection delay={0} animation="fadeUp" duration={700}>
          <RoomDetail
            key={selectedRoom.id}
            room={selectedRoom}
            onBack={handleBack}
          />
        </AnimatedSection>
      ) : (
        <AnimatedSection delay={0} animation="fadeUp" duration={700}>
          <AmenitySession2 onRoomClick={handleRoomClick} />
        </AnimatedSection>
      )}
      <AnimatedSection delay={100} animation="fadeLeft" duration={800}>
        <AmenitySession3 />
      </AnimatedSection>
      <AnimatedSection delay={0} animation="fadeRight" duration={800}>
        <AmenitySession4 />
      </AnimatedSection>
      <AnimatedSection delay={150} animation="scale" duration={900}>
        <AmenitySession5 />
      </AnimatedSection>
    </div>
  );
};

export default Amenity;
