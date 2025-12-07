import { useEffect, useRef } from "react";
import Particles from "./Particles";

export default function Contact() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = containerRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("animate-show");
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative overflow-hidden opacity-0 translate-y-10 transition-all duration-[1200ms] py-20 px-6 md:px-20"
    >
      {/* Background Particles */}
      <Particles />

      <h2 className="text-4xl font-bold mb-10 border-l-4 border-blue-600 pl-4">
        Contact
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 relative z-10">
        {/* LEFT SIDE — CONTACT INFO CARD */}
        <div className="bg-white/70 backdrop-blur-xl p-10 rounded-3xl shadow-lg border border-gray-200">
          <h2 className="text-4xl font-bold mb-6 border-l-4 border-blue-600 pl-4">
            Contact Me
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            Feel free to reach out if you have a project in mind, want to
            collaborate, or just want to say hi. I usually respond within 24
            hours.
          </p>

          <div className="space-y-4 text-gray-700">
            <p className="flex items-center gap-3">
              <i className="fa-solid fa-envelope text-blue-600 text-xl"></i>
              nizar@example.com
            </p>

            <p className="flex items-center gap-3">
              <i className="fa-solid fa-location-dot text-blue-600 text-xl"></i>
              Indonesia
            </p>

            <p className="flex items-center gap-3">
              <i className="fa-solid fa-circle-check text-blue-600 text-xl"></i>
              Available for freelance work
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 pt-6 text-2xl">
            <a
              href="https://github.com"
              target="_blank"
              className="hover:text-blue-600 transition"
            >
              <i className="fa-brands fa-github"></i>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="hover:text-blue-600 transition"
            >
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="hover:text-blue-600 transition"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>

        {/* RIGHT SIDE — CONTACT FORM */}
        <div className="bg-white/70 backdrop-blur-xl p-10 rounded-3xl shadow-lg border border-gray-200">
          <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition"
              required
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition"
              required
            />

            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition"
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-semibold transition shadow-md"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
