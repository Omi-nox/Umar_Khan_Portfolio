import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { FaArrowLeft, FaShieldAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
const projects = [
  {
    title: "Omi Portfolio",
    desc: "Full stack first old version of my personal portfolio with MongoDB backend, contact form, live likes system and deployed on Vercel.The new current version is built on React",
    tech: ["hmtl", "Css", "Node.js", "MongoDB"],
    live: "https://omi-portfolio-lake.vercel.app/",
    code: "https://github.com/Omi-nox/Web_dev_excercise/tree/main/P1_html_css/L1-basics/mini_project1",
    color: "from-white/60 via-white/30 to-white/10",
    image: "/l8.jpg", // 👈 YEH DEKHO! I4.png (capital I)
  },
  {
    title: "End-to-End AI Diabetes Prediction Pipeline",
    desc: "Built a machine learning system using Random Forest Classifier & GridSearchCV to detect diabetes risk with scaled feature pipelines.",
    tech: ["Python", "Scikit-Learn", "Pandas", "Numpy", "joblib"],
    live: "https://www.kaggle.com/code/umarkhn/notebookde7dd0ce4d",
    code: "https://github.com/Omi-nox/Ai_Learning_Jour/tree/main/Phase2_Machine_Learning/Diabetes_Prediction_System",
    color: "from-white/50 via-white/25 to-white/10",
    image: "/db.jpg",
  },
  {
     title: "MD Studio",
    desc: "Fast, responsive Markdown editor and parser featuring split-screen live preview.",
    tech: ["React","Dompurify","Marked"],
    live: "https://md-parser-studio.vercel.app/",
    code: "https://github.com/Omi-nox/MD_Parser_project", 
    color: "from-white/60 via-white/30 to-white/10",
    image: "/l12.png", 
  },
  {
    title: "ML Rep Counter",
    desc: "Machine learning model workout Rep Counter  that detect body by 'pose_world_landmarks' .",
    tech: ["Python", "OpenCV", "MediaPipe"],
    live: "https://github.com/Omi-nox/My_PY_Projects/tree/main/Intermediate_Advance/Object_detection_CV_projects/Project15_Rep_Counter",
    code: "https://github.com/Omi-nox/My_PY_Projects/tree/main/Intermediate_Advance/Object_detection_CV_projects/Project15_Rep_Counter",
    color: "from-white/50 via-white/25 to-white/10",
    image: "/f1.png", // 👈 I12.png
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="relative z-10 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080808]/10 px-6 py-20"
    >
      
      <div className="z-10 flex w-full max-w-5xl flex-col gap-15">
        {/* Header */}
         {/* Back Button */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-[white]/55 hover:text-[white] transition-colors duration-300  mt-3 group"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          <span  className="underline transition-colors duration-300 hover:text-white">Back to home</span>
       
        </Link>
        <div className="text-center">
          <p className="mb-2 text-sm tracking-widest text-white/55 uppercase">
            What I Built
          </p>
          <h2 className="text-4xl font-bold text-white">
            Featured{" "}
            <span className="bg-gradient-to-r from-white via-white/80 to-white/50 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-9 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-xl border border-white/10 bg-[#0c0c0c]/10 backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:shadow-lg hover:shadow-white/[0.04]"
            >
              {/* Gradient top bar */}
              <div className={`h-1 bg-gradient-to-r ${project.color}`}></div>

              {/* 🖼️ Image Section - Responsive + Fallback */}
              <div className="relative h-48 w-full overflow-hidden bg-[#141414] md:h-56">
                <img
                  src={project.image}
                  alt={project.title}
                  className="relative z-10 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
                {/* Fallback - behind image */}
                <div
                  className={`absolute inset-0 z-0 flex items-center justify-center bg-gradient-to-r ${project.color} text-xl font-bold text-white`}
                >
                  {project.title}
                </div>
              </div>

              <div className="flex flex-col gap-4 p-6">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="text-sm leading-relaxed text-white/65">
                  {project.desc}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-[#141414] px-3 py-1 text-xs text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-2 flex gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {/* Live Demo Icon */}
                    <FaExternalLinkAlt className="text-xs transition-transform group-hover:-translate-y-0.5" />
                    Live Demo
                  </a>
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {/* GitHub Icon */}
                    <FaGithub className="text-base transition-all group-hover:scale-110" />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;