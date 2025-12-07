import { useParams, useNavigate } from "react-router-dom";
import { projects } from "../data/projectsData";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) return <p className="p-20">Project not found.</p>;

  return (
    <section className="px-6 md:px-20 py-20">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-blue-600 hover:underline"
      >
        ← Back
      </button>

      <h1 className="text-4xl font-bold mb-6">{project.title}</h1>

      <img
        src={project.image}
        className="w-full max-w-4xl rounded-xl shadow mb-10"
      />

      <p className="text-gray-700 mb-6">{project.description}</p>

      {/* Tools */}
      <div className="flex flex-wrap gap-3 mb-10">
        {project.tools.map((tool, i) => (
          <span
            key={i}
            className="px-4 py-2 bg-gray-200 rounded-lg text-sm font-medium"
          >
            {tool}
          </span>
        ))}
      </div>

      {/* Detail Section */}
      {project.detail && (
        <>
          {/* Overview */}
          <h2 className="text-2xl font-bold mt-10">Overview</h2>
          <p className="text-gray-600">{project.detail.overview}</p>

          {/* Features */}
          <h2 className="text-2xl font-bold mt-10">Features</h2>
          <ul className="list-disc ml-6 text-gray-600">
            {project.detail.features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>

          {/* Gallery */}
          <h2 className="text-2xl font-bold mt-10">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-4">
            {project.detail.gallery.map((img, i) => (
              <img key={i} src={img} className="rounded-xl shadow" />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
