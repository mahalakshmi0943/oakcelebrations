import React from "react";
import { Award, Calendar, Star, Building, BookOpen, CheckCircle } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";

// Combined and sorted list of all milestones
const allMilestones = [
  // Regular Milestones
  { year: "1946", title: "Affiliated to Andhra University Vizagpatnam", description: "Established with BE, in Civil, Electrical, and Mechanical Engineering.", icon: <Star />, color: "brand-gold", type: "standard" },
  { year: "1958", title: "Introduction of Integrated Courses", description: "Launched BE in Tele-Communication Engineering", icon: <BookOpen />, color: "brand-green", type: "standard" },
  { year: "1972", title: "Becomes JNTU, Kakinada", description: "Constituent College of JNTU Hydrabad", icon: <Building />, color: "brand-navy", type: "standard" },
  { year: "1989", title: "Launch of Computer Science", description: "The Computer Science and Engineering (CSE) branch was introduced.", icon: <BookOpen />, color: "brand-gold", type: "standard" },
  { year: "2003", title: "UGC Autonomous status and TEQIP Phase-I", description: "Selected for the Technical Education Quality Improvement Programme (TEQIP) Phase-I.", icon: <Award />, color: "brand-green", type: "standard" },
  { year: "2008", title: "Becomes University College of Engineering Kakinada", description: "Constituent College of JNTU Kakinada and Launch of B.Tech Petroleum and Petro Chemical Engineering", icon: <CheckCircle />, color: "brand-navy", type: "standard" },
  { year: "2012", title: "TEQIP Phase-II", description: "Further enhancement under TEQIP.", icon: <Award />, color: "brand-gold", type: "standard" },
  { year: "2013", title: "NBA Accrediation", description: "Accrediated by NBA for 5 UG Programs", icon: <Award />, color: "brand-green", type: "standard" },
  { year: "2017", title: "TEQIP Phase-III", description: "Continuing the quality improvement journey.", icon: <Award />, color: "brand-navy", type: "standard" },
  { year: "2018", title: "NBA Accrediation", description: "Accrediated by NBA for 10 UG Programs", icon: <Award />, color: "brand-gold", type: "standard" },
  { year: "2022", title: "NAAC 'A+' Grade", description: "Accredited with 'A+' Grade by NAAC.", icon: <Award />, color: "brand-green", type: "standard" },
  
  // Jubilee Milestones
  { year: "1971", title: "Silver Jubilee", description: "A celebration of 25 years of academic excellence.", icon: <Star color="silver" />, type: "jubilee" },
  { year: "1996", title: "Golden Jubilee", description: "Marking half a century of shaping engineering minds.", icon: <Star color="gold" />, type: "jubilee" },
  { year: "2006", title: "Diamond Jubilee", description: "Commemorating 60 years of commitment to education.", icon: <Star color="cyan" />, type: "jubilee" },
  { year: "2021", title: "Platinum Jubilee", description: "Celebrating 75 years of glorious history and contribution.", icon: <Star color="white" />, type: "jubilee" },
  { year: "2026", title: "OAK Jubilee", description: "OAK Jublie celebrations", icon: <Award />, color: "red", type: "jubilee" },
].sort((a, b) => parseInt(a.year) - parseInt(b.year)); // Sort all milestones chronologically

const MilestonesPage = () => {
  const getStandardColorClasses = (color) => {
    switch (color) {
      case "green": return { bg: "bg-green-600", border: "border-green-600", text: "text-green-600" };
      case "orange": return { bg: "bg-orange-600", border: "border-orange-600", text: "text-orange-600" };
      case "red": return { bg: "bg-red-700", border: "border-red-700", text: "text-red-700" };
      default: return { bg: "bg-gray-600", border: "border-gray-600", text: "text-gray-600" };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 mt-7">
      <Header />

      {/* Hero Section */}
      <section className="bg-brand-navy text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-brand-beige">Our Historic Journey</span>
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            A unified timeline of excellence, innovation, and celebration since 1946.
          </p>
        </div>
      </section>

      {/* Unified Timeline Section */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* The vertical timeline bar */}
            <div className="absolute left-4 md:left-1/2 -translate-x-1/2 h-full w-1 bg-gradient-to-b from-brand-green via-brand-gold to-brand-navy2 rounded-full"></div>

            {allMilestones.map((milestone, index) => {
              const isJubilee = milestone.type === 'jubilee';
              
              const standardColors = getStandardColorClasses(milestone.color);
              
              // Common alignment classes
              const isEvenOnDesktop = index % 2 === 0;
              const alignmentClasses = `relative mb-12 flex items-center w-full ${isEvenOnDesktop ? 'md:justify-start' : 'md:justify-end'}`;
              const contentPadding = isEvenOnDesktop ? 'md:pr-8' : 'md:pl-8';
              
              if (isJubilee) {
                return (
                  <div key={milestone.year} className={alignmentClasses}>
                    {/* Jubilee Card */}
                    <div className={`w-full md:w-5/12 ml-10 md:ml-0 ${contentPadding}`}>
                       <div className="bg-gray-800 text-white p-6 rounded-lg shadow-2xl border-l-4 border-yellow-400">
                         <p className="text-2xl font-bold text-yellow-400 mb-2">{milestone.year}</p>
                         <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                           {milestone.icon} <span className="ml-2">{milestone.title}</span>
                         </h3>
                         <p className="text-gray-300">{milestone.description}</p>
                       </div>
                    </div>
                    {/* Jubilee Circle on Timeline */}
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-white border-4 border-white shadow-lg ring-2 ring-yellow-400">
                      <Star size={18} />
                    </div>
                  </div>
                );
              }

              // Standard Milestone Card
              return (
                <div key={milestone.year} className={alignmentClasses}>
                  <div className={`w-full md:w-5/12 ml-10 md:ml-0 ${contentPadding}`}>
                    <p className={`text-2xl font-bold text-${milestone.color} mb-2`}>{milestone.year}</p>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                  {/* Standard Circle on Timeline */}
                  <div className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 bg-${milestone.color} rounded-full flex items-center justify-center text-white border-4 border-white shadow-md`}>
                    {milestone.icon}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default MilestonesPage;