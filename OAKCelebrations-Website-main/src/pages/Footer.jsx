import React from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="mb-6">
                <div className="flex items-center space-x-2 text-gray-300 mb-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-green-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13 21.314l-4.657-4.657a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>Venue: JNTU Alumni 1979-83 Batch Auditorium, Kakinada</span>
                </div>

                <div className="rounded-xl overflow-hidden border border-gray-700 shadow-md">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3815.925569067991!2d82.2395957!3d16.9782111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a382841cbe9579f%3A0x4cc672d35d83e9d1!2sJNTU%20Alumni%201979-83%20Batch%20Auditorium!5e0!3m2!1sen!2sin!4v1750666461079!5m2!1sen!2sin"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>

            <div className="ml-6">
              <h4
                className="text-lg font-semibold mb-4"
                style={{ color: "#CA7100" }}
              >
                Quick Links
              </h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://www.jntuk.edu.in/"
                    target='new'
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    JNTUK
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.jntucek.ac.in/"
                    target='new'
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    UCEK
                  </a>
                </li>
                <li>
                  <a
                    href="https://ecosak.org.in/index.php"
                    target='new'
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    ECOSAK
                  </a>
                </li>
              </ul>
            </div>

            {/* <div>
              <h4
                className="text-lg font-semibold mb-4"
                style={{ color: "#660000" }}
              >
                Contact Info
              </h4>
              <div className="space-y-3">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-3 text-gray-400" />
                  <span className="text-gray-300 text-sm">
                    UCEK, JNTUK, Kakinada
                  </span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-gray-400" />
                  <span className="text-gray-300 text-sm">+91 1234567890</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-gray-400" />
                  <a href="mailto:oakjubilee@jntucek.ac.in" className="text-gray-300 text-sm">
  oakjubilee@jntucek.ac.in
</a>

                </div>
              </div>
            </div> */}
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              Copyright © 2025 University college of Engineering Kakinada, JNTUK. All Rights Reserved<br />
              Designed and Developed by CSE 2022 - 2026 Students
            </p>
          </div>
        </div>
      </footer>
  )
}

export default Footer;