// src/pages/Legacy.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, ArrowRight, Feather } from 'lucide-react';
import {
  JNTUK1946,
  JNTUK2008,
  JNTUK2025,
  ENTERANCE,
  LAKKARAJUGARU
} from "../assets";
import Header from './Header';
import Footer from './Footer';

const Legacy = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-brand-navy text-white py-24 md:py-32">
        <div className="absolute inset-0">
          <img src={ENTERANCE} alt="UCEK Entrance" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brand-beige">An Enduring Legacy</h1>
          <p className="mt-4 text-xl text-brand-beige/80 max-w-3xl mx-auto">
            For over 80 years, UCEK has been a crucible of innovation, leadership, and engineering excellence that has shaped generations.
          </p>
        </div>
      </section>

      <section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center group">
              <div className="bg-white rounded-full p-6 shadow-lg mx-auto mb-4 w-32 h-32 flex items-center justify-center group-hover:shadow-2xl transition-all duration-300">
                <img src={JNTUK1946} alt="1946 Logo" className="w-20 h-20 rounded-full" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">1946-1972</h3>
              <p className="text-gray-600">The College of Engineering, Vizagpatnam</p>
            </div>
            <div className="text-center group">
              <div className="bg-white rounded-full p-6 shadow-lg mx-auto mb-4 w-32 h-32 flex items-center justify-center group-hover:shadow-2xl transition-all duration-300">
                <img src={JNTUK2008} alt="2008 Logo" className="w-20 h-20 rounded-full" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">1972-2008</h3>
              <p className="text-gray-600">JNTU College of Engineering</p>
            </div>
            <div className="text-center group">
              <div className="bg-white rounded-full p-6 shadow-lg mx-auto mb-4 w-32 h-32 flex items-center justify-center group-hover:shadow-2xl transition-all duration-300">
                <img src={JNTUK2025} alt="2025 Logo" className="w-20 h-20 rounded-full" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">2008-Present</h3>
              <p className="text-gray-600">University College of Engineering kakinada</p>
            </div>
          </div>
      </section>

      {/* Journey of Excellence Section */}
      <section className="py-16 lg:py-24 bg-brand-beige/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
              <Feather className="w-16 h-16 mx-auto text-brand-gold mb-6" />
              <h2 className="text-3xl lg:text-4xl font-bold text-brand-navy">Journey of Excellence Since 1946</h2>
          </div>

          <div className="grid grid-cols-1 gap-8 text-lg text-brand-navy/80 leading-relaxed">
              <div className="lg:col-span-2 space-y-4 bg-white p-8 rounded-xl shadow-md">
                  <p>
                      University College of Engineering Kakinada (Autonomous), JNTU Kakinada was originally ‘The College of Engineering, Vizagpatnam’ at the time of its establishment in the year 1946 by Government of the Composite Madras State.
                  </p>
                  <p>
                    During World War II, after the bombing of Visakhapatnam by the Japanese planes on April 6th,1942, the Andhra University was shifted to temporary premises in Guntur for the academic sessions to continue without interruption. During that transplantation phase, the University received permission from the Madras Presidency for opening the much sought after engineering college. The college was opened in sheds at Kakinada as an expedient measure.
                  </p>
                  <p>
                      Prof. A. Viswanath, MSc (Engg) (Lond)., First Principal (July 1946 - March 1947), from our college, he was trasfered to Arthur Hope College of Technology, Coimbatore as the 3rd Principal (Apr 1947 - Sep 1950). Under his able guidance, a new research scheme "Development of heavy duty parts of internal combustion engines bv precision casting, lost wax and centrifugal processes." sanctioned to the Arthur Hope College of Technology, Coimbatore by the Indian Council of Scientific & Industrial Research on March 18, 1950.
                  </p>
                  <p>
                      Prof. VH Sadarangani, BSc(Edin)., MIE., Second Principal (Apr 1947 - 1952), interestingly, earlier he was Second Principal (Dec 1946 - Apr 1947) for Arthur Hope College of Technology, Coimbatore.
                  </p>
                  <p>
                    It is now a sprawling campus of 110 acres, green with mango trees in the fast developing Port city of Kakinada. Kakinada has a rich political literacy and cultural heritage passed on through generations. This college became a constituent College of the Jawaharlal Nehru Technological University, Hyderabad w.e.f 02-10-1972. The College has become autonomous in the year 2001. On 20th August, 2008 it became a constituent College for the newly established JAWAHARLAL NEHRU TECHNOLOGICAL UNIVERSITY KAKINADA.
                  </p>
              </div>
          </div>
        </div>
      </section>

      {/* Dr. Lakka Raju Subba Rau Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-2xl p-2 border-4 border-brand-gold">
                        <img src={LAKKARAJUGARU} alt="Dr. Lakka Raju Subba Rau" className="w-full h-auto object-cover rounded-lg" />
                    </div>
                </div>
                <div className="lg:col-span-3">
                    <p className="font-semibold text-brand-gold">A Visionary Leader</p>
                    <h2 className="text-3xl lg:text-4xl font-bold text-brand-navy mt-2 mb-6">Dr. Lakka Raju Subba Rau</h2>
                    <div className="space-y-4 text-lg text-brand-navy/80 leading-relaxed">
                        <p>
                            Dr. Lakka Raju Subba Rau was a distinguished alumnus and a pivotal figure in the history of our institution. His contributions extended beyond academia into significant industrial and national development projects.
                        </p>
                        <p>
                            His leadership and vision have left an indelible mark on the college, inspiring generations of engineers to strive for excellence and contribute meaningfully to society. We honor his immense contributions and enduring legacy.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Call to Action Section */}
       <section className="py-16 lg:py-24 bg-brand-beige/30">
        <div className="max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col">
                    <Users className="w-10 h-10 text-brand-green mb-4" />
                    <h3 className="text-2xl font-bold text-brand-navy mb-2">Our Distinguished Alumni</h3>
                    <p className="text-brand-navy/80 mb-6 flex-grow">
                        Explore the stories of graduates who have become leaders and innovators across the globe.
                    </p>
                    <button 
                        onClick={() => navigate('/distinguished-alumni')}
                        className="mt-auto inline-flex items-center font-semibold text-brand-green hover:text-brand-gold transition-colors"
                    >
                        Meet Our Alumni <ArrowRight className="ml-2 w-5 h-5" />
                    </button>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col">
                    <BookOpen className="w-10 h-10 text-brand-green mb-4" />
                    <h3 className="text-2xl font-bold text-brand-navy mb-2">Historic Milestones</h3>
                    <p className="text-brand-navy/80 mb-6 flex-grow">
                        Journey through the key moments that have defined our institution's history.
                    </p>
                    <button 
                        onClick={() => navigate('/milestones')}
                        className="mt-auto inline-flex items-center font-semibold text-brand-green hover:text-brand-gold transition-colors"
                    >
                        View Our Timeline <ArrowRight className="ml-2 w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Legacy;
