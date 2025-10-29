import 'boxicons/css/boxicons.min.css'

const Header = () => {

  const toggleMobileMenu = () => {
    const menu = document.getElementById("mobileMenu");
    
    if (menu.classList.contains("hidden")) {
      menu.classList.remove("hidden")
    } else {
      menu.classList.add("hidden")
    }
  }

  // Function to handle smooth scrolling
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    
    // Close mobile menu if open
    const mobileMenu = document.getElementById("mobileMenu");
    if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
      mobileMenu.classList.add("hidden");
    }
  }

  return (
    <header className="flex justify-between items-center py-3 sm:py-4 px-4 sm:px-6 lg:px-20 fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10 w-full">
      <h1 
        data-aos="fade-down"
        data-aos-easing="linear"
        data-aos-duration="1500" 
        className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light m-0 cursor-pointer bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent hover:from-[#e99b63] hover:to-[#f4a261] transition-all duration-300 flex-shrink-0"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        PORTFOLIO
      </h1>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-4 lg:gap-8 flex-shrink-0">
        <button
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="1000"
          onClick={() => scrollToSection('about')}
          className="text-sm lg:text-base tracking-wider transition-all duration-300 hover:text-[#e99b63] hover:scale-105 z-50 bg-transparent border-none cursor-pointer relative group whitespace-nowrap"
        >
          About
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#e99b63] to-[#f4a261] transition-all duration-300 group-hover:w-full"></span>
        </button>

        <button
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="1500"
          onClick={() => scrollToSection('skills')}
          className="text-sm lg:text-base tracking-wider transition-all duration-300 hover:text-[#e99b63] hover:scale-105 z-50 bg-transparent border-none cursor-pointer relative group whitespace-nowrap"
        >
          Skills
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#e99b63] to-[#f4a261] transition-all duration-300 group-hover:w-full"></span>
        </button>

        <button
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="2000"
          onClick={() => scrollToSection('projects')}
          className="text-sm lg:text-base tracking-wider transition-all duration-300 hover:text-[#e99b63] hover:scale-105 z-50 bg-transparent border-none cursor-pointer relative group whitespace-nowrap"
        >
          Projects
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#e99b63] to-[#f4a261] transition-all duration-300 group-hover:w-full"></span>
        </button>

        <button
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="2500"
          onClick={() => scrollToSection('experience')}
          className="text-sm lg:text-base tracking-wider transition-all duration-300 hover:text-[#e99b63] hover:scale-105 z-50 bg-transparent border-none cursor-pointer relative group whitespace-nowrap"
        >
          Experience
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#e99b63] to-[#f4a261] transition-all duration-300 group-hover:w-full"></span>
        </button>

        <button
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="2500"
          onClick={() => scrollToSection('contact')}
          className="text-sm lg:text-base tracking-wider transition-all duration-300 hover:text-[#e99b63] hover:scale-105 z-50 bg-transparent border-none cursor-pointer relative group whitespace-nowrap"
        >
          Contact
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#e99b63] to-[#f4a261] transition-all duration-300 group-hover:w-full"></span>
        </button>
      </nav>

      {/* Mobile menu button */}
      {/* <button 
        onClick={toggleMobileMenu} 
        className='md:hidden text-white text-2xl p-2 z-50 hover:text-[#e99b63] transition-colors duration-300 rounded-lg hover:bg-white/10 flex-shrink-0'
      >
        <i className='bx bx-menu text-2xl'></i>
      </button> */}

      {/* Mobile menu sidebar */}
      {/* <div id="mobileMenu" className='hidden fixed inset-0 md:hidden z-40 bg-black/95 backdrop-blur-xl'> */}
        {/* Close button */}
        {/* <button 
          onClick={toggleMobileMenu}
          className='absolute top-4 right-4 text-white text-3xl p-2 hover:text-[#e99b63] transition-colors duration-300 rounded-lg hover:bg-white/10 z-50'
        >
          <i className='bx bx-x'></i>
        </button>

        <nav className='flex flex-col gap-8 items-center justify-center h-full'>
          <button
            onClick={() => scrollToSection('about')}
            className="text-xl tracking-wider transition-all duration-300 hover:text-[#e99b63] hover:scale-110 z-50 bg-transparent border-none cursor-pointer relative group text-white"
          >
            About
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#e99b63] to-[#f4a261] transition-all duration-300 group-hover:w-full"></span>
          </button>

          <button
            onClick={() => scrollToSection('skills')}
            className="text-xl tracking-wider transition-all duration-300 hover:text-[#e99b63] hover:scale-110 z-50 bg-transparent border-none cursor-pointer relative group text-white"
          >
            Skills
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#e99b63] to-[#f4a261] transition-all duration-300 group-hover:w-full"></span>
          </button>

          <button
            onClick={() => scrollToSection('projects')}
            className="text-xl tracking-wider transition-all duration-300 hover:text-[#e99b63] hover:scale-110 z-50 bg-transparent border-none cursor-pointer relative group text-white"
          >
            Projects
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#e99b63] to-[#f4a261] transition-all duration-300 group-hover:w-full"></span>
          </button>

          <button
            onClick={() => scrollToSection('experience')}
            className="text-xl tracking-wider transition-all duration-300 hover:text-[#e99b63] hover:scale-110 z-50 bg-transparent border-none cursor-pointer relative group text-white"
          >
            Experience
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#e99b63] to-[#f4a261] transition-all duration-300 group-hover:w-full"></span>
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="text-xl tracking-wider transition-all duration-300 hover:text-[#e99b63] hover:scale-110 z-50 bg-transparent border-none cursor-pointer relative group text-white"
          >
            Contact
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#e99b63] to-[#f4a261] transition-all duration-300 group-hover:w-full"></span>
          </button>
        </nav>
      </div> */}
    </header>
  )
}

export default Header