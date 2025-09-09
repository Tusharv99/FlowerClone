import { useRef, useEffect } from "react";
import { CiSearch } from "react-icons/ci";
import { GoPerson } from "react-icons/go";
import { BsHandbag } from "react-icons/bs";
import { gsap } from "gsap";
import logo from "../../public/logo.png"

const Navbar = () => {
  const searchRef = useRef(null);
  const personRef = useRef(null);
  const bagRef = useRef(null);
  const navItemsRef = useRef([]);
  const navBackgroundsRef = useRef([]);
  const navTextsRef = useRef([]);

  useEffect(() => {
    const icons = [searchRef.current, personRef.current, bagRef.current];
    
    const handleMouseMove = (e, icon) => {
      const rect = icon.getBoundingClientRect();
      const iconCenterX = rect.left + rect.width / 2;
      const iconCenterY = rect.top + rect.height / 2;
      
      const deltaX = e.clientX - iconCenterX;
      const deltaY = e.clientY - iconCenterY;
      
      const maxDistance = 4;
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
        ease: "elastic.out"
      });
    };

    const handleMouseEnter = (icon) => {
      const mouseMoveHandler = (e) => handleMouseMove(e, icon);
      icon.addEventListener('mousemove', mouseMoveHandler);
      icon._mouseMoveHandler = mouseMoveHandler;
    };

    const handleMouseLeave = (icon) => {
      if (icon._mouseMoveHandler) {
        icon.removeEventListener('mousemove', icon._mouseMoveHandler);
        delete icon._mouseMoveHandler;
      }
      
      gsap.to(icon, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: "elastic.out"
      });
    };

    icons.forEach((icon) => {
      if (icon) {
        icon.addEventListener('mouseenter', () => handleMouseEnter(icon));
        icon.addEventListener('mouseleave', () => handleMouseLeave(icon));
      }
    });

    const navItems = navItemsRef.current.filter(Boolean);
    const navBackgrounds = navBackgroundsRef.current.filter(Boolean);
    const navTexts = navTextsRef.current.filter(Boolean);

    const handleNavItemEnter = (index) => {
      gsap.to(navBackgrounds[index], {
        height: "100%",
        duration: 0.3,
        ease: "power2.out"
      });
      
      gsap.to(navTexts[index], {
        color: "#ffffff",
        duration: 0.3,
        ease: "power2.out"
      });
    };

    const handleNavItemLeave = (index) => {
      gsap.to(navBackgrounds[index], {
        height: 0,
        duration: 0.3,
        ease: "power2.out"
      });
      
      gsap.to(navTexts[index], {
        color: "#000000",
        duration: 0.3,
        ease: "power2.out"
      });
    };

    navItems.forEach((item, index) => {
      if (item) {
        item.addEventListener('mouseenter', () => handleNavItemEnter(index));
        item.addEventListener('mouseleave', () => handleNavItemLeave(index));
      }
    });

    
    return () => {
      icons.forEach((icon) => {
        if (icon) {
          icon.removeEventListener('mouseenter', () => handleMouseEnter(icon));
          icon.removeEventListener('mouseleave', () => handleMouseLeave(icon));
          if (icon._mouseMoveHandler) {
            icon.removeEventListener('mousemove', icon._mouseMoveHandler);
          }
        }
      });

      navItems.forEach((item, index) => {
        if (item) {
          item.removeEventListener('mouseenter', () => handleNavItemEnter(index));
          item.removeEventListener('mouseleave', () => handleNavItemLeave(index));
        }
      });
    };
  }, []);

  const navItems = ["Apparel", "Accessories", "For The Real Ones", "Who We Are"];


  return (
    <nav className='bg-[#1F1F1F] sticky top-0 z-40'>
      <div className='flex justify-between items-center px-10 py-8 bg-white text-black rounded-t-3xl'>
        <div>
          <p 
            ref={searchRef}
            className="text-4xl cursor-pointer inline-block navbar-icon"
          >
            <CiSearch/>
          </p> 
        </div>
        
        <div className="flex items-center justify-center flex-1 ml-50 text-2xl">
          <div className="flex items-center">
            <div className="flex gap-7">
              {navItems.slice(0, 2).map((item, index) => (
                <h1 
                  key={index}
                  ref={el => navItemsRef.current[index] = el}
                  className="relative overflow-hidden cursor-pointer font-medium px-6 py-2"
                >
                  <span 
                    ref={el => navTextsRef.current[index] = el}
                    className="relative z-10"
                  >
                    {item}
                  </span>
                  <div 
                    ref={el => navBackgroundsRef.current[index] = el}
                    className="absolute bottom-0 left-0 w-full h-0 bg-black rounded-full z-0"
                  ></div>
                </h1>
              ))}
            </div>
            
            <img src={logo} alt="Logo" className="h-16 mx-7" />
            
            <div className="flex gap-7">
              {navItems.slice(2, 4).map((item, index) => (
                <h1 
                  key={index + 2}
                  ref={el => navItemsRef.current[index + 2] = el}
                  className="relative overflow-hidden cursor-pointer font-medium px-3 py-2"
                >
                  <span 
                    ref={el => navTextsRef.current[index + 2] = el}
                    className="relative z-10"
                  >
                    {item}
                  </span>
                  <div 
                    ref={el => navBackgroundsRef.current[index + 2] = el}
                    className="absolute bottom-0 left-0 w-full h-0 bg-black rounded-full z-0"
                  ></div>
                </h1>
              ))}
            </div>
          </div>
        </div>
        
        
        {/* User Icons */}
        <div className="flex gap-6 text-4xl">
          <div 
            ref={personRef}
            className="cursor-pointer inline-block navbar-icon"
          >
            <GoPerson/>
          </div>
          <div 
            ref={bagRef}
            className="cursor-pointer inline-block navbar-icon"
          >
            <BsHandbag/>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;