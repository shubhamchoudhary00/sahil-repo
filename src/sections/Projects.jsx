import { useState } from "react";
import Project from "../component/Project";
import { myProjects } from "../constants";
import { motion, useMotionValue, useSpring } from "motion/react";

const Projects = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 15, stiffness: 80 });
  const springY = useSpring(y, { damping: 15, stiffness: 80 });
  
  const handleMouseMove = (e) => {
    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };
  
  const [preview, setPreview] = useState(null);
  const [hoveredVideo, setHoveredVideo] = useState(null);
  const [expandedVideo, setExpandedVideo] = useState(null);

  const videoProjects = [
    {
      id: 1,
      title: "Music Video Production",
      youtubeUrl: "https://www.youtube.com/embed/Ins9IjbjUP0", // Replace with your YouTube embed URL
      thumbnail: "🎵",
      description: "High-energy music video with creative cinematography",
    },
    {
      id: 2,
      title: "Government Campaign",
      youtubeUrl: "https://www.youtube.com/embed/PNgSejyTHxA", // Replace with your YouTube embed URL
      thumbnail: "📱",
      description: "Viral-ready content for digital platforms",
    },
    {
      id: 3,
      title: "Commercial Production",
      youtubeUrl: "https://www.youtube.com/embed/boTrQsUdj_A", // Replace with your YouTube embed URL
      thumbnail: "🎬",
      description: "Brand storytelling and product showcase",
    },
    {
      id: 4,
      title: "Web Series",
      youtubeUrl: "https://www.youtube.com/embed/nTmDQ_MYFFQ", // Replace with your YouTube embed URL
      thumbnail: "🎥",
      description: "In-depth narrative and authentic storytelling",
    },
  ];

  // Helper function to get YouTube thumbnail from embed URL
  const getYouTubeThumbnail = (embedUrl) => {
    const videoId = embedUrl.split('/embed/')[1];
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };
  
  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-screen py-20 px-6 sm:px-12 lg:px-20"
      id="projects"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="h-0 w-[35rem] absolute top-[10%] left-[-10%] shadow-[0_0_800px_25px_#c084fc] rotate-[45deg] opacity-30"></div>
        <div className="h-0 w-[30rem] absolute bottom-[20%] right-[-15%] shadow-[0_0_600px_20px_#d8b4fe] -rotate-[60deg] opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            My Selected 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 ml-3">
              Projects
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Explore my latest work showcasing creative direction, storytelling, and visual production excellence
          </p>
        </div>

        {/* Decorative Line */}
        <div 
          className="bg-gradient-to-r from-transparent via-purple-400/50 to-transparent h-[2px] w-full mb-16 rounded-full"
          data-aos="fade-up"
          data-aos-delay="200"
        />

        {/* Featured Video Gallery - 2x2 Grid */}
        <div className="mb-20" data-aos="fade-up">
          {/* Gallery Title */}
          <div className="mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3 mb-2">
              <span className="text-3xl">🎬</span>
              Featured Video Work
            </h3>
            <p className="text-gray-400 text-sm md:text-base">Watch my latest creative productions and storytelling</p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {videoProjects.map((project, index) => (
              <motion.div
                key={project.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredVideo(project.id)}
                onMouseLeave={() => setHoveredVideo(null)}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Video Container */}
                <div className="relative w-full h-full bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/40 group-hover:border-purple-300/80 transition-all duration-300 overflow-hidden shadow-lg shadow-purple-500/10 group-hover:shadow-purple-500/30">
                  
                  {/* YouTube Thumbnail Background */}
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-300"
                    style={{
                      backgroundImage: `url(${getYouTubeThumbnail(project.youtubeUrl)})`,
                    }}
                  />

                  {/* Content Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6">
                    
                    {/* Play Icon - Centered */}
                    <motion.button
                      onClick={() => setExpandedVideo(project.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer focus:outline-none"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={hoveredVideo === project.id ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-red-600 backdrop-blur-md flex items-center justify-center shadow-2xl shadow-red-500/50 hover:shadow-red-500/80 hover:scale-110 transition-all duration-300 border-2 border-red-300/30 active:scale-95">
                        <i className="bx bx-play text-white text-4xl ml-1"></i>
                      </div>
                    </motion.button>

                    {/* Title and Description - Bottom */}
                    <div className="absolute bottom-0 left-0 right-0 w-full px-6 py-6">
                      <h3 className="text-xl font-bold text-white mb-2 drop-shadow-lg">{project.title}</h3>
                      <p className="text-sm text-gray-200 drop-shadow-lg">{project.description}</p>
                    </div>
                  </div>

                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/20 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div 
          className="bg-gradient-to-r from-transparent via-purple-400/30 to-transparent h-[1px] w-full my-20 rounded-full"
        />

        {/* Other Projects Section */}
        <div className="mb-10">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <span className="text-2xl">📂</span>
            Other Notable Projects
          </h3>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {myProjects.map((project, index) => (
            <div
              key={project.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <Project 
                {...project} 
                setPreview={setPreview}
                index={index}
              />
            </div>
          ))}
        </div>

        {/* Preview Image */}
        {preview && typeof preview === 'string' && !preview.endsWith('.mp4') && (
          <motion.div
            className="fixed top-0 left-0 z-50 pointer-events-none"
            style={{ x: springX, y: springY }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="relative">
              <img
                className="object-cover h-64 w-80 rounded-2xl shadow-2xl border border-purple-400/20"
                src={preview}
                alt="Project preview"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              <div className="absolute inset-0 shadow-[0_0_50px_10px_rgba(192,132,252,0.3)] rounded-2xl"></div>
            </div>
          </motion.div>
        )}
      </div>

      {/* YouTube Video Modal */}
      {expandedVideo && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setExpandedVideo(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border border-purple-400/50 shadow-2xl shadow-purple-500/50"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <iframe
              width="100%"
              height="100%"
              src={videoProjects.find((p) => p.id === expandedVideo)?.youtubeUrl + "?autoplay=1"}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            />

            {/* Close Button */}
            <button
              onClick={() => setExpandedVideo(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/60 hover:bg-black/80 rounded-full transition-all duration-300 border border-white/20"
            >
              <i className="bx bx-x text-white text-2xl"></i>
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Projects;