import { useRef, useState, useEffect } from "react";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import img1 from "../../public/img1.jpg"
import img2 from "../../public/img2.jpg"
import { FaInstagram, FaFacebookF, FaYoutube, FaSnapchatGhost, FaPinterest, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { gsap } from "gsap";

const images = [
  {
    src: img1, 
    text: "PROTECT YOU PEACE VOL.I",
  },
  {
    src: img2, 
    text: "PROTECT YOUR PEACE",
  },
];

const Landing = () => {
  const [current, setCurrent] = useState(0);
  const clubRef = useRef(null);
  const socialIconsRef = useRef([]);
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const lineRef = useRef(null);

  const nextSlide = () => {
    const nextIndex = current === images.length - 1 ? 0 : current + 1;
    animateTransition(nextIndex, "next");
  };

  const prevSlide = () => {
    const prevIndex = current === 0 ? images.length - 1 : current - 1;
    animateTransition(prevIndex, "prev");
  };

  const animateTransition = (newIndex, direction) => {
    const tl = gsap.timeline();
    
    const currentImage = imageRef.current;
    const currentText = textRef.current;
    const currentLine = lineRef.current;
    
    // animation direction ke hisab se
    if (direction === "next") {
      tl.to(currentImage, {
        x: "-100%",
        rotationY: -30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut"
      })
      .to(currentText, {
        y: -100,
        opacity: 0,
        duration: 0.6,
        ease: "power2.inOut"
      }, "-=0.6")
      .to(currentLine, {
        scaleX: 0,
        duration: 0.4,
        ease: "power2.inOut"
      }, "-=0.4");
    } else {
      
      tl.to(currentImage, {
        x: "100%",
        rotationY: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut"
      })
      .to(currentText, {
        y: 100,
        opacity: 0,
        duration: 0.6,
        ease: "power2.inOut"
      }, "-=0.6")
      .to(currentLine, {
        scaleX: 0,
        duration: 0.4,
        ease: "power2.inOut"
      }, "-=0.4");
    }
    
    
    tl.call(() => {
      setCurrent(newIndex);
      
      // new content ki initial position set krna hai
      gsap.set(imageRef.current, {
        x: direction === "next" ? "100%" : "-100%",
        rotationY: direction === "next" ? 30 : -30,
        opacity: 0
      });
      gsap.set(textRef.current, { y: 100, opacity: 0 });
      gsap.set(lineRef.current, { scaleX: 0 });
      
      const tl2 = gsap.timeline();
      tl2.to(imageRef.current, {
        x: 0,
        rotationY: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.inOut"
      })
      .to(textRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.6")
      .to(lineRef.current, {
        scaleX: 1,
        duration: 0.4,
        ease: "power2.out"
      }, "-=0.4");
    });
  };

  useEffect(() => {
    gsap.set(imageRef.current, { opacity: 1 });
    gsap.set(textRef.current, { opacity: 1 });
    gsap.set(lineRef.current, { scaleX: 1 });
  }, []);

  const handleMouseEnter = () => {
    gsap.to(clubRef.current, {
      scale: 1.1,
      duration: 0.3,
      yoyo: true,
      repeat: -1, 
      ease:"bounce.inOut"
    });
  };

  const handleMouseLeave = () => {
    gsap.killTweensOf(clubRef.current);
    gsap.to(clubRef.current, {
      scale: 1,
      duration: 0.3,
      ease: "power1.out"
    });
  };

  // icons ke liye gsap effect
  useEffect(() => {
    const icons = socialIconsRef.current.filter(Boolean);
    
    const handleMouseMove = (e, icon) => {
      const rect = icon.getBoundingClientRect();
      const iconCenterX = rect.left + rect.width / 2;
      const iconCenterY = rect.top + rect.height / 2;
      
      const deltaX = e.clientX - iconCenterX;
      const deltaY = e.clientY - iconCenterY;
      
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
        ease: "elastic.out"
      });
    };

    const handleMouseEnterIcon = (icon) => {
      const mouseMoveHandler = (e) => handleMouseMove(e, icon);
      icon.addEventListener('mousemove', mouseMoveHandler);
      
      icon._mouseMoveHandler = mouseMoveHandler;
    };

    const handleMouseLeaveIcon = (icon) => {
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
      icon.addEventListener('mouseenter', () => handleMouseEnterIcon(icon));
      icon.addEventListener('mouseleave', () => handleMouseLeaveIcon(icon));
    });

    return () => {
      icons.forEach((icon) => {
        icon.removeEventListener('mouseenter', () => handleMouseEnterIcon(icon));
        icon.removeEventListener('mouseleave', () => handleMouseLeaveIcon(icon));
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
    { Component: FaTiktok, key: 'tiktok' },
    { Component: FaSnapchatGhost, key: 'snapchat' },
    { Component: FaPinterest, key: 'pinterest' }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="relative w-[90vw] h-[90vh] overflow-hidden rounded-2xl">
        <img
          ref={imageRef}
          src={images[current].src}
          alt={images[current].text}
          className="w-full h-full object-cover absolute top-0 left-0"
        />

        <div 
          ref={textRef}
          className="absolute bottom-50 left-1/3 transform -translate-x-1/2 text-white text-5xl md:text-6xl font-semibold text-center w-full px-4"
        >
          {images[current].text}
        </div>

      
        <div 
          ref={lineRef}
          className="absolute bottom-40 left-1/2 transform -translate-x-1/2 w-[70%] h-0.5 bg-gray-50/80 origin-center"
        ></div>

        <p
          className="absolute bottom-10 left-10 md:left-20 text-white text-5xl md:text-7xl transition-all duration-300 cursor-pointer hover:scale-110 z-10"
          onClick={prevSlide}
        >
          <BsArrowLeft />
        </p>

        <p
          className="absolute bottom-10 right-10 md:right-20 text-white text-5xl md:text-7xl transition-all duration-300 cursor-pointer hover:scale-110 z-10"
          onClick={nextSlide}
        >
          <BsArrowRight />
        </p>
      </div>

      {/* floating div */}
      <div className="fixed top-1/2 left-8 transform -translate-y-1/2 z-50 w-18 h-[70%] backdrop-blur-lg border border-black/20 rounded-full shadow-lg flex flex-col items-center justify-between py-8">
        {/* Social Media Icons */}
        <div className="flex flex-col gap-3 items-center space-y-6">
          {socialIcons.map(({ Component, key }, index) => (
            <a
              key={key}
              ref={(el) => (socialIconsRef.current[index] = el)}
              className="social-icon-landing text-black text-2xl cursor-pointer inline-block"
            >
              <Component />
            </a>
          ))}
        </div>

        <div 
          className="transform rotate-270 origin-center mb-7 backdrop-blur-3xl px-4 py-3 rounded-full cursor-pointer bg-white/30"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <p ref={clubRef} className="text-black text-xs font-semibold tracking-wider whitespace-nowrap  ">
            JOIN THE CLUB
          </p>
        </div>
      </div>
    </div>
  );
};

export default Landing;