// src/pages/WorkshopPage.jsx

import React from 'react';
import { Calendar, Clock, MapPin, Mic, Coffee, Users, BookOpen } from 'lucide-react';
import Header from './Header'; // Ensure correct path
import Footer from './Footer'; // Ensure correct path

// --- Schedule Data Extracted from PDF ---
const day1Schedule = [
  { time: '09:00 AM - 10:00 AM', title: 'Registration', icon: <BookOpen />, type: 'event' },
  { time: '10:00 AM - 10:10 AM', title: 'Prayer Song and Lighting Lamp', speaker: 'All distinguished invitees', icon: <Mic />, type: 'event' },
  { time: '10:10 AM - 10:15 AM', title: 'Welcoming Address', speaker: 'Professor N. Mohan Rao, Principal, UCEK', icon: <Mic />, type: 'lecture' },
  { time: '10:15 AM - 10:25 AM', title: 'Opening Remarks', speaker: 'Professor CSRK Prasad, Vice-Chancellor, JNTUK', icon: <Mic />, type: 'lecture' },
  { time: '10:30 AM - 11:30 AM', title: 'Lecture by Professor Anil Sahasrabudhe (Online)', speaker: 'Chairman - NBA & NAAC', icon: <Mic />, type: 'lecture' },
  { time: '11:30 AM - 11:45 AM', title: 'Tea Break', icon: <Coffee />, type: 'break' },
  { time: '11:50 AM - 12:50 PM', title: 'Lecture by Professor KK Aggarwal', speaker: 'President - South Asian University, New Delhi', icon: <Mic />, type: 'lecture' },
  { time: '12:50 PM - 01:20 PM', title: 'Interaction with Experts', icon: <Users />, type: 'event' },
  { time: '01:20 PM - 02:00 PM', title: 'Lunch Break', icon: <Coffee />, type: 'break' },
  { time: '02:05 PM - 03:05 PM', title: 'Lecture by Professor Ved Prakash', icon: <Mic />, type: 'lecture' },
  { time: '03:05 PM - 03:20 PM', title: 'Tea Break', icon: <Coffee />, type: 'break' },
  { time: '03:25 PM - 04:25 PM', title: 'Lecture by Professor D. Janakiram', icon: <Mic />, type: 'lecture' },
  { time: '04:25 PM - 04:55 PM', title: 'Interaction with both Experts', icon: <Users />, type: 'event' },
  { time: '04:55 PM - 06:15 PM', title: 'Panel Discussion', speaker: 'Topic: Role of Industrialists to collaborate with Academic Institutions', icon: <Users />, type: 'panel' },
  { time: '06:30 PM - 07:30 PM', title: 'Cultural Events followed by Dinner', icon: <Users />, type: 'event' },
];

const day2Schedule = [
  { time: '09:00 AM - 10:00 AM', title: 'Address by Alumni', icon: <Users />, type: 'event' },
  { time: '10:05 AM - 11:05 AM', title: 'Lecture by Professor Santishree Dhulipudi Pandit', icon: <Mic />, type: 'lecture' },
  { time: '11:05 AM - 11:20 AM', title: 'Tea Break', icon: <Coffee />, type: 'break' },
  { time: '11:25 AM - 12:25 PM', title: 'Lecture by Professor N. Nagaraju', speaker: 'Vice-Chancellor, English and Foreign Languages University, Hyderabad', icon: <Mic />, type: 'lecture' },
  { time: '12:30 PM - 01:00 PM', title: 'Interaction with both Expert Speakers', icon: <Users />, type: 'event' },
  { time: '01:00 PM - 02:00 PM', title: 'Lunch Break', icon: <Coffee />, type: 'break' },
  { time: '02:05 PM - 03:05 PM', title: 'Lecture by Professor NMK Bhatta', speaker: 'XIME, Bangalore', icon: <Mic />, type: 'lecture' },
  { time: '03:10 PM - 04:10 PM', title: 'Lecture by Professor J. Bala Gangadhara Tilak', speaker: 'Former Vice-Chancellor, NIEPA, New Delhi', icon: <Mic />, type: 'lecture' },
  { time: '04:10 PM - 04:40 PM', title: 'Interaction with both Experts', icon: <Users />, type: 'event' },
  { time: '04:40 PM - 05:00 PM', title: 'Tea Break', icon: <Coffee />, type: 'break' },
  { time: '05:00 PM - 06:00 PM', title: 'Panel Discussion', speaker: 'Topic: Role of Academicians to realize the objectives', icon: <Users />, type: 'panel' },
  { time: '06:00 PM - 06:10 PM', title: 'Summarization', speaker: 'Professor P. Udaya Bhaskar, Professor of Civil Engineering', icon: <Mic />, type: 'event' },
  { time: '06:10 PM - 06:20 PM', title: 'Greetings & Vote of Thanks', speaker: 'Professor K. Padma Raju, Professor of ECE', icon: <Mic />, type: 'event' },
  { time: '06:20 PM - 06:30 PM', title: 'National Anthem', icon: <Mic />, type: 'event' },
];


// A reusable component to render each schedule item
const ScheduleItem = ({ time, title, speaker, icon, type }) => {
    const typeClasses = {
        lecture: 'border-brand-green bg-brand-green/5',
        break: 'border-brand-gold bg-brand-gold/5',
        panel: 'border-brand-navy bg-brand-navy/5',
        event: 'border-gray-400 bg-gray-50',
    };

    return (
        <div className={`relative flex items-start p-4 rounded-lg border-l-4 ${typeClasses[type]}`}>
            <div className="absolute -left-[1.30rem] top-4 p-2 bg-white rounded-full shadow-sm border">
                {icon}
            </div>
            <div className="ml-4">
                <p className="font-bold text-brand-navy">{title}</p>
                <p className="text-sm text-brand-navy/70">{time}</p>
                {speaker && <p className="text-sm text-brand-green italic mt-1">{speaker}</p>}
            </div>
        </div>
    );
}

const WorkshopPage = () => {
  return (
    <div className="bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-brand-navy text-brand-beige py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-brand-gold font-semibold">OAK Jubilee Celebrations</p>
          <h1 className="text-3xl md:text-5xl font-bold mt-2">
            National Workshop on <br/>'Role of National Education Policy 2020 in Swarna Andhra and Viksit Bharat@2047'
          </h1>
        </div>
      </section>

      {/* Key Details Section */}
      <section className="py-12 bg-brand-beige/20 border-b border-gray-200">
          <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="flex items-center justify-center gap-3">
                  <Calendar className="w-8 h-8 text-brand-green" />
                  <div>
                      <h3 className="font-bold text-lg text-brand-navy">Date</h3>
                      <p className="text-brand-navy/80">17th & 18th July, 2025</p>
                  </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                  <MapPin className="w-8 h-8 text-brand-green" />
                  <div>
                      <h3 className="font-bold text-lg text-brand-navy">Venue</h3>
                      <p className="text-brand-navy/80">1979-83 Alumni Hall, UCEK</p>
                  </div>
              </div>
               <div className="flex items-center justify-center gap-3">
                  <Clock className="w-8 h-8 text-brand-green" />
                  <div>
                      <h3 className="font-bold text-lg text-brand-navy">Time</h3>
                      <p className="text-brand-navy/80">Starts at 09:00 AM</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Schedule Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                
                {/* Day 1 */}
                <div>
                    <h2 className="text-3xl font-bold text-brand-green mb-8 pb-2 border-b-2 border-brand-gold">Day 1: 17th July 2025</h2>
                    <div className="relative space-y-8 border-l-2 border-gray-200 ml-5">
                        {day1Schedule.map((item, index) => <ScheduleItem key={index} {...item} />)}
                    </div>
                </div>

                {/* Day 2 */}
                <div>
                    <h2 className="text-3xl font-bold text-brand-green mb-8 pb-2 border-b-2 border-brand-gold">Day 2: 18th July 2025</h2>
                    <div className="relative space-y-8 border-l-2 border-gray-200 ml-5">
                        {day2Schedule.map((item, index) => <ScheduleItem key={index} {...item} />)}
                    </div>
                </div>

            </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WorkshopPage;