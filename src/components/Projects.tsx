import { useNavigate } from "react-router-dom";
import { projects } from "../data/projectsData";

export default function Projects() {
  const navigate = useNavigate();

  return (
    <section className="px-6 md:px-20 py-20" id="projects">
      <h2 className="text-4xl font-bold mb-10 border-l-4 border-blue-600 pl-4">
        My Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-10">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer flex flex-col"
            onClick={() => navigate(`/project/${project.id}`)}
          >
            <img
              src={project.image}
              className="w-full h-48 object-cover rounded-t-xl"
            />

            {/* Inner container */}
            <div className="p-5 flex flex-col flex-grow">
              {/* Title + Desc + Tools */}
              <div className="space-y-3 flex-grow">
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="text-gray-600 text-sm">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tools.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-200 rounded-lg text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Button di bawah */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/project/${project.id}`);
                }}
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700"
              >
                See More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
