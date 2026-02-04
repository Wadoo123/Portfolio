import { useParams, useNavigate } from "react-router-dom";
import { projects } from "../data/projectsData";
import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink, CheckCircle2, Layout, Cpu } from "lucide-react";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) return <p className="p-20 text-center font-medium">Project not found.</p>;

  const isMobile = project.category.toLowerCase().includes("mobile") || 
                   project.tools.some(t => t.includes("Native") || t.includes("Flutter"));
  const isWebsite = !isMobile;

  return (
    <div className="bg-[#F4F7F9] min-h-screen pb-24 font-['Montserrat'] text-slate-800 tracking-tight">
      
      {/* 1. Navigation */}
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.1em] text-slate-400 hover:text-blue-600 transition-all group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
          Back to Projects
        </button>
      </div>

      <main className="max-w-6xl mx-auto px-6 space-y-10">
        
        {/* 2. Hero Card */}
        <section className="bg-white p-4 rounded-[1.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white">
          <div className="relative w-full aspect-[21/9] rounded-[1.2rem] overflow-hidden bg-slate-100">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>
        </section>

        {/* 3. Title & Info Card */}
        <section className="bg-white p-10 md:p-14 rounded-[1.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
            <div className="lg:col-span-2 space-y-8 text-left">
              <div className="flex items-center gap-4">
                <span className="px-4 py-1.5 bg-slate-900 text-white rounded-md text-[11px] font-bold uppercase tracking-widest">
                  {project.category}
                </span>
                <div className="flex gap-2">
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors">
                      <Github size={20} className="text-slate-600"/>
                    </a>
                  )}
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" className="p-2.5 bg-blue-50 hover:bg-blue-100 rounded-full transition-colors text-blue-600">
                      <ExternalLink size={20}/>
                    </a>
                  )}
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">{project.title}</h1>
              <p className="text-[14px] md:text-[15px] text-slate-500 leading-relaxed font-medium max-w-2xl text-justify">
                {project.detail.overview}
              </p>
            </div>

            {/* Meta Data */}
            <div className="space-y-6 lg:border-l lg:pl-12 border-slate-100 text-left">
              <div className="flex justify-between items-center">
                <span className="text-[12px] font-bold text-slate-400 uppercase tracking-wider">Category</span>
                <span className="text-[14px] font-bold text-slate-800">{project.category}</span>
              </div>
              <div className="flex justify-between items-center border-y border-slate-50 py-4">
                <span className="text-[12px] font-bold text-slate-400 uppercase tracking-wider">Status</span>
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-[12px] uppercase">
                  <CheckCircle2 size={16} /> published
                </div>
              </div>
              <div className="space-y-4">
                <span className="text-[12px] font-bold text-slate-400 uppercase block tracking-widest flex items-center gap-2">
                  <Cpu size={14} /> Tech Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span key={tool} className="px-3.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[12px] font-bold text-slate-600 hover:border-blue-300 transition-colors">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Features & Conditional Emulator */}
        <section className="bg-white p-10 md:p-14 rounded-[1.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-10 text-left">
              <div className="space-y-3">
                <h2 className="text-3xl font-black italic flex items-center gap-3 italic">
                  <Layout size={24} className="text-blue-600 not-italic" /> Main Features
                </h2>
                <div className="w-16 h-1.5 bg-blue-600 rounded-full"></div>
              </div>
              
              <div className="space-y-4">
                {project.detail.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-5 p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:bg-slate-900 transition-all duration-500 shadow-sm cursor-default">
                    <span className="text-[14px] font-black text-blue-600 group-hover:text-blue-400 transition-colors">0{idx + 1}</span>
                    <span className="text-[14px] font-bold text-slate-700 group-hover:text-white transition-colors leading-snug">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* DYNAMIC EMULATOR */}
            <div className="flex justify-center lg:justify-end relative">
              {isWebsite ? (
                /* DESKTOP MOCKUP (Laptop Style) */
                <div className="relative w-full max-w-[520px]">
                   <div className="absolute -inset-10 bg-blue-500/10 blur-[100px] rounded-full"></div>
                   <div className="relative z-10">
                      <div className="bg-slate-800 p-[8px] rounded-t-2xl shadow-2xl border border-slate-700">
                        <div className="bg-white aspect-video rounded-md overflow-hidden border border-slate-900/10">
                           <img src={project.detail.gallery[0]} className="w-full h-full object-cover" alt="Web View" />
                        </div>
                      </div>
                      <div className="relative">
                        <div className="bg-slate-700 h-[10px] w-[110%] -ml-[5%] rounded-b-2xl border-t border-slate-600 shadow-2xl"></div>
                        <div className="bg-slate-600 h-[5px] w-[24%] mx-auto rounded-b-xl"></div>
                      </div>
                   </div>
                </div>
              ) : (
                /* MOBILE MOCKUP (Portrait) */
                <div className="relative">
                  <div className="absolute -inset-14 bg-blue-500/10 blur-[120px] rounded-full"></div>
                  <div className="w-[280px] aspect-[9/19] border-[12px] border-slate-950 rounded-[3.5rem] shadow-2xl overflow-hidden relative bg-black">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-slate-950 rounded-b-3xl z-20"></div>
                    <img src={project.detail.gallery[0]} className="w-full h-full object-cover" alt="Mobile Preview" />
                  </div>
                </div>
              )}
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}