import { motion } from "framer-motion";
import { Zap, CircuitBoard, Activity, Cpu, Code2, Wrench } from "lucide-react";

const domains = [
  {
    title: "Electrical Engineering",
    subtitle: "Primary Domain",
    icon: Zap,
    skills: [
      "Electrical Machines",
      "Power Systems",
      "Power System Protection",
      "Transformer Differential Protection",
      "Control Systems",
      "Circuit Analysis",
    ],
  },
  {
    title: "Electronics & Digital Systems",
    subtitle: "Hardware Fundamentals",
    icon: CircuitBoard,
    skills: [
      "Analog Electronics",
      "Digital Electronics",
      "Digital Logic Design",
      "Microcontrollers",
      "Digital Signal Processing",
    ],
  },
  {
    title: "Control & Automation",
    subtitle: "Modelling and Simulation",
    icon: Activity,
    skills: [
      "PID Control",
      "System Modelling",
      "MATLAB",
      "Simulink",
      "Reinforcement Learning",
    ],
  },
  {
    title: "Embedded Systems & Robotics",
    subtitle: "Interdisciplinary Engineering",
    icon: Cpu,
    skills: [
      "Embedded Systems",
      "ROS 2",
      "Gazebo",
      "LiDAR-based Navigation",
      "Computer Vision",
    ],
  },
];

const tools = [
  "MATLAB",
  "Simulink",
  "Python",
  "C / C++",
  "JavaScript",
  "PyTorch",
  "ROS 2",
  "Gazebo",
  "Git & GitHub",
  "Linux",
  "VS Code",
];

export default function Skills() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mb-14"
      >
        <p className="section-label mb-4">What I work with</p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
          Technical Skills &<span className="text-gradient"> Expertise.</span>
        </h2>

        <p className="text-gray-400 mt-5 leading-relaxed">
          My technical foundation is rooted in electrical engineering,
          complemented by experience in electronics, control, embedded systems
          and programming.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-5">
        {domains.map((domain, index) => {
          const Icon = domain.icon;

          return (
            <motion.div
              key={domain.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="project-card p-6 sm:p-8"
            >
              <div className="flex items-center gap-4 mb-7">
                <div className="p-3 rounded-xl bg-sky-400/10 text-sky-400">
                  <Icon size={25} />
                </div>

                <div>
                  <h3 className="text-white font-semibold text-lg">
                    {domain.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {domain.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {domain.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm text-gray-300 border border-white/10 rounded-lg px-3 py-2 bg-white/[0.02] hover:border-sky-400/40 hover:text-sky-300 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-8 rounded-2xl border border-white/10 bg-card p-7 sm:p-9"
      >
        <div className="flex items-center gap-3 mb-7">
          <Wrench className="text-sky-400" size={23} />
          <h3 className="text-xl font-semibold text-white">
            Tools & Programming
          </h3>
        </div>

        <div className="flex flex-wrap gap-3">
          {tools.map((tool) => (
            <span
              key={tool}
              className="rounded-lg bg-white/[0.04] border border-white/10 px-4 py-2.5 text-sm text-gray-300 hover:text-sky-300 hover:border-sky-400/40 transition"
            >
              {tool}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
