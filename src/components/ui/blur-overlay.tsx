import React from "react";

interface BlurOverlayProps {
  blurAmount?: number;
  className?: string;
}

const BlurOverlay: React.FC<BlurOverlayProps> = ({
  blurAmount = 10,
  className,
}) => {
  return (
    <div
      className={`absolute top-0 left-0 w-full h-full pointer-events-none ${className}`}
      style={{
        backdropFilter: `blur(${blurAmount}px)`,
        WebkitBackdropFilter: `blur(${blurAmount}px)`,
        backgroundColor: "transparent",
      }}
    />
  );
};

export default BlurOverlay;
