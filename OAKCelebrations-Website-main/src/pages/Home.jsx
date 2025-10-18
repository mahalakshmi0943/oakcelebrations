import React, { useState, useEffect, useRef } from "react";

import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  MapPin,
  Users,
  ArrowRight,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  Old1,
Old2,
Old3,
Old4,
Old5,
Old6,
Old7,
Old8,
Old9,
  CentralLibrary,
  CSEDpt,
  EEEDpt,
  ECEDpt,
  CivilDpt,
  MECHDpt,
  PETCHEMDpt,
  GYM,
  IRC,
  MBADpt,
  UCEK,
  ENTERANCE,
  JNTUK1946,
  JNTUK2008,
  JNTUK2025,
  NEP,
  CampusHero,
  OAK_TREE,
} from "../assets";
import Header from './Header';
import Footer from "./Footer";

const Homepage = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Video controls state
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const videoRef = useRef(null);
  const controlsTimeoutRef = useRef(null);

  // Sample college photos for the slider
  const collegePhotos = [
    { id: 1, src: Old1, alt: "College Campus View 1" },
    { id: 2, src: Old2, alt: "College Campus View 2" },
    { id: 3, src: Old3, alt: "College Campus View 3" },
    { id: 4, src: Old4, alt: "College Campus View 4" },
    { id: 5, src: Old5, alt: "College Campus View 5" },
    { id: 6, src: Old6, alt: "College Campus View 6" },
    { id: 7, src: Old7, alt: "College Campus View 7" },
    { id: 8, src: Old8, alt: "College Campus View 8" },
    
  ];

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % collegePhotos.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [collegePhotos.length]);

  // Video event handlers
  const handleVideoLoad = () => {
    setIsVideoLoaded(true);
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleMouseEnter = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
  };

  const handleMouseLeave = () => {
    controlsTimeoutRef.current = setTimeout(() => {
      setShowControls(false);
    }, 2000);
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % collegePhotos.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + collegePhotos.length) % collegePhotos.length
    );
  };

  const collegePhases = [
    {
      id: 1,
      logo: JNTUK1946,
      title: "College of Engineering, Vizagpatnam",
      period: "1946-1972",
      description:
        "Established on 16 July 1946, the College of Engineering at JNTU Kakinada began with 105 students and three core branches. Originally planned for Visakhapatnam, it was shifted to Kakinada due to WWII and later became home to notable alumni.",
    },
    {
      id: 2,
      logo: JNTUK2008,
      title: "JNTU College of Engineering, Kakinada",
      period: "1972-2008",
      description:
        "In 1972, the college became JNTU College of Engineering, Kakinada and gained autonomy in 2000. It celebrated its Golden and Diamond Jubilees in 1996 and 2006, and became the JNTUK campus in 2008 with major contributions through TEQIP.",
    },
    {
      id: 3,
      logo: JNTUK2025,
      title: "University College of Engineering Kakinada",
      period: "2008-2025",
      description: "Established in 1946 as The College of Engineering, Vizagpatnam, UCEK became autonomous in 2001 and a part of JNTU Kakinada in 2008.It is located on a 110-acre green campus in Kakinada, a city known for its cultural and educational heritage."
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Hero Section with Video Background */}
      <section className="relative h-screen overflow-hidden">
        {/* Video Background and Overlay */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setIsVideoLoaded(true)}
          poster={ENTERANCE}
        >
          <source src={CampusHero} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-brand-navy/30"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">

          {/* Flex container for Logo and Text */}
          <div className="flex flex-col items-center justify-center w-full gap-6">

            {/* Logo */}
            <div className="flex-shrink-0">
              <img
                src={OAK_TREE}
                alt="Oak Jubilee Logo"
                className="w-36 h-36 md:w-48 md:h-48 object-contain drop-shadow-[0_5px_15px_rgba(0,0,0,0.3)]"
              />
            </div>

            {/* Text Content */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight tracking-wide">
                <span className="text-brand-green">Oak </span>
                <span className="text-brand-gold">Jubilee</span>
                <br className="sm:hidden" />
                <br className="hidden sm:block" />
                <span className="text-3xl sm:text-4xl lg:text-5xl text-brand-beige/90">
                  Celebrations
                </span>
              </h1>

              <div className="mt-6 border-l-4 border-brand-gold font-bold pl-4 text-left">
                <p className="text-lg sm:text-xl text-brand-beige/90 leading-relaxed drop-shadow-md">
                  University College of Engineering Kakinada (A)
                </p>
                <p className="text-base sm:text-lg text-brand-beige/80 leading-relaxed drop-shadow-md">
                  Jawaharlal Nehru Technological University Kakinada
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Video Controls (Unchanged) */}
        <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 z-20 flex space-x-2">
          <button onClick={togglePlayPause} className="p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-all">
            {isVideoPlaying ? <Pause size={16} md:size={20} /> : <Play size={16} md:size={20} />}
          </button>
          <button onClick={toggleMute} className="p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-all">
            {isMuted ? <VolumeX size={16} md:size={20} /> : <Volume2 size={16} md:size={20} />}
          </button>
        </div>
      </section>

      {/* College Photos Slider */}
      <section className="py-16 bg-brand-beige/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-4xl font-bold mb-4 text-brand-navy"
            >
              Gallery
            </h2>
            <p className="text-xl text-brand-navy/80">
              Explore the beauty and heritage of our campus through these
              memorable captures
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {collegePhotos.map((photo) => (
                  <div key={photo.id} className="w-full flex-shrink-0">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-150 object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" style={{ color: "#1A8E00" }} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" style={{ color: "#1A8E00" }} />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-6 space-x-2">
              {collegePhotos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? "w-8" : ""
                    }`}
                  style={{
                    backgroundColor:
                      index === currentSlide ? "#1A8E00" : "#d1d5db",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Three Phases */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-4xl font-bold mb-4 text-brand-green"
            >
              Our Glorious Journey
            </h2>
            <p className="text-xl text-brand-navy/80 max-w-3xl mx-auto">
              Witness the remarkable evolution of our institution through three
              distinct phases of growth, innovation, and academic excellence
              spanning nearly eight decades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {collegePhases.map((phase, index) => (
              <div key={phase.id} className="group relative">
                <div
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-8 border-t-4 group-hover:transform group-hover:-translate-y-2"
                  style={{
                    borderTopColor:
                      index === 0
                        ? "#084F3F"
                        : index === 1
                          ? "#B79148"
                          : "#132F41",
                  }}
                >
                  <div className="text-center mb-6">
                    <img
                      src={phase.logo}
                      alt={`${phase.title} Logo`}
                      className="w-20 h-20 mx-auto mb-4 rounded-full shadow-md"
                    />
                    <div
                      className="text-sm font-semibold px-3 py-1 rounded-full inline-block mb-3"
                      style={{
                        backgroundColor:
                          index === 0
                            ? "#084F3F"
                            : index === 1
                              ? "#B79148"
                              : "#132F41",
                        color: "white",
                      }}
                    >
                      {phase.period}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-center text-gray-800">
                    {phase.title}
                  </h3>
                  <p className="text-gray-600 text-justify leading-relaxed">
                    {phase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="/legacy"
              className="inline-flex items-center px-8 py-4 bg-brand-navy text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Learn More About the UCEK Legacy
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Workshop Section */}
      <section
        id="workshop"
        className="py-20 bg-gradient-to-br from-orange-50 to-red-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div
                className="inline-flex items-center bg-brand-gold text-white px-4 py-2 rounded-full text-sm font-semibold mb-6"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Featured Workshop
              </div>
              <h2
                className="text-4xl font-bold mb-6 text-brand-navy/90"
              >
                Role of National Education Policy-2020 in Swarna Andhra and
                Viksit Bharat 2047
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Join us for an enlightening workshop exploring how NEP-2020 will
                shape the future of education in Andhra Pradesh and contribute
                to India's vision of becoming a developed nation by 2047. Our
                distinguished speakers will share insights on transformative
                educational reforms and their implementation strategies.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mr-4 bg-brand-gold"
                  >
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">
                      Expert Speakers
                    </div>
                    <div className="text-gray-600">Industry Leaders</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mr-4 bg-brand-green"
                  >
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">Location</div>
                    <div className="text-gray-600">
                      1979-83 Alumni Auditorium
                    </div>
                  </div>
                </div>
              </div>

              <a
                href="/workshop-nep"
                className="inline-flex items-center px-8 py-4 bg-brand-green text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                View Speaker Details
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8">
                <img
                  src={NEP}
                  alt="NEP 2020 Workshop"
                  className="w-full h-64 object-contain rounded-xl mb-6"
                />
                <div className="text-center">
                  <h3
                    className="text-xl font-bold mb-2 text-brand-navy/90"
                  >
                    Workshop Highlights
                  </h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>Policy Implementation Strategies</li>
                    <li>Technology Integration in Education</li>
                    <li>Skill Development & Industry Connect</li>
                    <li>Research & Innovation Framework</li>
                  </ul>
                </div>
              </div>
              <div
                className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl opacity-20 bg-brand-gold"
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Homepage;