import React, { useState, useRef, useEffect } from 'react';

// Simple animated icon display component
const AnimatedIcon = ({ icon, isActive = false, size = 'large' }) => {
  const iconRef = useRef(null);

  useEffect(() => {
    if (iconRef.current) {
      const element = iconRef.current;
      if (isActive) {
        element.style.transform = 'scale(1.1) rotateY(15deg)';
      } else {
        element.style.transform = 'scale(1) rotateY(0deg)';
      }
    }
  }, [isActive]);

  const sizeClasses = {
    large: 'w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48',
    small: 'w-12 h-12 sm:w-14 sm:h-14'
  };

  return (
    <div className={`${sizeClasses[size]} flex items-center justify-center relative group`}>
      {/* Animated background circle */}
      <div className={`absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 ${isActive ? 'animate-pulse' : ''} transition-all duration-500`}></div>
      
      {/* Rotating border */}
      <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-spin" style={{animationDuration: '8s'}}></div>
      
      {/* Icon container */}
      <div 
        ref={iconRef}
        className="relative z-10 transition-all duration-500 hover:scale-110"
        style={{
          animation: isActive ? 'float 3s ease-in-out infinite' : 'none'
        }}
      >
        <div className={`${size === 'large' ? 'w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24' : 'w-8 h-8'} flex items-center justify-center text-2xl sm:text-4xl lg:text-6xl drop-shadow-lg`}>
          {icon}
        </div>
      </div>
      
      {/* Floating particles */}
      {isActive && (
        <>
          <div className="absolute top-2 right-2 w-1 h-1 bg-purple-400 rounded-full animate-ping"></div>
          <div className="absolute bottom-2 left-2 w-1 h-1 bg-pink-400 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
        </>
      )}
    </div>
  );
};

const Skills = () => {
  const [activeSkill, setActiveSkill] = useState(0);

  const skillsData = [
    {
      name: 'Direction',
      category: 'Creative Leadership',
      color: '#a855f7',
      description: 'Guiding visual storytelling vision with creative direction across multiple mediums, ensuring cohesive narrative and compelling artistic execution from concept to final delivery.',
      icon: '🎬',
      level: 95,
    },
    {
      name: 'Videography',
      category: 'Production',
      color: '#ec4899',
      description: 'Capturing compelling visual content with technical expertise in camera operation, cinematography techniques, lighting, and shot composition for professional-grade productions.',
      icon: '📹',
      level: 92,
    },
    {
      name: 'Video Editing',
      category: 'Post-Production',
      color: '#a855f7',
      description: 'Transforming raw footage into polished content through precise editing, color grading, sound design, and effects to create impactful visual narratives.',
      icon: '✂️',
      level: 90,
    },
    {
      name: 'Visual Storytelling',
      category: 'Narrative Design',
      color: '#ec4899',
      description: 'Crafting engaging narratives through visual language, creative sequencing, and emotional resonance that captivates audiences and communicates powerful messages effectively.',
      icon: '📖',
      level: 94,
    },
    {
      name: 'Script Development',
      category: 'Writing',
      color: '#a855f7',
      description: 'Creating compelling scripts and creative writing that form the foundation of productions, including dialogue, voiceovers, and narrative structure for diverse content formats.',
      icon: '✍️',
      level: 93,
    },
    {
      name: 'Production Management',
      category: 'Project Execution',
      color: '#ec4899',
      description: 'Overseeing all aspects of production planning, resource allocation, scheduling, and coordination to ensure smooth execution and timely project completion.',
      icon: '📋',
      level: 88,
    },
  ];

  // Add floating animation keyframes
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translateY(0px) rotateY(0deg); }
        50% { transform: translateY(-10px) rotateY(180deg); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <section className="min-h-screen relative py-12 sm:py-16 lg:py-20 px-4">
      {/* Matching gradient background */}
      <img src="/images/gradient.png" className="absolute object-cover top-0 right-0 opacity-40 -z-10 w-full h-full" />
      
      {/* Purple/Pink blur effects */}
      <div className="h-0 w-[20rem] sm:w-[30rem] lg:w-[40rem] absolute top-[10%] left-[-10%] shadow-[0_0_500px_20px_#c084fc] sm:shadow-[0_0_700px_25px_#c084fc] lg:shadow-[0_0_900px_30px_#c084fc] rotate-[45deg] -z-10"></div>
      <div className="h-0 w-[15rem] sm:w-[25rem] lg:w-[30rem] absolute bottom-[20%] right-[-5%] shadow-[0_0_400px_15px_#ec4899] sm:shadow-[0_0_600px_20px_#ec4899] lg:shadow-[0_0_700px_25px_#ec4899] -rotate-[60deg] -z-10"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Enhanced Header with Tag Box */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          {/* Tag box similar to Hero */}
          <div className="relative w-48 sm:w-56 lg:w-64 h-10 sm:h-11 lg:h-12 bg-gradient-to-r from-[#656565] to-[#c084fc] shadow-[0_0_15px_rgba(168,85,247,0.4)] rounded-full mx-auto mb-6 sm:mb-8">
            <div className="absolute inset-[2px] sm:inset-[3px] bg-black rounded-full flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold tracking-wider">
              <span className="text-purple-400">🎨</span>
              CREATIVE SKILLS
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-wider mb-4 sm:mb-6">
            SKILLS &
            <br />
            EXPERTISE
          </h2>

          <p className="text-sm sm:text-base lg:text-lg tracking-wider text-gray-400 max-w-[20rem] sm:max-w-[25rem] lg:max-w-[35rem] mx-auto leading-relaxed px-4">
            Crafting compelling visual narratives through creative direction, videography, editing, and strategic storytelling that brings ideas to life and engages audiences.
          </p>
        </div>

        {/* Main Skills Grid */}
        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8 mb-12 sm:mb-16 lg:mb-20">
          {/* Featured Skill Card - Large */}
          <div className="lg:col-span-3">
            <div className="relative h-80 sm:h-96 lg:h-[28rem] bg-gradient-to-br from-black/40 via-gray-900/40 to-black/40 backdrop-blur-sm border border-purple-500/30 rounded-3xl overflow-hidden group hover:border-purple-500/50 transition-all duration-500">
              {/* Video Background */}
              <video
                autoPlay
                muted
                loop
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              >
                <source src="your-video-url.mp4" type="video/mp4" />
              </video>

              {/* Animated Icon Display */}
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <AnimatedIcon icon={skillsData[activeSkill].icon} isActive={true} size="large" />
              </div>

              {/* Animated background particles */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
                <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400/40 rounded-full animate-pulse"></div>
                <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-pink-400/60 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
                <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-purple-300/50 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
              </div>

              {/* Skill Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 bg-gradient-to-t from-black/95 via-black/80 to-transparent z-30">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">{skillsData[activeSkill].name}</h3>
                    <p className="text-purple-400 text-sm font-semibold uppercase tracking-wider">{skillsData[activeSkill].category}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-purple-400 mb-1">{skillsData[activeSkill].level}%</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">Proficiency</div>
                  </div>
                </div>
                
                {/* Progress bar */}
                <div className="w-full bg-gray-700/50 rounded-full h-2 mb-4">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{width: `${skillsData[activeSkill].level}%`}}
                  ></div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed">
                  {skillsData[activeSkill].description}
                </p>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>

          {/* Skills List - Compact Cards */}
          <div className="lg:col-span-2 space-y-4">
            {skillsData.map((skill, index) => (
              <div
                key={skill.name}
                className={`group cursor-pointer p-4 sm:p-5 rounded-2xl border transition-all duration-300 transform hover:scale-[1.02] ${
                  activeSkill === index
                    ? 'border-purple-500/60 bg-gradient-to-r from-purple-500/20 to-pink-500/10 shadow-xl shadow-purple-500/20'
                    : 'border-gray-700/40 bg-black/30 hover:border-purple-500/40 hover:bg-purple-500/10'
                }`}
                onClick={() => setActiveSkill(index)}
                onMouseEnter={() => setActiveSkill(index)}
              >
                <div className="flex items-center gap-4">
                  {/* Animated Icon */}
                  <AnimatedIcon icon={skill.icon} isActive={activeSkill === index} size="small" />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-purple-400 transition-colors truncate">
                        {skill.name}
                      </h4>
                      <span className="text-xs font-bold text-purple-400 ml-2">
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full font-semibold">
                        {skill.category}
                      </span>
                      
                      {/* Mini progress bar */}
                      <div className="w-16 bg-gray-700/50 rounded-full h-1.5 ml-2">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-1.5 rounded-full transition-all duration-500"
                          style={{width: `${skill.level}%`}}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <a
              className="w-full sm:w-auto border border-[#2a2a2a] py-3 px-6 sm:px-8 rounded-full text-base sm:text-lg font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20"
              href="#portfolio"
            >
              View Portfolio
            </a>
            <a
              className="w-full sm:w-auto border border-purple-500/50 py-3 px-6 sm:px-8 rounded-full text-base sm:text-lg font-semibold tracking-wider transition-all duration-300 bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 hover:shadow-xl hover:shadow-purple-500/30"
              href="#contact"
            >
              Let's Create Together
            </a>
          </div>
        </div>
      </div>

      {/* Enhanced floating elements */}
      <div className="absolute top-16 sm:top-20 left-4 sm:left-10 w-2 h-2 sm:w-4 sm:h-4 bg-purple-500/40 rounded-full animate-bounce shadow-lg shadow-purple-500/30"></div>
      <div className="absolute bottom-16 sm:bottom-20 right-4 sm:right-10 w-3 h-3 sm:w-6 sm:h-6 bg-pink-500/40 rounded-full animate-bounce shadow-lg shadow-pink-500/30" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 right-8 sm:right-20 w-1 h-1 sm:w-2 sm:h-2 bg-purple-300/60 rounded-full animate-pulse"></div>
      <div className="absolute top-1/3 left-1/4 w-2 h-2 sm:w-3 sm:h-3 bg-pink-400/30 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
    </section>
  );
};

export default Skills;