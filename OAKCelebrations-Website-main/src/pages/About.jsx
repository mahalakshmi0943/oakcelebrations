// src/pages/About.jsx

import React from 'react';
import {
  BookOpen,
  Target,
  Eye,
  Award,
  Building,
  Trophy,
  Star,
  Library,
  Users,
  Lightbulb,
  GraduationCap,
  ChevronRight
} from 'lucide-react';
import {
  UCEK,
  JNTUK2025,
  CentralLibrary,
  GYM,
  IRC,
} from '../assets'; // Make sure all assets are correctly imported and available in an index.js barrel file if possible
import Header from './Header'; // Corrected path
import Footer from './Footer'; // Corrected path

// --- Data Moved to Constants for Clarity and Maintainability ---

const stats = [
  { value: '1946', label: 'Year Established' },
  { value: '110+', label: 'Acres of Campus' },
  { value: '25,000+', label: 'Global Alumni' },
  { value: '80+', label: 'Years of Excellence' },
];

const academicPrograms = [
  {
    category: "Undergraduate Programs",
    programs: [
      "Computer Science & Engineering",
      "Electronics & Communication Engineering",
      "Electrical & Electronics Engineering",
      "Mechanical Engineering",
      "Civil Engineering",
    ],
    icon: <BookOpen />,
    color: "brand-green"
  },
  {
    category: "Postgraduate Programs",
    programs: [
      "M.Tech in Various Specializations",
      "Master of Business Administration (MBA)",
      "Master of Computer Applications (MCA)",
    ],
    icon: <GraduationCap />,
    color: "brand-gold"
  }
];

const accreditations = [
    { title: "NAAC A+", description: "National Assessment and Accreditation Council (2023)", icon: <Award />, color: "brand-green" },
    { title: "NBA Accredited", description: "National Board of Accreditation for Engineering Programs", icon: <Star />, color: "brand-gold" },
    { title: "NIRF Ranked", description: "National Institutional Ranking Framework Recognition", icon: <Trophy />, color: "brand-navy" },
    { title: "Autonomous Status", description: "Granted Autonomous Status since 2001", icon: <Building />, color: "brand-green" },
];

const facilities = [
  { name: "Central Library", description: "A state-of-the-art library with vast digital and print resources.", image: CentralLibrary, features: ["Digital Resources", "Research Journals", "Study Spaces"] },
  { name: "Research Centers", description: "Advanced facilities promoting innovation and technological development.", image: IRC, features: ["Modern Labs", "Industry Collaboration", "Patent Filing"] },
  { name: "Sports Complex", description: "Comprehensive facilities promoting physical fitness and recreation.", image: GYM, features: ["Indoor & Outdoor Sports", "Fitness Center", "Swimming Pool"] },
  { name: "Hostel Facilities", description: "Comfortable and secure accommodation with modern amenities.", image: UCEK, features: ["Wi-Fi Enabled", "Mess Facilities", "24/7 Security"] }
];

const studentActivities = [
    { name: "Student Clubs", icon: <Users />, color: "brand-green" },
    { name: "Sports Events", icon: <Trophy />, color: "brand-gold" },
    { name: "Cultural Fests", icon: <Star />, color: "brand-navy" },
    { name: "Technical Events", icon: <Lightbulb />, color: "brand-green" },
    { name: "Academic Clubs", icon: <BookOpen />, color: "brand-gold" },
    { name: "Competitions", icon: <Award />, color: "brand-navy" },
];


const AboutPage = () => {
  return (
    <div className="bg-white text-brand-navy">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-brand-navy text-white py-24 md:py-32">
        <div className="absolute inset-0">
          <img src={UCEK} alt="UCEK Campus" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brand-beige">About UCEK</h1>
          <p className="mt-4 text-xl text-brand-beige/80 max-w-3xl mx-auto">
            Discover the story, mission, and values of the University College of Engineering Kakinada, a cornerstone of technical education in Andhra Pradesh.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="pr-0 lg:pr-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-green mb-6">Our Story</h2>
            <p className="text-lg text-brand-navy/80 leading-relaxed mb-4">
              Founded on July 16, 1946, the University College of Engineering Kakinada (UCEK) began its journey as the College of Engineering, Vizagpatnam. Born from a vision to foster technical expertise in the region, the institution was initially planned for Visakhapatnam but found its home in the historic city of Kakinada.
            </p>
            <p className="text-lg text-brand-navy/80 leading-relaxed">
              Over the decades, UCEK has grown from its initial intake of 105 students to become a premier autonomous institution under Jawaharlal Nehru Technological University Kakinada (JNTUK). Situated on a sprawling 110-acre green campus, it stands as a testament to enduring academic excellence and a commitment to shaping the future of engineering.
            </p>
          </div>
          <div>
            <img src={JNTUK2025} alt="Oak Jubilee Logo" className="w-full h-auto max-w-md mx-auto rounded-xl" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-brand-beige/30 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map(stat => (
              <div key={stat.label}>
                <p className="text-4xl md:text-5xl font-bold text-brand-green">{stat.value}</p>
                <p className="mt-2 text-lg text-brand-navy/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-green">Academic Programs</h2>
            <p className="mt-4 text-xl text-brand-navy/80">Comprehensive educational offerings across multiple disciplines.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {academicPrograms.map((program, index) => (
              <div key={index} className={`bg-white rounded-2xl shadow-lg p-8 border-t-4 border-${program.color}`}>
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 bg-${program.color}`}>
                    {React.cloneElement(program.icon, { className: "w-6 h-6 text-white" })}
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy">{program.category}</h3>
                </div>
                <ul className="space-y-3">
                  {program.programs.map((prog, idx) => (
                    <li key={idx} className="flex items-center text-brand-navy/90">
                      <ChevronRight className={`w-5 h-5 mr-2 text-${program.color}`} />
                      {prog}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Accreditations Section */}
      <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-16">
                  <h2 className="text-3xl lg:text-4xl font-bold text-brand-navy">Accreditations & Recognition</h2>
                  <p className="mt-4 text-xl text-brand-navy/80">Our commitment to quality education, recognized by premier bodies.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {accreditations.map(acc => (
                      <div key={acc.title} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                          <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-${acc.color}`}>
                              {React.cloneElement(acc.icon, { className: "w-8 h-8 text-white" })}
                          </div>
                          <h3 className="font-bold text-brand-navy text-lg mb-2">{acc.title}</h3>
                          <p className="text-brand-navy/70 text-sm">{acc.description}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Facilities Section */}
      <section className="py-16 lg:py-24 bg-brand-beige/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-green">Campus Life & Facilities</h2>
            <p className="mt-4 text-xl text-brand-navy/80">A vibrant campus with world-class infrastructure for holistic development.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((facility) => (
              <div key={facility.name} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div className="h-56 overflow-hidden">
                  <img src={facility.image} alt={facility.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-brand-navy">{facility.name}</h3>
                  <p className="text-brand-navy/80 mb-4">{facility.description}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {facility.features.map((feature) => (
                      <div key={feature} className="flex items-center text-sm text-brand-navy/90">
                        <div className="w-2 h-2 rounded-full mr-2 bg-brand-green"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16">
            <h3 className="text-3xl font-bold text-center mb-12 text-brand-gold">Student Activities</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {studentActivities.map(activity => (
                    <div key={activity.name} className="text-center">
                        <div className={`w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center bg-${activity.color}/10`}>
                            {React.cloneElement(activity.icon, { className: `w-8 h-8 text-${activity.color}` })}
                        </div>
                        <h4 className="font-semibold text-brand-navy">{activity.name}</h4>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AboutPage;
