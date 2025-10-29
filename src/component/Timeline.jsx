"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

export const Timeline = ({ data }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 60%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto"
      ref={containerRef}
    >
      <div ref={ref} className="relative pb-20">
        {data.map((item, index) => (
          <motion.div
            key={index}
            className="flex justify-start pt-10 md:pt-28 md:gap-10 group relative"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            {/* Timeline Node */}
            <div className="sticky top-40 z-30 flex flex-col items-center self-start max-w-xs md:max-w-sm md:w-full">
              {/* Glowing Node */}
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 20px 6px rgba(192,132,252,0.4)",
                    "0 0 35px 10px rgba(192,132,252,0.6)",
                    "0 0 20px 6px rgba(192,132,252,0.4)",
                  ],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  ease: "easeInOut",
                }}
                className="absolute flex items-center justify-center w-12 h-12 rounded-full -left-[18px]
                  bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-purple-400/40 shadow-lg"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-pink-400" />
              </motion.div>

              {/* Year / Company / Role (Desktop) */}
              <div className="hidden md:flex flex-col gap-2 pl-20">
                <motion.h3
                  className="text-purple-400 font-extrabold text-2xl lg:text-3xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {item.year}
                </motion.h3>
                <h3 className="text-white group-hover:text-purple-300 transition-colors duration-300 text-xl lg:text-2xl">
                  {item.company}
                </h3>
                <h4 className="text-gray-400 group-hover:text-gray-200 transition-colors duration-300 text-lg font-medium">
                  {item.role}
                </h4>
              </div>
            </div>

            {/* Experience Card */}
            <div className="relative w-full pl-20 md:pl-4">
              <motion.div
                className="relative bg-gradient-to-br from-white/5 via-transparent to-white/5 
                backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10
                group-hover:border-purple-400/40 transition-all duration-500 shadow-2xl
                hover:shadow-[0_0_60px_12px_rgba(192,132,252,0.15)]"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 to-pink-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

                {/* Mobile Heading */}
                <div className="block mb-6 md:hidden">
                  <h3 className="text-purple-400 font-bold text-lg mb-1">
                    {item.year}
                  </h3>
                  <h3 className="text-white font-semibold text-base mb-1">
                    {item.company}
                  </h3>
                  <h3 className="text-gray-400 font-medium text-sm">
                    {item.role}
                  </h3>
                </div>

                {/* Description */}
                <div className="relative z-10 space-y-4">
                  {item.description.map((line, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-3 group/item"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex-shrink-0 w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mt-2 group-hover/item:scale-125 transition-transform duration-300"></div>
                      <p className="text-gray-300 group-hover:text-gray-100 transition-colors duration-300 leading-relaxed text-sm md:text-base">
                        {line}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-purple-400/20 group-hover:border-purple-400/40 transition-colors duration-300"></div>
              </motion.div>
            </div>
          </motion.div>
        ))}

        {/* Vertical Timeline Line */}
        <div
          style={{ height: `${height}px` }}
          className="absolute md:left-1 left-1 top-0 overflow-hidden w-[3px] 
          bg-gradient-to-b from-transparent via-gray-700/30 to-transparent rounded-full"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[3px] bg-gradient-to-t from-pink-400 via-purple-400/80 to-white rounded-full shadow-[0_0_15px_4px_rgba(192,132,252,0.5)]"
          />
        </div>

        {/* End Glow */}
        <motion.div
          className="absolute bottom-0 left-0 w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full -translate-x-1/2 shadow-[0_0_35px_10px_rgba(192,132,252,0.5)]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
    </div>
  );
};
