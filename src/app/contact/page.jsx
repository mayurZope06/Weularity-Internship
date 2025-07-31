"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FaInstagram, FaGithub, FaLinkedin, FaDiscord } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import { AnimatePresence, motion } from "framer-motion";
import FAQ from "../../components/FAQ";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("https://formspree.io/f/mgvzzrjq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success("Message sent successfully! 🎉");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        setShowThankYou(true);
      } else {
        toast.error("Something went wrong. Please try again!");
      }
    } catch (error) {
      toast.error("Network error. Please try again later!");
    } finally {
      setLoading(false);
    }
  };

  const IconItem = ({ Icon }) => {
    const containerRef = useRef(null);
    const topIconRef = useRef(null);
    const bottomIconRef = useRef(null);
    const tlRef = useRef(null);

    useEffect(() => {
      const container = containerRef.current;
      const topIcon = topIconRef.current;
      const bottomIcon = bottomIconRef.current;

      const onEnter = () => {
        tlRef.current?.kill();
        const tl = gsap.timeline();
        tl.to(
          topIcon,
          {
            y: -12,
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          0
        );
        tl.fromTo(
          bottomIcon,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
          0
        );
        tlRef.current = tl;
      };

      const onLeave = () => {
        tlRef.current?.kill();
        const tl = gsap.timeline();
        tl.to(
          bottomIcon,
          {
            y: 12,
            opacity: 0,
            duration: 0.4,
            ease: "power2.inOut",
          },
          0
        );
        tl.fromTo(
          topIcon,
          { y: -12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.inOut" },
          0
        );
        tlRef.current = tl;
      };

      container.addEventListener("mouseenter", onEnter);
      container.addEventListener("mouseleave", onLeave);

      return () => {
        container.removeEventListener("mouseenter", onEnter);
        container.removeEventListener("mouseleave", onLeave);
      };
    }, []);

    return (
      <div
        ref={containerRef}
        className="w-10 h-10 relative rounded-full border-[0.5px] border-[#303030] hover:border-[#707070] flex items-center justify-center cursor-pointer overflow-hidden"
      >
        <Icon ref={topIconRef} className="absolute text-white text-xl" />
        <Icon
          ref={bottomIconRef}
          className="absolute text-white text-xl opacity-0"
        />
      </div>
    );
  };

  return (
    <>
      <section className="bg-[black] w-full py-20 px-4 md:px-8 overflow-hidden relative pb-32">
        <Toaster position="top-center" reverseOrder={false} />
        <div className="container mx-auto">
          <h2
            className="text-white text-4xl md:text-6xl font-bold mt-34 text-center"
            style={{
              fontFamily: "MangoGrotesque",
              fontSize: "clamp(1rem, 6vw, 16vw)",
            }}
          >
            LET'S TALK <span className="text-[#707070]">IDEAS</span>
          </h2>
          <h2
            className="text-sm text-white text-center"
            style={{
              fontFamily: "Instruments Sans",
              fontSize: "clamp(1rem, 12px, 12px)",
            }}
          >
            WE&apos;RE HERE TO COLLABORATE
          </h2>
          <p
            className="text-[#AEAEAE] text-center mt-4 mx-auto w-110"
            style={{
              fontFamily: "Instruments Sans",
              fontSize: "clamp(1rem, 12px, 12px)",
              lineHeight: "1.1",
            }}
          >
            Our creative team is eager to hear your vision and help shape your
            brand’s future. Reach out today to start a conversation.
          </p>
        </div>

        {/* icons */}
        <div className="flex gap-4 md:gap-10 justify-center mt-6">
          <a
            href="https://instagram.com/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <IconItem Icon={FaInstagram} />
          </a>
          <a
            href="https://github.com/JaiThakur10"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <IconItem Icon={FaGithub} />
          </a>
          <a
            href="https://www.linkedin.com/in/jitender-thakur-693813275/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <IconItem Icon={FaLinkedin} />
          </a>
          <a
            href="https://discord.gg/N8UE2nqc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Discord"
          >
            <IconItem Icon={FaDiscord} />
          </a>
        </div>

        {/* contact form */}
        <form
          onSubmit={handleSubmit}
          className="mt-12 max-w-2xl mx-auto border border-[#333333] flex flex-col gap-6 bg-[#1B1B1B] p-8 "
          style={{
            fontFamily: "Instruments Sans",
            fontSize: "clamp(1rem, 12px, 12px)",
          }}
        >
          {/* NAME */}
          <div className="flex flex-col gap-2">
            <label className="text-white text-sm font-semibold tracking-wide">
              NAME
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="p-3  bg-[#222222] text-white border border-[#333333] hover:border-[#707070] focus:outline-none focus:border-[#707070]"
            />
          </div>

          {/* EMAIL */}
          <div className="flex flex-col gap-2">
            <label className="text-white text-sm font-semibold tracking-wide">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="p-3  bg-[#222222] text-white border border-[#333333] hover:border-[#707070] focus:outline-none focus:border-[#707070]"
            />
          </div>

          {/* PHONE */}
          <div className="flex flex-col gap-2">
            <label className="text-white text-sm font-semibold tracking-wide">
              PHONE NUMBER
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="p-3  bg-[#222222] text-white border border-[#333333] hover:border-[#707070] focus:outline-none focus:border-[#707070]"
            />
          </div>

          {/* SUBJECT */}
          <div className="flex flex-col gap-2">
            <label className="text-white text-sm font-semibold tracking-wide">
              SUBJECT
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="p-3  bg-[#222222] text-white border border-[#333333] hover:border-[#707070] focus:outline-none focus:border-[#707070]"
            />
          </div>

          {/* MESSAGE */}
          <div className="flex flex-col gap-2">
            <label className="text-white text-sm font-semibold tracking-wide">
              MESSAGE
            </label>
            <textarea
              name="message"
              rows="2"
              value={formData.message}
              onChange={handleChange}
              required
              className="p-3  bg-[#222222] text-white border border-[#333333] hover:border-[#707070] focus:outline-none focus:border-[#707070]"
            ></textarea>
          </div>

          {/* Button with loading spinner */}
          <button
            type="submit"
            disabled={loading}
            className="mt-6 py-3 px-6 bg-white hover:bg-[#111111] text-black hover:text-white hover:border-white hover:border rounded-none font-semibold tracking-wider  transition flex items-center justify-center"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 11-8 8z"
                  ></path>
                </svg>
                Sending...
              </div>
            ) : (
              "SEND MESSAGE"
            )}
          </button>
        </form>

        {/* Thank You Modal */}
        <AnimatePresence>
          {showThankYou && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="bg-white text-center p-8 rounded-md shadow-md max-w-sm w-full"
              >
                <h2 className="text-2xl font-bold mb-4 text-black">
                  Thank You!
                </h2>
                <p className="text-black mb-6">
                  We have received your message and will get back to you soon.
                </p>
                <button
                  onClick={() => setShowThankYou(false)}
                  className="mt-4 py-2 px-6 bg-black text-white font-semibold rounded hover:bg-gray-800 transition"
                >
                  OK
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[90%] h-px bg-white/10"></div>
      </section>

      {/* faq section */}
      <FAQ />
    </>
  );
}

export default ContactPage;
