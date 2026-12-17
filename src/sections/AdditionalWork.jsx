import { motion } from "framer-motion";
import { GraduationCap, Lightbulb, Target, Compass } from "lucide-react";

const cards = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "B.Tech in Electrical Engineering",
    detail: "IIT Jodhpur · 2023–2027",
  },
  {
    icon: Lightbulb,
    title: "Technical Interests",
    description: "Electrical Systems & Electronics",
    detail: "Power, protection and control",
  },
  {
    icon: Target,
    title: "Learning Approach",
    description: "Learn through implementation",
    detail: "Simulation, experimentation and projects",
  },
  {
    icon: Compass,
    title: "Exploration",
    description: "Interdisciplinary Engineering",
    detail: "Embedded systems, robotics and software",
  },
];

export default function About() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mb-12"
      >
        <p className="section-label mb-4">A little about me</p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
          An Engineer by Education,
          <span className="block text-gradient">A Curious Mind by Nature.</span>
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 space-y-6 text-gray-400 leading-relaxed text-base sm:text-lg"
        >
          <p>
            I am Nitesh, a final-year Electrical Engineering undergraduate at
            the Indian Institute of Technology Jodhpur, graduating in 2027.
          </p>

          <p>
            My primary interests lie in core electrical engineering,
            particularly electrical systems, power system protection and
            control. I enjoy understanding how engineering systems work,
            analysing their behaviour and exploring ways to improve their
            performance.
          </p>

          <p>
            Alongside my core discipline, I have explored electronics, digital
            communication, embedded systems and robotics through academic and
            independent projects. These experiences have allowed me to work with
            simulation environments, programming tools and interdisciplinary
            technologies.
          </p>

          <p>
            I believe in learning by building. Whether it is modelling a
            protection system, developing a control strategy or implementing an
            autonomous robot, I enjoy turning theoretical concepts into working
            engineering solutions.
          </p>
        </motion.div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-white/10 bg-card p-5 hover:border-sky-400/30 transition"
              >
                <Icon className="text-sky-400 mb-5" size={24} />

                <h3 className="text-white font-semibold">{card.title}</h3>

                <p className="text-sm text-gray-300 mt-2">{card.description}</p>

                <p className="text-xs text-gray-500 mt-2">{card.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

