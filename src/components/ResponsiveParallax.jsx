import React, { useState, useEffect } from "react";
import { Parallax } from "react-parallax";

const ResponsiveParallax = ({
  bgImage,
  strength = 800,
  children,
  className = "",
  mobileClassName = "",
  height = "100vh",
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (isMobile) {
    return (
      <div
        className={`${mobileClassName} cyber-overlay`}
        style={{
          minHeight: height,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <Parallax
      bgImage={bgImage}
      strength={strength}
      bgImageStyle={{
        objectFit: "cover",
        objectPosition: "center",
        width: "100%",
        height: "120%",
      }}
    >
      <div
        className="cyber-overlay"
        style={{
          minHeight: height,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          {children}
        </div>
      </div>
    </Parallax>
  );
};

export default ResponsiveParallax;
