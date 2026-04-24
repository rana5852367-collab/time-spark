import React from 'react';

const WatchVideo = ({ 
  src = "/example-1.mp4", // Default path
  poster, 
  isBackground = true, // Defaulting to true for a hero section
  caption = "Experience Craftsmanship" 
}) => {
  return (
    <div className="relative w-full overflow-hidden bg-black rounded-sm shadow-2xl">
      {/* Overlay for Background style */}
      {isBackground && (
        <div className="absolute inset-0 z-10 bg-black/30 flex items-center justify-center pointer-events-none">
          <h2 className="text-white text-3xl md:text-5xl font-extralight tracking-[0.2em] uppercase text-center px-4">
            {caption}
          </h2>
        </div>
      )}

      <video
        autoPlay={isBackground}
        loop={isBackground}
        muted={isBackground} // Browser requires muted to autoplay
        playsInline
        poster={poster}
        className={`w-full h-[80vh] object-cover ${isBackground ? 'min-h-[60vh]' : 'aspect-video'}`}
      >
        {/* Fixed "video" spelling below */}
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default WatchVideo;