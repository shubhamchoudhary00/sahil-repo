import { motion, AnimatePresence } from "motion/react";

const Alert = ({ type, text }) => {
  const alertVariants = {
    hidden: { 
      opacity: 0, 
      y: 50, 
      scale: 0.8,
      rotateX: -90 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      rotateX: 0 
    },
    exit: { 
      opacity: 0, 
      y: -50, 
      scale: 0.8,
      rotateX: 90 
    },
  };

  const isSuccess = type === "success";
  const isDanger = type === "danger";

  return (
    <AnimatePresence>
      <motion.div
        className="fixed z-50 flex items-center justify-center bottom-8 right-8"
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={alertVariants}
        transition={{ 
          duration: 0.4, 
          ease: [0.4, 0, 0.2, 1],
          type: "spring",
          stiffness: 200,
          damping: 20
        }}
      >
        <div
          className={`
            relative overflow-hidden rounded-2xl border backdrop-blur-xl shadow-2xl
            ${isSuccess 
              ? 'bg-gradient-to-r from-green-900/90 to-emerald-900/90 border-green-400/30 shadow-green-500/20' 
              : 'bg-gradient-to-r from-red-900/90 to-rose-900/90 border-red-400/30 shadow-red-500/20'
            }
          `}
        >
          {/* Background Glow Effect */}
          <div 
            className={`absolute inset-0 ${
              isSuccess 
                ? 'bg-gradient-to-r from-green-400/10 to-emerald-400/10' 
                : 'bg-gradient-to-r from-red-400/10 to-rose-400/10'
            }`}
          />
          
          {/* Top Border Accent */}
          <div 
            className={`absolute top-0 left-0 w-full h-1 ${
              isSuccess 
                ? 'bg-gradient-to-r from-green-400 to-emerald-400' 
                : 'bg-gradient-to-r from-red-400 to-rose-400'
            }`}
          />

          <div className="relative z-10 flex items-center gap-4 p-4 sm:p-6">
            {/* Icon */}
            <motion.div
              className={`
                flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center
                ${isSuccess 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                  : 'bg-gradient-to-r from-red-500 to-rose-500'
                }
              `}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              {isSuccess ? (
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </motion.div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <motion.div
                className="flex items-center gap-3 mb-1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <span
                  className={`
                    px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full
                    ${isSuccess 
                      ? 'bg-green-500/20 text-green-300 border border-green-400/30' 
                      : 'bg-red-500/20 text-red-300 border border-red-400/30'
                    }
                  `}
                >
                  {isSuccess ? "Success" : "Failed"}
                </span>
              </motion.div>
              
              <motion.p
                className="text-white font-medium text-sm sm:text-base leading-relaxed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {text}
              </motion.p>
            </div>

            {/* Decorative Elements */}
            <div 
              className={`
                absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 rounded-tr-xl
                ${isSuccess ? 'border-green-400/30' : 'border-red-400/30'}
              `}
            />
            <div 
              className={`
                absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 rounded-bl-xl
                ${isSuccess ? 'border-green-400/30' : 'border-red-400/30'}
              `}
            />
          </div>

          {/* Pulse Animation */}
          <motion.div
            className={`
              absolute inset-0 rounded-2xl
              ${isSuccess 
                ? 'shadow-[0_0_30px_10px_rgba(34,197,94,0.2)]' 
                : 'shadow-[0_0_30px_10px_rgba(239,68,68,0.2)]'
              }
            `}
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Alert;