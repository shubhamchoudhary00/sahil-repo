import { useState } from "react";
import emailjs from "@emailjs/browser";
import Alert from "../component/Alert";
import { Particles } from "../component/Particles";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import axios from "axios";

const API_URL = import.meta.env.VITE_BASE_URL;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState("success");
  const [alertMessage, setAlertMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showAlertMessage = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!formData.email || !formData.name || !formData.phone) {
        toast.error("Please provide all required fields");
        return;
      }
      setIsLoading(true);
      await axios.post(`${API_URL}`, formData);
      setIsLoading(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
      showAlertMessage("success", "Your message has been sent!");
    } catch (error) {
      console.log("error", error);
      setIsLoading(false);
      showAlertMessage("danger", "Something went wrong");
    }
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center py-20 px-6 sm:px-12 lg:px-20 overflow-hidden bg-gradient-to-b from-black via-[#0a0a0a] to-[#111]"
      id="contact"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-20">
        {/* Gradient Glows */}
        <div className="absolute w-[45rem] h-[45rem] bg-purple-500/20 rounded-full blur-[120px] top-[15%] left-[-20%]" />
        <div className="absolute w-[40rem] h-[40rem] bg-pink-500/10 rounded-full blur-[120px] bottom-[10%] right-[-20%]" />
      </div>

      {/* Background Image */}
      <div 
        className="absolute inset-0 z-10 opacity-20"
        style={{
          backgroundImage: "url('/images/contact.png')",
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
    
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-black/20 to-black/40" />

      {/* Particles */}
      <Particles
        className="absolute inset-0 -z-10"
        quantity={120}
        ease={80}
        color={"#c084fc"}
        refresh
      />

      {showAlert && <Alert type={alertType} text={alertMessage} />}

      {/* Contact Content */}
      <div className="w-full max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-white to-gray-300">
            Let's Work <span className="text-purple-400">Together</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Ready to craft something cinematic? Let's collaborate and bring
            imagination to life.
          </p>
        </div>

        {/* Form Container */}
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-transparent to-white/5 backdrop-blur-sm shadow-[0_8px_32px_0_rgba(192,132,252,0.25)]"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          data-aos="fade-up"
        >
          {/* Glow Layer */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 to-pink-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

          {/* Accents */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent" />
          <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-purple-400/20 rounded-tr-2xl" />
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-purple-400/20 rounded-bl-2xl" />

          {/* Content */}
          <div className="relative z-10 p-8 md:p-12">
            <div className="mb-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Send Me a Message
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Whether it's a brand film, a portfolio concept, or a creative
                collaboration — let's discuss your vision.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-6" onSubmit={handleSubmit}>
              {[
                { id: "name", label: "Full Name", type: "text", placeholder: "John Doe" },
                { id: "email", label: "Email Address", type: "email", placeholder: "john@email.com" },
                { id: "phone", label: "Phone Number", type: "tel", placeholder: "9996663322" },
              ].map((field, i) => (
                <motion.div
                  key={field.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <label
                    htmlFor={field.id}
                    className="block text-purple-300 font-semibold mb-2"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-400/50 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300 backdrop-blur-sm"
                    placeholder={field.placeholder}
                    value={formData[field.id]}
                    onChange={handleChange}
                    required
                  />
                </motion.div>
              ))}

              {/* Message */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <label
                  htmlFor="message"
                  className="block text-purple-300 font-semibold mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className="w-full px-4 py-3 bg-black/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-400/50 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300 backdrop-blur-sm resize-none"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </motion.div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 px-6 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-400 text-white font-bold rounded-xl hover:from-purple-400 hover:to-pink-400 focus:outline-none focus:ring-4 focus:ring-purple-400/30 transition-all duration-300 shadow-[0_0_25px_rgba(192,132,252,0.3)] hover:shadow-[0_0_40px_rgba(192,132,252,0.4)] disabled:opacity-70 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <span className="flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <motion.div
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <i className="bx bx-send text-lg"></i>
                    </>
                  )}
                </span>
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 mb-4">Or reach out directly at</p>
          <a
            href="mailto:Sahils.si1909@gmail.com"
            className="text-purple-400 hover:text-pink-400 transition-colors duration-300 font-semibold text-lg"
          >
            Sahils.si1909@gmail.com
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;