import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Compass, Info, Mail } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import OakTreeImage from '../assets/OAK-TREE.png'; // Make sure to import the image

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 mt-6">
      <Header />
      <main className="flex-grow flex items-center justify-center">
        <div className="text-center p-8 max-w-2xl w-full">
          <img
            src={OakTreeImage}
            alt="Oak Tree"
            className="w-48 h-48 mx-auto mb-8 opacity-20"
          />
          <h1 className="text-8xl font-bold text-green-600">404</h1>
          <h2 className="text-3xl font-semibold text-gray-800 mt-4">Page Not Found</h2>
          <p className="text-gray-600 mt-4">
            Oops! The page you are looking for does not exist. It might have been moved or deleted.
          </p>
          <Link
            to="/"
            className="mt-8 inline-block px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            <Home className="inline-block mr-2" />
            Go Back Home
          </Link>
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Here are some helpful links:</h3>
            <div className="flex justify-center gap-4">
              <Link to="/legacy" className="text-green-600 hover:underline flex items-center">
                <Info className="mr-1" size={16} /> About Us
              </Link>
              <Link to="/contact" className="text-green-600 hover:underline flex items-center">
                <Mail className="mr-1" size={16} /> Contact
              </Link>
              <Link to="/glimpse-ucek" className="text-green-600 hover:underline flex items-center">
                <Compass className="mr-1" size={16} /> Campus Tour
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}