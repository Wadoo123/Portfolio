export default function TechSlider() {
  const frameworks = [
    { name: "React", logo: "/logo/React.png" },
    { name: "Flutter", logo: "/logo/Flutter.png" },
    { name: "Laravel", logo: "/logo/Laravel.png" },
    { name: "GitHub", logo: "/logo/GitHub.png" },
    { name: "GPT", logo: "/logo/GPT.png" },
    { name: "TypeScript", logo: "/logo/TypeScript.png" },
    { name: "Supabase", logo: "/logo/Supabase.png" },
    { name: "Tailwind CSS", logo: "/logo/Tailwind CSS.png" },
  ];

  const loopItems = [...frameworks, ...frameworks];

  return (
    <section className="py-10 bg-white relative">
      {/* Container sama seperti Home */}
      <div className="max-w-6xl mx-auto relative px-6 md:px-10 overflow-hidden">
        {/* Fade kiri — menempel tepat di ujung container */}
        <div
          className="absolute inset-y-0 left-0 w-20
                    bg-gradient-to-r from-white to-transparent
                    pointer-events-none z-10"
        ></div>

        {/* Fade kanan — menempel tepat di ujung container */}
        <div
          className="absolute inset-y-0 right-0 w-20
                    bg-gradient-to-l from-white to-transparent
                    pointer-events-none z-10"
        ></div>

        {/* SLIDER */}
        <div className="flex gap-6 md:gap-10 animate-scroll min-w-max">
          {loopItems.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 
                     px-4 py-3 md:px-6 md:py-4
                     bg-gray-100 rounded-xl shadow-sm 
                     min-w-[90px] md:min-w-[110px]"
            >
              <img src={item.logo} className="h-6 md:h-8 object-contain" />
              <p className="text-xs md:text-sm font-semibold text-gray-700">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
