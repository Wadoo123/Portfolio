import { useEffect, useState } from "react";

export default function FlipCard() {
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFlipped((prev) => !prev);
    }, 4000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-64 md:w-100 h-100 perspective">
      <div
        className={`relative w-full h-full duration-700 transform-style-preserve-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* FRONT */}
        <div className="absolute w-full h-full backface-hidden">
          <img
            src="/src/assets/wony.jpg"
            className="w-full h-full object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* BACK */}
        <div className="absolute w-full h-full rotate-y-180 backface-hidden">
          <img
            src="/src/assets/wony2.jpg"
            className="w-full h-full object-cover rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}
