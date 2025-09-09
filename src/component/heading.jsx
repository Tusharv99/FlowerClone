import { useState, useRef, useEffect } from "react";
import { FaInstagram, FaFacebookF, FaYoutube, FaSnapchatGhost, FaPinterest, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { GoClock, GoChevronDown } from "react-icons/go";
import { gsap } from "gsap";

const Heading = () => {
  const [selectedCountry, setSelectedCountry] = useState("India (INR ₹)");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const countries = [
    "Australia (AUD $)",
    "Canada (CAD $)",
    "India (INR ₹)",
    "New Zealand (NZD $)",
    "United Kingdom (GBP £)",
    "United States (USD $)"
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const icons = document.querySelectorAll('.social-icon');
    
    const handleMouseMove = (e, icon) => {
      const rect = icon.getBoundingClientRect();
      const iconCenterX = rect.left + rect.width / 2;
      const iconCenterY = rect.top + rect.height / 2;
      
      // distance calcute kerke move karna
      const deltaX = e.clientX - iconCenterX;
      const deltaY = e.clientY - iconCenterY;
      
      // movement limit kerna hai 6px tk
      const maxDistance = 6;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      
      let moveX = deltaX;
      let moveY = deltaY;
      
      if (distance > maxDistance) {
        moveX = (deltaX / distance) * maxDistance;
        moveY = (deltaY / distance) * maxDistance;
      }
      
     
      gsap.to(icon, {
        x: moveX,
        y: moveY,
        duration: 0.3,
        ease:"elastic.out"
      });
    };

    const handleMouseEnter = (icon) => {
      const mouseMoveHandler = (e) => handleMouseMove(e, icon);
      icon.addEventListener('mousemove', mouseMoveHandler);
      
      icon._mouseMoveHandler = mouseMoveHandler;
    };

    const handleMouseLeave = (icon) => {
      // position reset krna hai
      if (icon._mouseMoveHandler) {
        icon.removeEventListener('mousemove', icon._mouseMoveHandler);
        delete icon._mouseMoveHandler;
      }
          gsap.to(icon, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease:"elastic.out"
      });
    };

    icons.forEach((icon) => {
      icon.addEventListener('mouseenter', () => handleMouseEnter(icon));
      icon.addEventListener('mouseleave', () => handleMouseLeave(icon));
    });

    // cleanup kerna hai 
    return () => {
      icons.forEach((icon) => {
        icon.removeEventListener('mouseenter', () => handleMouseEnter(icon));
        icon.removeEventListener('mouseleave', () => handleMouseLeave(icon));
        if (icon._mouseMoveHandler) {
          icon.removeEventListener('mousemove', icon._mouseMoveHandler);
        }
      });
    };
  }, []);

  const socialIcons = [
    { Component: FaFacebookF, key: 'facebook' },
    { Component: FaXTwitter, key: 'twitter' },
    { Component: FaInstagram, key: 'instagram' },
    { Component: FaYoutube, key: 'youtube' },
    { Component: FaSnapchatGhost, key: 'snapchat' },
    { Component: FaPinterest, key: 'pinterest' },
    { Component: FaTiktok, key: 'tiktok' }
  ];

  return (
    <nav className="flex justify-between items-center py-4 bg-[#1F1F1F] text-white px-17">
      <div>
        <ul className="flex gap-8">
          {socialIcons.map(({ Component, key }) => (
            <a
              key={key}
              className="social-icon font-black text-3xl cursor-pointer hover:text-gray-300 transition-colors inline-block "
            >
              <Component />
            </a>
          ))}
        </ul>
      </div>
      <div className="flex items-center gap-2">
        <GoClock /> 
        <h1 className="text-xl mr-60 cursor-pointer">PROTECT YOUR PEACE VOL.1 DROPPING SOON</h1>
      </div>
      <div className="relative" ref={dropdownRef}>
        <button 
          className="flex items-center gap-1 px-3 py-2 text-xl rounded-2xl transition-colors"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          onMouseEnter={() => setIsDropdownOpen(true)}
        >
          {selectedCountry}
          <GoChevronDown className="ml-1" />
        </button>
        
        {isDropdownOpen && (
          <div 
            className="absolute right-0 mt-2 w-48 bg-[#1F1F1F] rounded-md shadow-lg z-50"
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            {countries.map((country) => (
              <div
                key={country}
                className={`cursor-pointer px-3 py-2 text-sm hover:bg-gray-800 transition-colors ${
                  selectedCountry === country ? 'bg-gray-800' : ''
                }`}
                onClick={() => {
                  setSelectedCountry(country);
                  setIsDropdownOpen(false);
                }}
              >
                {country}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Heading;