import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ArrowRight, Search } from "lucide-react";
import Header from "./Header"; // Corrected path assuming components folder
import Footer from "./Footer"; // Corrected path assuming components folder

// --- Image Imports ---
// Make sure you have these images in your assets folder
import {
  Alumnis1,
  Alumnis2,
  Alumnis3,
  Alumnis4,
  Alumnis5,
  Alumnis6,
  Alumnis7,
  Alumnis8,
  Alumnis9,
  Alumnis10,
  Alumnis11,
  Alumnis12,
  Alumnis13,
  Alumnis14,
  Alumnis15,
  Alumnis16,
  Alumnis17,
  Alumnis18,
  Alumnis19,
  Alumnis20,
  Alumnis21,
  Alumnis22,
  Alumnis23,
  Alumnis24,
  Alumnis25,
  Alumnis26,
  Alumnis27,
  Alumnis28
} from '../assets';

import { JNTUK2025 } from "../assets";

// --- Image Mapping ---
// This is a clean way to link the image strings in your data to the actual imported images
const principalImages = {
  Alumnis1,
  Alumnis2,
  Alumnis3,
  Alumnis4,
  Alumnis5,
  Alumnis6,
  Alumnis7,
  Alumnis8,
  Alumnis9,
  Alumnis10,
  Alumnis11,
  Alumnis12,
  Alumnis13,
  Alumnis14,
  Alumnis15,
  Alumnis16,
  Alumnis17,
  Alumnis18,
  Alumnis19,
  Alumnis20,
  Alumnis21,
  Alumnis22,
  Alumnis23,
  Alumnis24,
  Alumnis25,
  Alumnis26,
  Alumnis27,
  Alumnis28
};

const Alumnis = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  // --- Data with Unique IDs ---
  // I've added a unique 'id' to each principal for React keys.
const formerPrincipals =[
  {
    "id": 1,
    "name": "Dr. E. Sreedharan",
    "description": "The Metro Man, Greatest Living Engineer of the World",
    "image": "Alumnis1"
  },
  {
    "id": 2,
    "name": "Prof. V.C. Kulandaiswamy",
    "description": "Vice Chancellor for 15 years for IGNOU and ANNA UNIVERSITY",
    "image": "Alumnis2"
  },
  {
    "id": 3,
    "name": "Dr. K.I. Varaprasad Reddy",
    "description": "Founder, Santa Biotech, The Saviour of Millions from Hepatitis",
    "image": "Alumnis3"
  },
  {
    "id": 4,
    "name": "Satya N. Atluri (Prof. A. Sathyanadam)",
    "description": "Director of Space & Mechanical Engineering, University of California, Irvin, LA U.S.",
    "image": "Alumnis4"
  },
  {
    "id": 5,
    "name": "Dr. B.V.R. Mohan Reddy",
    "description": "Founder of Infotech Enterprises & Chairman of NASSCOM",
    "image": "Alumnis5"
  },
  {
    "id": 6,
    "name": "M.Y.S Prasad",
    "description": "Director (SDSC-SHAR)",
    "image": "Alumnis6"
  },
  {
    "id": 7,
    "name": "Er R.S.S.L.N. Bhaskarudu",
    "description": "Design & Introduced Maruti Cars as CMD of Maruti Udog Ltd.",
    "image": "Alumnis7"
  },
  {
    "id": 8,
    "name": "Er B. Prasada Rao",
    "description": "CMD of BHEL, The Largest Industry in Power Sector",
    "image": "Alumnis8"
  },
  {
    "id": 9,
    "name": "Er Y. Sivasagar Rao",
    "description": "CMD of Visakha Steel Plant who resurrected as Asia’s Best Steel Plant",
    "image": "Alumnis9"
  },
  {
    "id": 10,
    "name": "Dr V.V.R. Sastry",
    "description": "CMD Bharath Electronics Ltd., MD CDOT, Bangalore",
    "image": "Alumnis10"
  },
  {
    "id": 11,
    "name": "Er S.V. Prasad IAS",
    "description": "Chief Secretary & Personal Secretary to 6 CMs of A.P.",
    "image": "Alumnis11"
  },
  {
    "id": 12,
    "name": "Sri M.T. Krishna Babu IAS",
    "description": "Principle Secretary, Transport R&B Govt. Of A.P.",
    "image": "Alumnis12"
  },
  {
    "id": 13,
    "name": "Er M. Ravi Chandra IAS",
    "description": "Secretary (R&D) to A.P. & Collector of Nellore and E.G. District",
    "image": "Alumnis13"
  },
  {
    "id": 14,
    "name": "Er N. Srikanth IAS",
    "description": "Commissioner, CRDA-A.P.",
    "image": "Alumnis14"
  },
  {
    "id": 15,
    "name": "Sri J. Syamala Rao, IAS",
    "description": "Secretary to Higher Education",
    "image": "Alumnis15"
  },
  {
    "id": 16,
    "name": "Air Marshal I.G. Krishna",
    "description": "Vice Admiral Indian Defence (Indo-China War)",
    "image": "Alumnis16"
  },
  {
    "id": 17,
    "name": "A. Kannababu, IAS",
    "description": "MD, APSDMA",
    "image": "Alumnis17"
  },
  {
    "id": 18,
    "name": "D. Nagendra Kumar IPS",
    "description": "IG Andhra Pradesh",
    "image": "Alumnis18"
  },
  {
    "id": 19,
    "name": "Chitturi Sridhar, IAS",
    "description": "MD TIDCO",
    "image": "Alumnis19"
  },
  {
    "id": 20,
    "name": "Er Onkar Sharma, IAS",
    "description": "Collector, Shimla",
    "image": "Alumnis20"
  },
  {
    "id": 21,
    "name": "K. Harsha Vardhan, IAS",
    "description": "Commissioner, Social Welfare",
    "image": "Alumnis21"
  },
  {
    "id": 22,
    "name": "Yaswanth Kumar Reddy, IAS",
    "description": "15th Rank in UPSC-2021",
    "image": "Alumnis22"
  },
  {
    "id": 23,
    "name": "K. Srinivasa Rao, MLA",
    "description": "S Kota, VZM",
    "image": "Alumnis23"
  },
  {
    "id": 24,
    "name": "Mr Poorna Subhash",
    "description": "All India 1st rank in GATE",
    "image": "Alumnis24"
  },
  {
    "id": 25,
    "name": "Mutyala Bhaskara Rao",
    "description": "Philanthropist, USA",
    "image": "Alumnis25"
  },
  {
    "id": 26,
    "name": "ASPS Ravi Prakash, IAS",
    "description": "Secretary DRDA",
    "image": "Alumnis26"
  },
  {
    "id": 27,
    "name": "D. Bala Krishna",
    "description": "Commissioner of Income Tax Exemptions, Hyderabad",
    "image": "Alumnis27"
  },
  {
    "id": 28,
    "name": "Prof N.M. Bhatta",
    "description": "Dean (Research), XIME Bangalore",
    "image": "Alumnis28"
  }
];

  // --- Simplified Filtering Logic ---
  // Now only filters by the search term.
  const filteredPrincipals = formerPrincipals.filter(principal => 
    principal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    principal.tenure.includes(searchTerm)
  );

  return (
    <div className="bg-brand-beige/50">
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
                <span className="text-brand-gold">Our Distinguished Alumnis</span>
              </h1>
              <p className="text-xl text-brand-beige/90 max-w-3xl mb-8 leading-relaxed">
                Celebrating the visionary leaders who shaped the legacy of University College of Engineering Kakinada. Explore the contributions of our esteemed principals who guided the institution through decades of growth and excellence.
              </p>
            </div>

                        <div className="md:w-1/3 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-green-500 to-orange-500 rounded-2xl opacity-20 blur-lg"></div>
                <div className="relative bg-gradient-to-br from-green-500 to-orange-500 p-1 rounded-2xl shadow-2xl">
                  <div className="bg-amber-50 text-gray-900 rounded-xl p-6">
                    <div className="flex items-center justify-center mb-4">
                      <img
                        src={JNTUK2025}
                        alt="JNTUK Oak Jubilee"
                        className="h-24 w-auto"
                      />
                    </div>
                    <h3 className="text-2xl font-bold text-center mb-2">Oak Jubilee 2025</h3>
                    <p className="text-center text-gray-800">
                      Celebrating 80 years of academic excellence and leadership
                    </p>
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
          {filteredPrincipals.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-brand-navy mb-4">No Alumni Found</h3>
              <p className="text-brand-navy/80 max-w-md mx-auto mb-8">
                We couldn't find any principals matching your search. Try a different name or tenure.
              </p>
              <button
                onClick={() => setSearchTerm("")}
                className="px-6 py-3 bg-brand-green text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:bg-brand-green/90 transform hover:scale-105 transition-all duration-300"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredPrincipals.map((principal) => (
                <div
                  key={principal.id} // Using the new unique ID
                  className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-b-4 border-transparent hover:border-brand-gold"
                >
                  <div className="relative">
                     {/* Using the image map to display the correct photo */}
                    <img 
                      src={principalImages[principal.image]} // Fallback to a default image
                      alt={`Portrait of ${principal.name}`}
                      className="h-74 w-full object-cover"
                    />
                    <div className="absolute bottom-4 right-4 bg-brand-navy/80 backdrop-blur-sm text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
                      {principal.tenure}
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className=" font-bold text-brand-navy mb-2">{principal.name}</h2>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Alumnis;