// src/pages/Contact.jsx

import React from 'react';
import { MapPin, Phone, Mail, User, Send } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

// Data for contact persons moved into a structured array for maintainability
const contactPersons = [
  { name: 'Dr. P Udaya Bhaskar', role: 'Professor of Civil Engineering', phone: '9618745555', color: 'brand-green' },
  { name: 'Dr. S Srinivas Kumar', role: 'Professor of ECE', phone: '8008917555', color: 'brand-gold' },
  { name: 'Dr. K Padma Raju', role: 'Professor of ECE', phone: '9618522555', color: 'brand-navy' },
  { name: 'Dr. N Mohan Rao', role: 'Professor of ME and Principal', phone: '9849340437', color: 'brand-green' },
];

const ContactUs = () => {
  return (
    <div className="bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-brand-navy text-white py-24 md:py-32">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brand-beige">Contact Us</h1>
          <p className="mt-4 text-xl text-brand-beige/80 max-w-3xl mx-auto">
            We're here to help. Reach out for any inquiries about the Oak Jubilee Celebrations, and our team will be happy to assist you.
          </p>
        </div>
      </section>
      
      <div className="max-w-7xl mx-auto px-4 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Contact Persons & Info */}
        <div className="space-y-12">
          {/* Contact Persons */}
          <div>
            <h2 className="text-3xl font-bold text-brand-green mb-6">Contact Persons</h2>
            <div className="space-y-6">
              {contactPersons.map(person => (
                <div key={person.name} className={`bg-white p-5 rounded-xl shadow-lg border-l-4 border-${person.color}`}>
                  <h3 className="font-bold text-lg text-brand-navy flex items-center">
                    <User className={`mr-3 text-${person.color}`} size={20} />
                    {person.name}
                  </h3>
                  <p className="text-brand-navy/70 mt-1 ml-8">{person.role}</p>
                  <a href={`tel:${person.phone}`} className={`mt-2 inline-flex items-center text-${person.color} hover:opacity-80 font-medium transition-opacity ml-8`}>
                    <Phone className="mr-2 w-4 h-4" /> 
                    {person.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          
        </div>

        {/* Right Column: Form & Map */}
        <div className="space-y-12">
          {/* General Info */}
          <div>
            <h2 className="text-3xl font-bold text-brand-green mb-6">General Information</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 p-3 bg-brand-green/10 rounded-lg text-brand-green">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-brand-navy">Address</h3>
                  <p className="text-brand-navy/80">
                    University College of Engineering Kakinada<br />
                    Jawaharlal Nehru Technological University Kakinada<br />
                    Kakinada, Andhra Pradesh 533003
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 p-3 bg-brand-gold/10 rounded-lg text-brand-gold">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-brand-navy">Email</h3>
                  <a href="mailto:oakjubilee@jntucek.ac.in" className="text-brand-navy/80 hover:text-brand-green transition-colors">
                    oakjubilee@jntucek.ac.in
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* Map */}
          <div>
            <h2 className="text-3xl font-bold text-brand-navy mb-6">Our Location</h2>
            <div className="rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3815.9245808286737!2d82.2348609967896!3d16.97825970000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a382841cbe9579f%3A0x4cc672d35d83e9d1!2sJNTU%20Alumni%201979-83%20Batch%20Auditorium!5e0!3m2!1sen!2sin!4v1752745954388!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="JNTUK Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ContactUs;
