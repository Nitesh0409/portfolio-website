import { motion } from "framer-motion";
import {
  Zap,
  Cpu,
  Radio,
  Bot,
  AudioLines,
  ArrowUpRight,
  FileText,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    number: "01",
    title: "Virtual Replication of CTS in Transformer Differential Protection",
    domain: "Power System Protection",
    type: "B.Tech. Project",
    icon: Zap,
    description:
      "Exploring the virtual replication of Current Transformer Supervision (CTS) logic in a MiCOM transformer differential protection relay using MATLAB/Simulink and Differentiable Logic Networks (DiffLogic). The work investigates how learning-based logical models can reproduce conventional protection system behavior.",
    technologies: ["MATLAB", "Simulink", "DiffLogic", "Transformer Protection"],
    github: "https://github.com/Nitesh0409/DiffLogic-Based-CTS-Replication",
    report:
      "https://drive.google.com/file/d/15kf0cA0h3kGUTOiUKfUMGxGz4r2GHqoX/view?usp=sharing",
  },
  {
    number: "02",
    title: "Quadcopter Attitude Control & Autonomous Hovering",
    domain: "Control Systems & Reinforcement Learning",
    type: "Design Credit Project",
    icon: Cpu,
    description:
      "Investigating quadcopter stabilization and autonomous hovering using Proximal Policy Optimization (PPO). The project benchmarks a model-free reinforcement learning controller against conventional PID control in physics-based simulations, evaluating vertical and full 3D spatial stabilization.",
    technologies: [
      "Python",
      "PPO",
      "Deep Reinforcement Learning",
      "PID",
      "PyBullet",
    ],
    github: "",
    report:
      "https://drive.google.com/file/d/1Hu7jsDzhQHhaD9HAJ-JF5n_V64hvo5YB/view?usp=sharing",
  },
  {
    number: "03",
    title: "End-to-End Digital Communication System",
    domain: "Communication Engineering",
    type: "Course Project",
    icon: Radio,
    description:
      "Designing a digital communication system for multimedia transmission over noisy channels. BPSK is implemented using LabVIEW and SDR hardware, while QPSK and QAM are evaluated through MATLAB simulations using BER analysis and pulse shaping techniques.",
    technologies: [
      "MATLAB",
      "LabVIEW",
      "SDR",
      "BPSK",
      "QPSK",
      "QAM",
      "BER Analysis",
    ],
    github:
      "https://github.com/Nitesh0409/digital-communication-system_project",
    report:
      "https://drive.google.com/file/d/1ni6txZJw8_lNXH5ie0xcJHF32mUnJZZL/view?usp=sharing",
  },
  {
    number: "04",
    title: "Vision-Enabled Autonomous Cleaning Robot",
    domain: "Robotics & Autonomous Systems",
    type: "Course Project",
    icon: Bot,
    description:
      "Developing a simulation-based autonomous cleaning robot for indoor environments. A hybrid navigation framework combines A* global path planning, DWA local motion control, and dual-LiDAR perception for obstacle avoidance, with an RGB camera providing a foundation for future vision-based intelligence.",
    technologies: ["ROS 2", "Gazebo", "Python", "A*", "DWA", "LiDAR"],
    github: "https://github.com/Nitesh0409/autonomous_cleaning_robot",
    report:
      "https://drive.google.com/file/d/1Ig7BR7vufAFJtzVVVHCz19sOJtuqOW_6/view?usp=sharing",
  },
  {
    number: "05",
    title: "Embedded Keyword Spotting for Voice Command Recognition",
    domain: "Embedded AI & Machine Learning",
    type: "Course Project",
    icon: AudioLines,
    description:
      "Building a lightweight, board-deployable voice command recognition system that identifies on, off, unknown, and silence. The pipeline uses PyTorch for model training and ONNX for embedded inference, with emphasis on reliable microphone input and consistent audio feature extraction.",
    technologies: [
      "Python",
      "PyTorch",
      "torchaudio",
      "ONNX",
      "Keyword Spotting",
      "Embedded AI",
    ],
    github: "https://github.com/Nitesh0409/voice-command-identification",
    report:
      "https://drive.google.com/file/d/12dXN7cc9OSgFy0sO_56tXbFPyU7IgaIu/view?usp=sharing",
  },
];

export default function Projects() {
  return (
    <div>
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mb-14"
      >
        <p className="section-label mb-4">Engineering & Research</p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
          Selected
          <span className="text-gradient"> Projects.</span>
        </h2>

        <p className="mt-5 text-gray-400 leading-relaxed">
          A collection of academic and technical projects exploring power system
          protection, intelligent control, digital communication, robotics, and
          embedded machine learning. Each project reflects an interest in
          applying engineering concepts to practical challenges.
        </p>
      </motion.div>

      {/* Project Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: (index % 2) * 0.1,
                duration: 0.5,
              }}
              className="project-card p-6 sm:p-7 flex flex-col h-full"
            >
              {/* Project Header */}
              <div className="flex justify-between items-start mb-7">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-sky-400/10 text-sky-400">
                  <Icon size={25} />
                </div>

                <span className="font-mono text-xs text-gray-600">
                  PROJECT / {project.number}
                </span>
              </div>

              {/* Domain */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <p className="section-label text-[10px]">{project.domain}</p>

                <span className="text-[10px] text-gray-400 border border-white/10 bg-white/[0.03] rounded-full px-2.5 py-1">
                  {project.type}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-semibold text-white leading-snug">
                {project.title}
              </h3>

              {/* Overview */}
              <p className="text-sm text-gray-400 leading-relaxed mt-4">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mt-7">
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">
                  Technologies & Tools
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs text-gray-300 bg-white/[0.04] border border-white/10 rounded-md px-2.5 py-1.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {(project.github || project.report) && (
                <div className="mt-auto pt-7 mt-7 flex flex-wrap items-center gap-5 border-t border-white/10">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-sky-400 transition"
                    >
                      <FaGithub size={17} />
                      Source Code
                      <ArrowUpRight size={13} />
                    </a>
                  )}

                  {project.report && (
                    <a
                      href={project.report}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-sky-400 transition"
                    >
                      <FileText size={17} />
                      Project Report
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
