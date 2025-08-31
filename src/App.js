// import logo from './logo.svg';
import React, { useState, useEffect, useRef } from 'react';
import './App.css';


function App() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    // Trigger the fade-in effect after the component mounts
    const timeoutId = setTimeout(() => {
      setIsVisible(true);
    }, 500); // Optional delay before the animation starts

    return () => clearTimeout(timeoutId);
  }, []);
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [animating, setAnimating] = useState(false);
  const toggleDarkMode = () => {
    setAnimating(true);
    setTimeout(() => {
      setDarkMode(prev => !prev);
      setAnimating(false);
    }, 200);
  };
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    }
    else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);
  const filters = ['All', 'Sunset', 'Nature', 'Flowers', 'Insects & Animals'];
  const images = [
    { src: '/Images/Domestic/liv_01.jpg', tags: ['Insects & Animals'] },
    { src: '/Images/Domestic/liv_02.jpg', tags: ['Insects & Animals'] },
    { src: '/Images/Domestic/liv_03.jpg', tags: ['Insects & Animals'] },
    { src: '/Images/Domestic/liv_04.jpg', tags: ['Insects & Animals'] },
    { src: '/Images/Domestic/miv_05.jpg', tags: ['Insects & Animals'] },
    { src: '/Images/Domestic/liv_06.jpg', tags: ['Insects & Animals'] },
    { src: '/Images/Domestic/liv_07.jpg', tags: ['Insects & Animals'] },
    { src: '/Images/Flower/flower_01.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_02.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_03.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_04.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_05.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_06.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_07.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_08.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_09.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_10.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_11.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_12.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_13.jpg', tags: ['Flowers'] },
    { src: '/Images/Flower/flower_14.jpg', tags: ['Flowers'] },
    { src: '/Images/Nature/nature_01.jpg', tags: ['Nature'] },
    { src: '/Images/Nature/nature_02.jpg', tags: ['Nature'] },
    { src: '/Images/Nature/nature_03.jpg', tags: ['Nature'] },
    { src: '/Images/Nature/nature_04.jpg', tags: ['Nature'] },
    { src: '/Images/Nature/nature_05.jpg', tags: ['Nature'] },
    { src: '/Images/Nature/nature_06.jpg', tags: ['Nature'] },
    { src: '/Images/Nature/nature_07.jpg', tags: ['Nature'] },
    { src: '/Images/Nature/nature_08.jpg', tags: ['Nature'] },
    { src: '/Images/Nature/nature_09.jpg', tags: ['Nature'] },
    { src: '/Images/Nature/nature_10.jpg', tags: ['Nature'] },
    { src: '/Images/Sunset/sunset_01.jpg', tags: ['Sunset'] },
    { src: '/Images/Sunset/sunset_02.jpg', tags: ['Sunset'] },
    { src: '/Images/Sunset/sunset_03.jpg', tags: ['Sunset'] },
    { src: '/Images/Sunset/sunset_04.jpg', tags: ['Sunset'] },
    { src: '/Images/Sunset/sunset_05.jpg', tags: ['Sunset'] },
    { src: '/Images/Sunset/sunset_06.png', tags: ['Sunset'] },
    { src: '/Images/Sunset/sunset_07.jpg', tags: ['Sunset'] },
    { src: '/Images/Sunset/sunset_08.jpg', tags: ['Sunset'] },
    { src: '/Images/Sunset/sunset_09.jpg', tags: ['Sunset'] },
    { src: '/Images/Sunset/sunset_10.jpg', tags: ['Sunset'] },
    { src: '/Images/Sunset/sunset_12.jpg', tags: ['Sunset'] },
  ];
  const [imageRefs, setImageRefs] = useState([]);
  const [visibleImages, setVisibleImages] = useState([]);
  useEffect(() => {
    setImageRefs((prevRefs) => images.map(() => React.createRef()));
  }, [images]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setVisibleImages((prevVisibleImages) => [
              ...prevVisibleImages,
              index,
            ]);
          }
        });
      },
      {
        threshold: 0.3, // Trigger when 30% of the image is visible
      }
    );

    imageRefs.forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => observer.disconnect();
  }, [imageRefs]);
  const filteredImages = activeFilter === 'All' ? images : images.filter(img => img.tags.includes(activeFilter));
  const handleImageClick = (src) => {
    setSelectedImage(src);
  };
  const closeModal = () => {
    setSelectedImage(null);
  };
  const homeRef = useRef(null);
const galleryRef = useRef(null);
const contactRef = useRef(null);
const scrollToSection = (ref) => {
  window.scrollTo({
    top: ref.current.offsetTop - 80, // Adjust offset for sticky header
    behavior: 'smooth',
  });
};
   
  return (
    <div className="min-h-screen bg-sky-50 dark:bg-[#111] dark:text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <body className='bg-sky-50 '>

      </body>
      <header className='flex justify-around items-center py-3 top-0 sticky z-50 border-b-[1px] bg-white bg-opacity-60 backdrop-blur-md border-b-gray-300 dark:bg-black dark:bg-opacity-80 dark:border-gray-700 transition-colors duration-300 '>
        <a href="#"><div className='flex items-center gap-8'>
          <img src="/Icons/logo.png" alt="Logo" className='relative w-full max-w-[50px] md:max-w-[60px] filter dark:invert transition-colors duration-300' />
          <h2 className='text-[23px] font-bold bg-gradient-to-r from-gray-800 to-gray-500 text-transparent bg-clip-text dark:text-white' >चित्रदर्शन</h2>
        </div>
        </a>
        <div >
          <ul className=" hidden md:flex pr-[10px] items-center">
            <a href="#"><li className="mx-[15px] text-gray-700 text-[16px] font-medium p-2 px-[14px] transition-transform duration-300  hover:text-black  dark:text-white dark:hover:text-green-500" onClick={() => scrollToSection(homeRef)}>Home</li></a>
            <a href="#"><li className="mx-[15px] text-gray-700 text-[16px] font-medium p-2  px-[14px] transition-transform duration-300   hover:text-black  dark:text-white dark:hover:text-green-500" onClick={() => scrollToSection(galleryRef)}>Gallery</li></a>
            
            <a href="#"><li className="mx-[15px] text-gray-700 text-[16px] font-medium p-2  px-[14px] transition-transform duration-300   hover:text-black  dark:text-white dark:hover:text-green-500" onClick={() => scrollToSection(contactRef)}>Contact</li></a>

            <div className='flex'>
              <button
                onClick={toggleDarkMode} className='inline-block border-[1px] border-black p-[7px] ml-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-200 z-50 w-10 h-10 overflow-hidden relative dark:bg-white' >
                <div
                  className={`absolute inset-1 flex flex-col items-center my-[7px] justify-start transition-transform duration-200`}
                  style={{
                    transform: `translateY(${darkMode ? '-250%' : '0%'})`,
                  }}>
                  <img
                    src="/Icons/brightness.png"
                    alt="light mode"
                    className="w-4 h-4 mb-6 "
                  />
                  <img
                    src="/Icons/moon.png"
                    alt="dark mode"
                    className="w-4 h-4 "
                  />
                </div>
              </button>
            </div>
          </ul>
          {/* Hamburger Icon (mobile only) */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
              <svg
                className={`w-6 h-6 text-gray-700 transform transition-transform duration-300 ease-in-out ${isOpen ? "rotate-180" : "rotate-0"}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div
              className={`origin-top transition-transform transition-opacity duration-[2000ms] ease-in-out md:hidden absolute top-[55px] left-0 w-full bg-white shadow-md z-50 overflow-hidden ${isOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
                }`}
              style={{ transformOrigin: "top" }}
            >
              <ul className="flex flex-col items-center p-4 dark:bg-black dark:text-white dark:hover:text-green-700">
                <li className="py-2 text-gray-700 text-[15px] font-medium hover:text-blue-400 dark:bg-black dark:text-white dark:hover:text-green-700">
                  <a href="#">Home</a>
                </li>
                <li className="py-2 text-gray-700 text-[15px] font-medium hover:text-blue-400 dark:bg-black dark:text-white dark:hover:text-green-700">
                  <a href="#">Gallery</a>
                </li>
                <li className="py-2 text-gray-700 text-[15px] font-medium hover:text-blue-400 dark:bg-black dark:text-white dark:hover:text-green-700">
                  <a href="#">Contact</a>
                </li>
                <button
                  onClick={toggleDarkMode} className='inline-block border-[1px] border-black p-[7px] mt-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-200 z-50 w-10 h-10 overflow-hidden relative bg-white dark:bg-white' >
                  <div
                    className={`absolute inset-1 flex flex-col items-center my-[6px] justify-start transition-transform duration-200`}
                    style={{
                      transform: `translateY(${darkMode ? '-220%' : '0%'})`,
                    }}>
                    <img
                      src="/Icons/brightness.png"
                      alt="light mode"
                      className="w-4 h-4 mb-6 "
                    />
                    <img
                      src="/Icons/moon.png"
                      alt="dark mode"
                      className="w-4 h-4 "
                    />
                  </div>
                </button>

              </ul>
            </div>
          )}

        </div>
      </header>
      <section ref={homeRef} id="home">
        <img src="/Icons/main.jpg" alt="" className='absolute top-0 w-full h-[55%] object-cover opacity-[50%] dark:opacity-[50%]' />

        <div className={`flex flex-col items-center z-50 mt-12 lg:mt-28 transition-all duration-500 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
          <h1 className='text-3xl md:text-5xl mb-3 font-bold text-black dark:text-white cursor-default'>Welcome to my Gallery</h1>
          <p className='text-[15px] md:text-[19px] w-[50%] text-center text-gray-900 cursor-default mt-2 dark:text-white'>Welcome to a world where every image speaks a thousand words. Discover the beauty and stories captured through the lens.</p>
        </div>
        <section ref={galleryRef} id="gallery">
          <ul className={`flex flex-wrap gap-6 justify-center mt-44 md:gap-12  items-center cursor-pointer mt-28 lg:mt-56 transition-all duration-1000 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
            {filters.map((filter) => (
              <li
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`text-[16px] border border-[#111] py-2 px-5 rounded-xl transition-all duration-300  ${activeFilter === filter ? 'bg-black text-white dark:bg-white dark:text-black' : 'bg-white text-black dark:bg-[#111] dark:text-white'} hover:bg-gray-200 hover:text-black dark:hover:text-green-500`}>
                {filter}
              </li>
            ))}
          </ul>
          {/* Gallery Images */}
          <div className={`grid grid-cols-1 mx-2 md:grid-cols-3 md:mx-4 cursor-pointer gap-6 mt-20 lg:mt-28 transition-all duration-1000 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {filteredImages.map((img, index) => (
              <div
                key={index}
                ref={imageRefs[index]}
                className={`relative w-full h-64 sm:h-80 md:h-96 mx-auto transition-opacity duration-700 ease-in-out ${visibleImages.includes(index) ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-10'
                  }`}>
                <div className='flex justify-center gap-4 w-full h-64 md:h-80 aspect-w-16 aspect-h-9 rounded-lg'>
                  <img src={img.src} alt={img.tags.join(', ')} className='w-full h-full object-cover rounded-xl' loading="lazy" onClick={() => handleImageClick(img.src)} />
                </div>
              </div>
            ))}

          </div>
          {/* FullScreen Modal */}
          {selectedImage && (
            <div
              className='fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50' onClick={closeModal}>
              <div className='relative w-full h-full max-w-4xl'>
                <img src={selectedImage} alt="Selected" className='w-full h-full object-contain' />
                <button className='absolute top-4 right-4 text-white text-3xl' onClick={closeModal}>
                  &times;
                </button>
              </div>
            </div>
          )}
        </section>
      </section>
      <section className='flex justify-center bg-gray-500 mt-16 dark:bg-gray-900' ref={contactRef} id="contact">
        
        <div className='flex flex-col my-10 mx-3' >
          <h1 className='text-3xl pl-3 md:text-5xl md:pl-0 font-bold dark:text-white  text-center'>Get In Touch</h1>
          <p className='my-3 pl-3 text-[18px] md:text-xl md:pl-0 text-gray-600 dark:text-white text-center'>Have a project in mind or want to collaborate? We'd love to hear from you.</p>
          
          <div className='flex  flex-col md:flex-row md:justify-center gap-36'>
            <div className=''>
              <h1 className='mt-10 ml-6 font-bold text-2xl md:text-4xl dark:text-white '>Contact Me</h1>
              <div className='flex  mt-10'>

                <img src="/Icons/mail.png" alt="mail" className=' inline-block relative w-full max-w-[15%] p-[10px] rounded-3xl mx-2  bg-gray-300 md:max-w-5 lg:max-w-12' />
                <a href="mailto:atandraghosh08@gmail.com">
                  <p className='mt-[10px] ml-2 text-[17px] font-semibold dark:text-white'>atandraghosh08@gmail.com</p>
                </a>
              </div>
              <div className='flex  mt-10'>
                <img src="/Icons/phone.png" alt="phone" className=' relative w-full max-w-[15%] rounded-3xl mx-2 p-[10px] bg-gray-300 md:max-w-5 lg:max-w-12 md:p-[10px]' />
                <a href="tel:+916296950612">
                  <p className='mt-[10px] ml-2 text-[17px] font-semibold dark:text-white'>+91 6296950612</p>
                </a>
              </div>
              <div className='flex  mt-10'>
                <img src="/Icons/location.png" alt="location" className=' inline-block relative w-full max-w-[15%] rounded-3xl mx-2 p-[12px] bg-gray-300 md:max-w-5 lg:max-w-12' />
                <a href="https://maps.app.goo.gl/SwksMMZQdxktTV6T9">
                  <p className='mt-[10px] ml-2 text-[17px] font-semibold dark:text-white'>Amta, West Bengal</p>
                </a>
              </div>
            </div>
            <div >
              <h1 className='mt-2 ml-6 font-bold text-2xl md:text-4xl md:mt-10 dark:text-white'>Socials</h1>
              <div className='flex flex-row relative max-w-full justify-center gap-1'>
              <a href="http://github.com/tojo-22-26" target='_blank'><img src="../Icons/Github.png" alt="" className=' relative w-full max-w-[45%] rounded-3xl mt-10 mb-16 ml-4 p-[10px] bg-gray-300 md:max-w-5 lg:max-w-12 md:p-[10px] md:mt-9'/></a>
              <a href="https://www.instagram.com/i_m_tojo/?utm_source=ig_web_button_share_sheet" target='_blank'><img src="../Icons/instagram.png" alt="insta" className=' relative w-full max-w-[45%] rounded-3xl mt-10 mb-16 ml-0 p-[10px] bg-gray-300 md:max-w-5 lg:max-w-12 md:p-[10px] md:mt-9 md:ml-4'/></a>
              <a href="www.linkedin.com/in/atandra-ghosh-081o target='_blank'"><img src="../Icons/linkedin.png" alt="LinkedIn" className=' relative w-full max-w-[45%] rounded-3xl mt-10 mb-16 ml-0 p-[10px] bg-gray-300 md:max-w-5 lg:max-w-12 md:p-[10px] md:mt-9 md:ml-4'/></a>
              </div>
            </div>
            
            
          </div>
        </div>
      </section>
      <section className="flex items-center justify-center bg-gray-500 dark:bg-gray-900" ref={contactRef} id="contact">
          <div className="flex">
              <img src="Icons/copyright.png" alt="copyright" width="20" className='mx-5 w-4 h-4 mt-[5px] filter dark:invert'/>
              <p className='text-[] text-black dark:text-white'>2025 Portfolio. All Rights Reserved.</p>
            </div>
        </section>
    </div>
  );
}

export default App;
