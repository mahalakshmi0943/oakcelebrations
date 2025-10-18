// GlimpseOfUCEK.jsx
import React from "react";
import video from '../assets/CampusVideo.mp4';
import Header from "./Header";
import Footer from "./Footer";
const GlimpseOfUCEK = () => {
  const videoRef = React.useRef(false);

  const unmuteVideo = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
    }
  };

  return (
    <>
    <Header/>
    
    <section className="relative bg-gray-900 py-12 mt-7">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">A Glimpse of UCEK</h2>
        <p className="text-lg text-gray-300 mb-8 max-w-3xl mx-auto">
          Experience the beauty and grandeur of University College of Engineering, Kakinada through this aerial view.
        </p>

        {/* Video Container */}
        <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl border-4 border-gray-800">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted // Required for autoplay
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Unmute Button (appears over video) */}
          <button
            onClick={unmuteVideo}
            className="absolute bottom-4 right-4 bg-white text-black px-4 py-2 rounded-md text-sm font-semibold hover:bg-gray-200 transition"
          >
            Unmute
          </button>
        </div>
      </div>
    </section>
    <Footer></Footer>
    </>
  );
};

export default GlimpseOfUCEK;