import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";

// --- Asset Imports ---
// This assumes you have an index.js in your assets folder for cleaner imports
import {
  JNTUK2025,
  Principal1, Principal2, Principal3, Principal4, Principal5, Principal6, Principal7, Principal8, Principal9,
  Principal10, Principal11, Principal12, Principal13, Principal14, Principal15, Principal16, Principal17, Principal18, Principal19,
  Principal20, Principal21, Principal22, Principal23, Principal24, Principal25, Principal26, Principal27, Principal28, Principal29,
  Principal30, Principal31, Principal32, Principal33, Principal34, Principal35, Principal36, Principal37, Principal38, Principal39
} from '../assets';

// --- Image Mapping ---
// A clean way to link image strings in data to imported images
const principalImages = {
  Principal1, Principal2, Principal3, Principal4, Principal5, Principal6, Principal7, Principal8, Principal9,
  Principal10, Principal11, Principal12, Principal13, Principal14, Principal15, Principal16, Principal17, Principal18, Principal19,
  Principal20, Principal21, Principal22, Principal23, Principal24, Principal25, Principal26, Principal27, Principal28, Principal29,
  Principal30, Principal31, Principal32, Principal33, Principal34, Principal35, Principal36, Principal37, Principal38, Principal39
};

// --- Unified and Categorized Data Source ---
const allPrincipals = [
  // Era 1
  { id: 1, name: "Prof. Dr. N. Mohan Rao", tenure: "August 2024 – Present", image: "Principal1", era: "University College of Engineering" },
  { id: 2, name: "Prof. Dr. MHM Krishna Prasad", tenure: "December 2021 – August 2024", image: "Principal2", era: "University College of Engineering" },
  { id: 3, name: "Prof. Dr. B. Balakrishna", tenure: "December 2019 – December 2021", image: "Principal3", era: "University College of Engineering" },
  { id: 4, name: "Prof. Dr. P. Subba Rao", tenure: "November 2018 – December 2019", image: "Principal4", era: "University College of Engineering" },
  { id: 5, name: "Prof. Dr. GVR Prasad Raju", tenure: "August 2016 – November 2018", image: "Principal5", era: "University College of Engineering" },
  { id: 6, name: "Prof. Dr. V. Rama Chandra Raju", tenure: "August 2015 – August 2016", image: "Principal6", era: "University College of Engineering" },
  { id: 7, name: "Prof. K. Padma Raju", tenure: "May 2012 – August 2015", image: "Principal7", era: "University College of Engineering" },
  { id: 8, name: "Prof. Dr. R. Udaya Bhaskar", tenure: "November 2010 – April 2012", image: "Principal8", era: "University College of Engineering" },
  { id: 9, name: "Prof. Dr. EV Prasad", tenure: "August 2008 – October 2010", image: "Principal9", era: "University College of Engineering" },
  // Era 2
  { id: 10, name: "Prof. Dr. EV Prasad", tenure: "June 2007 – August 2008", image: "Principal10", era: "JNTU College of Engineering" },
  { id: 11, name: "Dr. Satya Prasad", tenure: "May 2005 – June 2007", image: "Principal11", era: "JNTU College of Engineering" },
  { id: 12, name: "Dr. NSVVSJ Gandhi", tenure: "October 2003 – May 2005", image: "Principal12", era: "JNTU College of Engineering" },
  { id: 13, name: "Dr. D. Ananda Mohana Rao", tenure: "April 2002 – September 2003", image: "Principal13", era: "JNTU College of Engineering" },
  { id: 14, name: "Dr. LS Gupta", tenure: "December 2001 – March 2002", image: "Principal14", era: "JNTU College of Engineering" },
  { id: 15, name: "Dr. V. Kamaraju", tenure: "June 2001 – November 2001", image: "Principal15", era: "JNTU College of Engineering" },
  { id: 16, name: "Dr. A. Srirama Rao", tenure: "December 1999 – June 2001", image: "Principal16", era: "JNTU College of Engineering" },
  { id: 17, name: "Dr. Ch. Penchalayya", tenure: "December 1997 – November 1999", image: "Principal17", era: "JNTU College of Engineering" },
  { id: 18, name: "Prof. P. Venkata Narasaiah", tenure: "April 1996 – November 1997", image: "Principal18", era: "JNTU College of Engineering" },
  { id: 19, name: "Dr. A. Kailasa Rao", tenure: "December 1994 – March 1996", image: "Principal19", era: "JNTU College of Engineering" },
  { id: 20, name: "Prof. VVS Prasad", tenure: "April 1992 – November 1994", image: "Principal20", era: "JNTU College of Engineering" },
  { id: 21, name: "Prof. P. Jagannadha Rao", tenure: "August 1988 – April 1992", image: "Principal21", era: "JNTU College of Engineering" },
  { id: 22, name: "Dr. P. Suryanarayana", tenure: "July 1987 – August 1988", image: "Principal22", era: "JNTU College of Engineering" },
  { id: 23, name: "Prof. N. Lakshmi Narayana", tenure: "February 1984 – July 1987", image: "Principal23", era: "JNTU College of Engineering" },
  { id: 24, name: "Prof. R. Giri Rao", tenure: "July 1982 – February 1984", image: "Principal24", era: "JNTU College of Engineering" },
  { id: 25, name: "Prof. M. Mudhukrishnudu", tenure: "June 1979 – June 1982", image: "Principal25", era: "JNTU College of Engineering" },
  { id: 26, name: "Prof. Dr. MR Sarma", tenure: "October 1972 – June 1979", image: "Principal26", era: "JNTU College of Engineering" },
  // Era 3
  { id: 27, name: "Prof. Dr. MR Sarma", tenure: "February 1970 – September 1972", image: "Principal27", era: "Government College of Engineering" },
  { id: 28, name: "Prof. TV Reddy", tenure: "October 1969 – January 1970", image: "Principal28", era: "Government College of Engineering" },
  { id: 29, name: "Prof. Ganti Subrahmanyam", tenure: "September 1969", image: "Principal29", era: "Government College of Engineering" },
  { id: 30, name: "Prof. Dr. MR Sarma", tenure: "July 1969 – August 1969", image: "Principal30", era: "Government College of Engineering" },
  { id: 31, name: "Prof. Ganti Subrahmanyam", tenure: "May 1969 – July 1969", image: "Principal31", era: "Government College of Engineering" },
  { id: 32, name: "Prof. SL Bala Subrahmanyam", tenure: "May 1965 – April 1969", image: "Principal32", era: "Government College of Engineering" },
  { id: 33, name: "Prof. PN Damodaram", tenure: "September 1960 – May 1965", image: "Principal33", era: "Government College of Engineering" },
  { id: 34, name: "Prof. P. Govinda Krishnaiah", tenure: "May 1960 – September 1960", image: "Principal34", era: "Government College of Engineering" },
  { id: 35, name: "Prof. VVL Rao", tenure: "1955 – 1960", image: "Principal35", era: "Government College of Engineering" },
  { id: 36, name: "Prof. NS Krishna Swamy", tenure: "1954 – 1955", image: "Principal36", era: "Government College of Engineering" },
  { id: 37, name: "Prof. R. Natesan", tenure: "1952 – 1954", image: "Principal37", era: "Government College of Engineering" },
  { id: 38, name: "Prof. VH Sadarangani", tenure: "1947 – 1952", image: "Principal38", era: "Government College of Engineering" },
  { id: 39, name: "Prof. A. Viswanath", tenure: "1946 – 1947", image: "Principal39", era: "Government College of Engineering" }
];

// --- Reusable Components ---
const PrincipalCard = ({ principal }) => (
  <div
    key={principal.id}
    className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-b-4 border-transparent hover:border-brand-gold group"
  >
    <div className="relative h-80">
      <img
        src={principalImages[principal.image] || Principal1} // Fallback image
        alt={`Portrait of ${principal.name}`}
        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute bottom-4 right-4 bg-brand-navy/80 backdrop-blur-sm text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
        {principal.tenure}
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-brand-navy mb-2">{principal.name}</h3>
    </div>
  </div>
);

const PrincipalSection = ({ title, subtitle, principals }) => (
  <div className="mb-16">
    <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-brand-green">{title}</h2>
        {subtitle && <p className="text-xl text-brand-navy/80">{subtitle}</p>}
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {principals.map(principal => <PrincipalCard key={principal.id} principal={principal} />)}
    </div>
  </div>
);


const FormerPrincipals = () => {
  const navigate = useNavigate();

  // Group principals by their era for rendering
  const principalsByEra = allPrincipals.reduce((acc, principal) => {
    (acc[principal.era] = acc[principal.era] || []).push(principal);
    return acc;
  }, {});

  return (
    <div className="bg-brand-beige/20">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-brand-navy text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-2/3 mb-10 md:mb-0 text-center md:text-left">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center text-brand-beige/80 hover:text-white mb-8 transition-colors duration-300 mx-auto md:mx-0"
              >
                <ChevronLeft className="mr-2" /> Back
              </button>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                <span className="text-brand-gold">Our Former Principals</span>
              </h1>
              <p className="text-xl text-brand-beige/90 max-w-3xl mb-8 leading-relaxed">
                Celebrating the visionary leaders who shaped the legacy of University College of Engineering Kakinada.
              </p>
            </div>
            <div className="md:w-1/3 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-brand-green to-brand-gold rounded-2xl opacity-20 blur-lg"></div>
                <div className="relative bg-gradient-to-br from-brand-green to-brand-gold p-1 rounded-2xl shadow-2xl">
                  <div className="bg-white text-brand-navy rounded-xl p-6">
                    <img src={JNTUK2025} alt="JNTUK Oak Jubilee" className="h-24 w-auto mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-center mb-2 text-brand-green">Oak Jubilee 2025</h3>
                    <p className="text-center text-brand-navy/80">Celebrating 80 years of excellence.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principals Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PrincipalSection 
            title="University College of Engineering"
            subtitle="JNTUK, Kakinada"
            principals={principalsByEra["University College of Engineering"] || []}
          />
          <PrincipalSection 
            title="JNTU College of Engineering"
            subtitle="Kakinada"
            principals={principalsByEra["JNTU College of Engineering"] || []}
          />
          <PrincipalSection 
            title="Government College of Engineering"
            subtitle="Kakinada"
            principals={principalsByEra["Government College of Engineering"] || []}
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FormerPrincipals;
