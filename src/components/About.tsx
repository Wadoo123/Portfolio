import { useEffect, useRef } from "react";

export default function AboutMe() {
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
      id="about"
      ref={containerRef}
      className="opacity-0 translate-y-10 transition-all duration-[1200ms]"
    >
      <div
        className="max-w-6xl mx-auto px-6 md:px-6 py-20 
                grid md:grid-cols-2 gap-12 items-center justify-items-center"
      >
        {/* LEFT: IMAGE */}
        <div className="flex justify-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-blue-600 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500"></div>

            <img
              src="/src/assets/wony.jpg"
              className="relative w-64 md:w-80 rounded-3xl shadow-xl group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* RIGHT: TEXT */}
        <div className="space-y-6 translate-x-0 opacity-0 animate-delay">
          <h2 className="text-4xl font-bold font-poppins border-l-4 border-blue-600 pl-4">
            About Me
          </h2>

          <p className="text-gray-700 leading-relaxed">
            I'm <span className="font-semibold">Nizar Hadabi Erawan</span>, a
            passionate{" "}
            <span className="font-semibold">Mobile & Web Developer</span>
            who loves building clean, high-performance, and elegant digital
            products.
          </p>

          <p className="text-gray-600">
            I specialize in developing modern applications using technologies
            such as{" "}
            <span className="font-medium">
              React, Flutter, TypeScript, Laravel, Supabase
            </span>
            , and more. My focus is on writing clean, maintainable code, and
            crafting seamless user experiences.
          </p>

          {/* HIGHLIGHTS */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-4 bg-gray-100 rounded-xl shadow-sm hover:shadow-md transition">
              <p className="font-semibold text-gray-800">0 Years</p>
              <p className="text-sm text-gray-600">Experience</p>
            </div>

            <div className="p-4 bg-gray-100 rounded-xl shadow-sm hover:shadow-md transition">
              <p className="font-semibold text-gray-800">2+ Projects</p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700 transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
