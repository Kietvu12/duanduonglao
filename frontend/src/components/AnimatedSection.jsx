import { useState, useEffect, useRef } from "react";

const AnimatedSection = ({
  children,
  delay = 0,
  className = "",
  animation = "fadeUp", // fadeUp, fadeDown, fadeLeft, fadeRight, scale, fade
  duration = 700,
  threshold = 0.1,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            if (delay > 0) {
              setTimeout(() => {
                setIsVisible(true);
              }, delay);
            } else {
              setIsVisible(true);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: threshold,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [delay, threshold]);

  const getAnimationClasses = () => {
    const baseClasses = `will-change-transform transition-all ease-out ${className}`;

    if (!isVisible) {
      switch (animation) {
        case "fadeUp":
          return `${baseClasses} opacity-0 translate-y-8`;
        case "fadeDown":
          return `${baseClasses} opacity-0 -translate-y-8`;
        case "fadeLeft":
          return `${baseClasses} opacity-0 -translate-x-8`;
        case "fadeRight":
          return `${baseClasses} opacity-0 translate-x-8`;
        case "scale":
          return `${baseClasses} opacity-0 scale-95`;
        case "fade":
          return `${baseClasses} opacity-0`;
        default:
          return `${baseClasses} opacity-0 translate-y-8`;
      }
    } else {
      switch (animation) {
        case "fadeUp":
        case "fadeDown":
        case "fadeLeft":
        case "fadeRight":
        case "fade":
          return `${baseClasses} opacity-100 translate-x-0 translate-y-0`;
        case "scale":
          return `${baseClasses} opacity-100 scale-100`;
        default:
          return `${baseClasses} opacity-100 translate-y-0`;
      }
    }
  };

  return (
    <div
      ref={sectionRef}
      className={getAnimationClasses()}
      style={{ transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;
