// src/pages/CurtainRaiserPage.jsx

import React from 'react';
import { Calendar, Clock, MapPin, Mic, Award, Star, Users } from 'lucide-react';
import { OAK_TREE } from '../assets'; // Make sure you have this asset imported
import Footer from './Footer';
import Header from './Header';

const CurtainRaiserPage = () => {
  // Data extracted from the PDF schedule
  const schedule = [
    { time: '4:00 PM - 4:10 PM', title: 'Inviting Dignitaries & Presentation of Bouquets', icon: <Users /> },
    { time: '4:10 PM - 4:25 PM', title: 'Prayer Song and Lighting the Lamp', icon: <Star /> },
    { time: '4:25 PM - 4:35 PM', title: 'Welcome Address', speaker: 'Professor N. Mohan Rao, Principal, UCEK' },
    { time: '4:35 PM - 4:45 PM', title: 'Introductory Remarks', speaker: 'Professor K. Padma Raju, Professor of ECE' },
    { time: '4:45 PM - 4:55 PM', title: 'Milestones of UCEK Kakinada', speaker: 'Professor P. Udaya Bhaskar, Professor of Civil Engineering' },
    { time: '4:55 PM - 5:05 PM', title: 'Institution Development Strategy', speaker: 'Professor CSRK Prasad, Vice-Chancellor, JNTUK' },
    { time: '5:05 PM - 5:20 PM', title: 'Address by Guest of Honour', speaker: 'Professor Ved Prakash, Former Chairman, UGC' },
    { time: '5:20 PM - 5:35 PM', title: 'Address by Special Invitee', speaker: 'Professor D. Janakiram, Professor of CSE, IIT Madras' },
    { time: '5:35 PM - 5:50 PM', title: 'Address by Special Invitee', speaker: 'Professor NMK Bhatta, XIME, Bangalore' },
    { time: '5:50 PM - 6:00 PM', title: 'Address by Special Invitee', speaker: 'Professor Dasaradh Gude, CEO and Chairman, INVECAS, USA' },
    { time: '6:00 PM - 6:20 PM', title: 'Address by Chief Guest', speaker: 'Professor KK Aggarwal, President, South Asian University, New Delhi' },
    { time: '6:20 PM - 6:30 PM', title: 'Vote of Thanks', speaker: 'Professor Deekshithulu, Vice-Principal, UCEK' },
    { time: '6:30 PM - 6:35 PM', title: 'National Anthem', icon: <Award /> },
    { time: 'After 6:35 PM', title: 'Cultural Programmes followed by Dinner', icon: <Users /> },
  ];

  const dignitaries = [
    { name: 'Prof. KK Aggarwal', role: 'Chief Guest', title: 'President, South Asian University, Delhi' },
    { name: 'Prof. Ved Prakash', role: 'Guest of Honour', title: 'Former Chairman, UGC' },
    { name: 'Prof. D. Janakiram', role: 'Special Invitee', title: 'Professor of CSE, IIT, Madras' },
    { name: 'Prof. NMK Bhatta', role: 'Special Invitee', title: 'Dean, XIME, Bangalore' },
    { name: 'Sri Dasaradha Gude', role: 'Special Invitee', title: 'Chairman- INVECAS, USA' },
  ];

  return (
    <>
    <div className="bg-brand-beige/20">
    <Header />
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          {/* <img src={OAK_TREE} alt="Oak Jubilee Logo" className="w-24 h-24 mx-auto mb-6" /> */}
          <p className="text-brand-gold font-semibold text-lg">OAK Jubilee Celebrations</p>
          <h1 className="text-4xl md:text-6xl font-bold mt-2 text-white">
            Curtain Raiser
          </h1>
          <p className="mt-4 text-xl text-brand-beige/80 max-w-2xl mx-auto">
            The grand opening ceremony to kickstart our year-long jubilee celebrations, honoring our past and celebrating our future.
          </p>
        </div>
      </section>

      {/* Key Details Section */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex items-center justify-center gap-3"><Calendar className="w-8 h-8 text-brand-green" /><div><h3 className="font-bold text-lg text-brand-navy">Date</h3><p className="text-brand-navy/80">16th July, 2025</p></div></div>
          <div className="flex items-center justify-center gap-3"><MapPin className="w-8 h-8 text-brand-green" /><div><h3 className="font-bold text-lg text-brand-navy">Venue</h3><p className="text-brand-navy/80">1979-83 Alumni Hall, UCEK</p></div></div>
          <div className="flex items-center justify-center gap-3"><Clock className="w-8 h-8 text-brand-green" /><div><h3 className="font-bold text-lg text-brand-navy">Time</h3><p className="text-brand-navy/80">Starts at 04:00 PM</p></div></div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Dignitaries Section */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 bg-white p-6 rounded-xl shadow-lg border border-brand-gold/20">
            <h2 className="text-2xl font-bold text-brand-navy mb-6">Distinguished Guests</h2>
            <div className="space-y-5">
              {dignitaries.map(guest => (
                <div key={guest.name} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center font-bold text-lg">
                    {guest.name.split(' ').pop().charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy">{guest.name}</h3>
                    <p className="text-sm text-brand-gold font-semibold">{guest.role}</p>
                    <p className="text-sm text-brand-navy/70">{guest.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Schedule Timeline */}
        <main className="lg:col-span-2">
          <h2 className="text-3xl font-bold text-brand-green mb-8">Programme Schedule</h2>
          <div className="relative border-l-2 border-brand-green/20 ml-6 pl-10 space-y-10">
            {schedule.map((item, index) => (
              <div key={index} className="relative">
                <div className="absolute -left-[3.25rem] top-0 w-10 h-10 bg-brand-green text-white rounded-full flex items-center justify-center shadow-md">
                  {item.icon || <Mic size={20} />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-gold">{item.time}</p>
                  <h3 className="text-xl font-bold text-brand-navy mt-1">{item.title}</h3>
                  {item.speaker && <p className="text-md text-brand-navy/80 mt-1">{item.speaker}</p>}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default CurtainRaiserPage;
