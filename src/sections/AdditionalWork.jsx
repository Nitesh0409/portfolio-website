import { motion } from "framer-motion";
import { Github, ExternalLink, Code2 } from "lucide-react";

const work = [
  {
    title: "Lost Item Finder",
    description:
      "A full-stack web application for reporting and recovering lost and found items, with authentication, image uploads and location-based functionality.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Nitesh0409/Lost_Item_Finder",
    demo: null,
  },
  {
    title: "Handwritten Digit Recognition",
    description:
      "A machine learning course project comparing multiple classification algorithms for handwritten digit recognition.",
    technologies: ["Python", "Scikit-learn", "Machine Learning"],
    github: "https://github.com/Nitesh0409/PRML-Apr2025",
    demo: "https://handwritten-digit-recognition-vjhi.vercel.app/",
  },
  {
    title: "Finger Counter",
    description:
      "A computer vision application that detects and counts fingers from real-time webcam input.",
    technologies: ["Python", "OpenCV", "MediaPipe"],
    github: "https://github.com/Nitesh0409/finger_counter",
    demo: null,
  },
];

export default function AdditionalWork() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mb-10"
      >
        <p className="section-label mb-4">Beyond my core discipline</p>

        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Additional <span className="text-gradient">Work.</span>
        </h2>

        <p className="mt-4 text-gray-400 leading-relaxed">
          I also explore programming, software development and machine learning
          through independent and academic projects.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-5">
        {work.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="project-card p-6 flex flex-col"
          >
            <Code2 size={24} className="text-sky-400 mb-5" />

            <h3 className="text-lg font-semibold text-white">
              {project.title}
            </h3>

            <p className="text-sm text-gray-400 leading-relaxed mt-3">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs text-gray-400 border border-white/10 rounded-md px-2 py-1"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-5 mt-auto pt-6">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-300 hover:text-sky-400 flex items-center gap-2"
              >
                <Github size={16} />
                GitHub
              </a>

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-300 hover:text-sky-400 flex items-center gap-2"
                >
                  <ExternalLink size={15} />
                  Demo
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
