// src/data/projectsData.ts

export const projects = [
  {
    id: 1,
    title: "Coffee Ordering App",
    description:
      "Mobile app for ordering and tracking coffee orders in real time.",
    image: "/src/assets/wony.jpg",
    tools: ["Flutter", "Firebase", "Figma"],
    detail: {
      overview:
        "This is a complete mobile coffee ordering app with real-time tracking, payment integration, and a modern UI.",
      features: [
        "Real-time order updates",
        "Multiple payment options",
        "Dark/Light theme",
      ],
      gallery: [
        "/src/assets/wony.jpg",
        "/src/assets/wony.jpg",
        "/src/assets/wony.jpg",
      ],
    },
  },

  {
    id: 2,
    title: "E-Commerce Website",
    description: "A modern and responsive online store built with React.",
    image: "/src/assets/wony.jpg",
    tools: ["React", "Supabase", "Tailwind CSS"],
    detail: {
      overview:
        "A fast and scalable e-commerce website complete with authentication, product listing, and checkout.",
      features: [
        "User Authentication",
        "Real-time database",
        "Fast product searching",
      ],
      gallery: ["/src/assets/wony.jpg", "/src/assets/wony.jpg"],
    },
  },
];
