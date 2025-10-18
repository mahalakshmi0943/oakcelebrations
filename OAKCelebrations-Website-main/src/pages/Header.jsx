import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { JNTUK2025, OAK_TREE } from '../assets'; // Make sure this path is correct

// The mobile accordion menu also needs to be updated for the new theme
function AccordionMenu({ title, children, theme = "green" }) {
  const [isOpen, setIsOpen] = useState(false);

  // Mapping themes to the new brand colors
  const themeColors = {
    green: "hover:bg-brand-green",
    gold: "hover:bg-brand-gold",
    navy: "hover:bg-brand-navy"
  };

  return (
    <div className="space-y-1">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex justify-between items-center px-4 py-3 text-base font-medium text-brand-navy hover:text-white ${themeColors[theme]} rounded-lg transition-all duration-300`}
        aria-expanded={isOpen}
      >
        <span>{title}</span>
        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="pl-4 space-y-1 bg-brand-navy/5 rounded-lg p-2 ml-2">
          {children}
        </div>
      )}
    </div>
  );
}

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     setIsScrolled(true);
  //   };
  //   window.addEventListener('scroll', handleScroll);
  //   return () => window.removeEventListener('scroll', handleScroll);
  // }, []);

  // Click outside to close mobile menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && !event.target.closest('.mobile-menu')) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50'
          : 'bg-brand-navy' // Using brand-navy for the top header background
        }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-8xl mx-auto mt-1 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Title Section */}
          <div className="flex items-center gap-4">
            <img
              src={JNTUK2025}
              alt="JNTUK Logo"
              className="h-20 w-auto object-contain transition-all duration-300"
              style={{ filter: isScrolled ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))' : 'drop-shadow(0 0 8px #B79148)' }}
            />
            <div className={`hidden sm:block text-base font-medium transition-colors duration-300 ${isScrolled ? 'text-brand-navy' : 'text-brand-beige'
              }`}>
              <p
                className="font-medium text-lg transition-all duration-300"
                style={{ textShadow: isScrolled ? 'none' : '0 0 3px #B79148, 0 0 3px #084F3F' }}
              >
                OAK JUBILEE CELEBRATIONS
              </p>
              <p
                className="font-medium text-lg transition-all duration-300"
                style={{ textShadow: isScrolled ? 'none' : '0 0 3px #B79148, 0 0 3px #084F3F' }}
              >University College of Engineering Kakinada</p>
              <p
                className="font-medium text-lg transition-all duration-300"
                style={{ textShadow: isScrolled ? 'none' : '0 0 3px #B79148, 0 0 3px #084F3F' }}
              >Jawaharlal Nehru Technological University Kakinada</p>
            </div>
            <img
              src={OAK_TREE}
              alt="Oak Jubilee Logo"
              className="h-20 w-auto object-contain transition-all duration-300"
              style={{ filter: isScrolled ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))' : 'drop-shadow(0 0 8px #B79148)' }}
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-2">
            <a href="/" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isScrolled ? 'text-brand-navy hover:text-brand-green hover:bg-brand-green/10' : 'text-brand-beige hover:text-white hover:bg-white/10'}`}>
              Home
            </a>

            {/* About Dropdown */}
            <div className="relative group">
              <button className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isScrolled ? 'text-brand-navy hover:text-brand-green hover:bg-brand-green/10' : 'text-brand-beige hover:text-white hover:bg-white/10'}`}>
                About
                <ChevronDown className="ml-1 w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 w-60 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 opacity-0 -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto">
                <div className="py-2">
                  <a href="/legacy" className="block px-5 py-3 text-sm text-gray-700 hover:bg-brand-green/5 hover:text-brand-green border-l-4 border-transparent hover:border-brand-green">Legacy</a>
                  <a href="/milestones" className="block px-5 py-3 text-sm text-gray-700 hover:bg-brand-green/5 hover:text-brand-green border-l-4 border-transparent hover:border-brand-green">Milestones</a>
                  <a href="/about" className="block px-5 py-3 text-sm text-gray-700 hover:bg-brand-green/5 hover:text-brand-green border-l-4 border-transparent hover:border-brand-green">About UCEK</a>
                  {/* <a href="/glimpse-ucek" className="block px-5 py-3 text-sm text-gray-700 hover:bg-brand-green/5 hover:text-brand-green border-l-4 border-transparent hover:border-brand-green">Glimpse of UCEK</a> */}
                  <a href="/former-principals" className="block px-5 py-3 text-sm text-gray-700 hover:bg-brand-green/5 hover:text-brand-green border-l-4 border-transparent hover:border-brand-green">Former Principals</a>
                </div>
              </div>
            </div>

            {/* Oak Jubilee Events Dropdown */}
            <div className="relative group">
              <button className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isScrolled ? 'text-brand-navy hover:text-brand-green hover:bg-brand-green/10' : 'text-brand-beige hover:text-white hover:bg-white/10'}`}>
                Oak Jubilee Events
                <ChevronDown className="ml-1 w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 opacity-0 -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto">
                {/* ... content for this dropdown ... */}
                <div className="py-2">
                  <div className="px-4 py-2 bg-gradient-to-r from-orange-50 to-red-50 border-b border-gray-100">
                    <span className="text-sm font-bold text-orange-700">Events</span>
                  </div>
                  <a href="/curtain-raiser" className="block px-6 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 hover:text-orange-700 transition-all duration-200 border-l-4 border-transparent hover:border-orange-500">
                    <span className="font-medium">Curtain Raiser</span>
                    <span className="block text-xs text-gray-500 mt-1">Opening ceremony</span>
                  </a>
                  <a href="/workshop-nep" className="block px-6 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 hover:text-orange-700 transition-all duration-200 border-l-4 border-transparent hover:border-orange-500">
                    <span className="font-medium">NEP Workshop</span>
                    <span className="block text-xs text-gray-500 mt-1">Role in Swarna Andhra & Viksit Bharat</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Alumni Dropdown */}
            <div className="relative group">
              <button className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isScrolled ? 'text-brand-navy hover:text-brand-green hover:bg-brand-green/10' : 'text-brand-beige hover:text-white hover:bg-white/10'}`}>
                Alumni
                <ChevronDown className="ml-1 w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 w-64 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 opacity-0 -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto">
                {/* ... content for this dropdown ... */}
                <div className="py-2">
                  <a href="/distinguished-alumni" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-orange-50 hover:text-red-700 transition-all duration-200 border-l-4 border-transparent hover:border-red-500">
                    <span className="font-medium">Distinguished Alumni</span>
                    <span className="block text-xs text-gray-500 mt-1">Notable graduates</span>
                  </a>
                  {/* <a href="/contributions" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-orange-50 hover:text-red-700 transition-all duration-200 border-l-4 border-transparent hover:border-red-500">
                    <span className="font-medium">Contributions</span>
                    <span className="block text-xs text-gray-500 mt-1">Alumni support</span>
                  </a> */}
                  <a href="https://ecosak.org.in/index.php" target="_blank" rel="noopener noreferrer" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-orange-50 hover:text-red-700 transition-all duration-200 border-l-4 border-transparent hover:border-red-500">
                    <span className="font-medium">ECOSAK</span>
                    <span className="block text-xs text-gray-500 mt-1">Alumni network</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Us - Using Gold as an accent */}
            <a href="/contact" className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isScrolled ? 'text-brand-navy hover:text-brand-gold hover:bg-brand-gold/10' : 'text-brand-beige hover:text-white hover:bg-white/10'}`}>
              Contact Us
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`p-2 rounded-lg transition-colors ${isScrolled ? 'text-brand-navy hover:bg-brand-green/10' : 'text-brand-beige hover:bg-white/10'}`}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Sidebar */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="mobile-menu relative flex flex-col w-80 max-w-[calc(100%-3rem)] h-full bg-white shadow-xl">
            <div className="flex items-center justify-between p-4 border-b bg-brand-beige">
              <h2 className="text-xl font-bold text-brand-navy">Menu</h2>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-black/10">
                <X className="w-6 h-6 text-brand-navy" />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-2" role="navigation">
              <a href="/" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-brand-navy hover:text-white hover:bg-brand-green rounded-lg">Home</a>
              <AccordionMenu title="About" theme="green">
                <a href="/legacy" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-gray-700 hover:bg-brand-green/10 hover:text-brand-green rounded-lg">Legacy</a>
                <a href="/milestones" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg">Milestones</a>
                <a href="/about" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg">About-UCEK</a>
                <a href="/glimpse-ucek" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg">Glimpse of UCEK</a>
                <a href="/former-principals" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg">Former Principals</a>

                {/* ... other accordion links ... */}
              </AccordionMenu>
              <AccordionMenu title="Oak Jubilee Events" theme="gold">
                {/* ... content ... */}
                <a href="/curtain-raiser" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700 rounded-lg ml-4">Curtain Raiser</a>
                <a href="/workshop-nep" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700 rounded-lg ml-4">NEP Workshop</a>
              </AccordionMenu>
              <AccordionMenu title="Alumni" theme="navy">
                {/* ... content ... */}
                <a href="/distinguished-alumni" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-700 rounded-lg">Distinguished Alumni</a>
                {/* <a href="/contributions" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-700 rounded-lg">Contributions</a> */}
                <a href="https://ecosak.org.in/index.php" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-700 rounded-lg">ECOSAK</a>

              </AccordionMenu>
              <a href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-base font-medium text-brand-navy hover:text-white hover:bg-brand-gold rounded-lg">Contact Us</a>
            </nav>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Header;