import FlipCard from "./FlipCard";
import Particles from "./Particles";

// src/components/Home.tsx
export default function Home() {
  return (
    <section
      className="min-h-screen flex items-center px-6 md:px-30 pt-15 relative overflow-hidden"
      id="home"
    >

      <Particles />

      <div className="grid md:grid-cols-2 gap-10 items-center w-full">
        {/* LEFT SIDE */}
        <div className="space-y-4 pl-4 md:pl-10">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            I'm <span className="text-blue-600">Nizar Hadabi Erawan</span>
          </h1>

          <h2 className="text-xl text-gray-700">Mobile & Web Developer</h2>

          <p className="text-gray-600 max-w-md">
            I'm a coder focused on developing mobile applications and modern
            websites with high performance and a clean appearance.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 pt-3 text-2xl">
            <a
              href="https://instagram.com"
              target="_blank"
              className="hover:text-blue-600"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              className="hover:text-blue-600"
            >
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="mailto:email@example.com" className="hover:text-blue-600">
              <i className="fa-solid fa-envelope"></i>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="hover:text-blue-600"
            >
              <i className="fa-brands fa-linkedin"></i>
            </a>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex justify-center translate-x-4 md:translate-x-10">
          <FlipCard />
        </div>
      </div>
    </section>
  );
}
