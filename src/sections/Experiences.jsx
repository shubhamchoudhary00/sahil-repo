import { Timeline } from "../component/Timeline";
import { experiences } from "../constants";

const Experiences = () => {
  return (
    <section
      className="relative min-h-screen py-20 overflow-hidden bg-gradient-to-b from-black via-[#0a0a0a] to-[#111]"
      id="experiences"
    >
      {/* Glowing background blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute w-[40rem] h-[40rem] bg-purple-500/20 rounded-full blur-[120px] top-[10%] right-[-20%]" />
        <div className="absolute w-[35rem] h-[35rem] bg-pink-500/10 rounded-full blur-[120px] bottom-[10%] left-[-20%]" />
      </div>

      {/* Section Header */}
      <div
        className="text-center mb-20 px-6 sm:px-12 lg:px-20"
        data-aos="fade-up"
        data-aos-duration="1200"
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-white to-gray-300 tracking-tight mb-4">
          Professional <span className="text-purple-400">Journey</span>
        </h2>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          A cinematic walkthrough of my creative evolution and collaborations.
        </p>
      </div>

      {/* Decorative Line */}
      <div
        className="bg-gradient-to-r from-transparent via-purple-500/40 to-transparent h-[2px] w-full mb-16 rounded-full max-w-7xl mx-auto"
        data-aos="fade-up"
        data-aos-delay="200"
      />

      <Timeline data={experiences} />
    </section>
  );
};

export default Experiences;
