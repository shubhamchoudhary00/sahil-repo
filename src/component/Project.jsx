import React, { useState } from "react";
import ProjectDetails from "./ProjectDetails";
import { motion } from "motion/react";

const Project = ({
  title,
  description,
  subDescription,
  href,
  image,
  tags,
  setPreview,
  index
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <motion.div
        className="relative group"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {/* Project Card */}
        <div
          className={`
            relative overflow-hidden rounded-3xl border border-gray-800/50 
            bg-gradient-to-br from-gray-900/80 via-gray-800/50 to-gray-900/80 
            backdrop-blur-lg p-8 transition-all duration-500 hover:border-orange-400/50
            ${isHovered ? 'shadow-[0_0_80px_10px_rgba(233,155,99,0.15)]' : 'shadow-2xl'}
          `}
          onMouseEnter={() => {
            setPreview(image);
            setIsHovered(true);
          }}
          onMouseLeave={() => {
            setPreview(null);
            setIsHovered(false);
          }}
        >
          {/* Background Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400/5 to-yellow-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Project Number */}
          <div className="absolute top-4 right-4 text-6xl font-bold text-orange-400/10 group-hover:text-orange-400/20 transition-colors duration-500">
            {String(index + 1).padStart(2, '0')}
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8">
            {/* Project Info */}
            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-orange-300 transition-colors duration-300">
                  {title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base mt-2 line-clamp-2">
                  {description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="px-3 py-1 text-xs md:text-sm font-medium text-orange-300 bg-orange-400/10 border border-orange-400/20 rounded-full backdrop-blur-sm hover:bg-orange-400/20 transition-colors duration-300"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <motion.button
              onClick={() => setIsModalOpen(true)}
              className="group/btn flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 shadow-lg hover:shadow-orange-500/25"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>View Details</span>
              <motion.div
                className="w-5 h-5"
                animate={{ x: isHovered ? 5 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <svg
                  className="w-full h-full"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </motion.div>
            </motion.button>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
      </motion.div>

      {/* Separator Line */}
      <div className="bg-gradient-to-r from-transparent via-gray-700/50 to-transparent h-[1px] w-full mt-8" />

      {/* Project Details Modal */}
      {isModalOpen && (
        <ProjectDetails
          title={title}
          description={description}
          subDescription={subDescription}
          image={image}
          tags={tags}
          href={href}
          closeModal={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};

export default Project;