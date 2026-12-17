import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, Zap } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-28"
    >
      {/* Background effects */}
      <div className="engineering-grid absolute inset-0 opacity-20" />

      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-sky-500/10 blur-[120px]" />
      <div className="absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/5 px-4 py-2 text-sm text-sky-300">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            Electrical Engineering Undergraduate
          </div>

          <p className="mb-2 text-lg text-slate-400">Hello, I'm</p>

          <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl xl:text-7xl">
            Nitesh
          </h1>

          <h2 className="mt-5 text-2xl font-semibold leading-snug text-slate-200 sm:text-3xl">
            Electrical Engineering
            <span className="block text-gradient">& Beyond.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-400 lg:mx-0">
            Final-year B.Tech student at IIT Jodhpur, interested in electrical
            systems, electronics, control engineering, embedded systems, and
            robotics. I enjoy exploring engineering concepts and turning ideas
            into practical projects.
          </p>

          {/* Areas of interest */}
          <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
            {[
              "Core Electrical",
              "Electronics",
              "Control Systems",
              "Embedded Systems",
              "Robotics",
            ].map((item) => (
              <span
                key={item}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Social links */}
          <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a
              href="https://github.com/Nitesh0409"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              <FaGithub size={18} />
              GitHub
              <ArrowUpRight size={16} />
            </a>

            <a
              href="https://www.linkedin.com/in/nitesh-kkanojia0409"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 font-semibold text-white transition hover:border-sky-400/50 hover:bg-sky-400/10"
            >
              <FaLinkedin size={18} />
              LinkedIn
            </a>
          </div>

          <a
            href="#projects"
            className="mt-10 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-sky-300"
          >
            Explore my projects
            <ArrowDown size={16} />
          </a>
        </motion.div>

        {/* RIGHT PROFILE IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative flex items-center justify-center">
            {/* Glow */}
            <div className="absolute h-72 w-72 rounded-full bg-sky-400/20 blur-[90px] md:h-96 md:w-96" />

            {/* Decorative outer circle */}
            <div className="absolute h-72 w-72 rounded-full border border-sky-400/20 md:h-96 md:w-96" />

            {/* Profile image */}
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-sky-400/30 bg-slate-800 shadow-[0_0_60px_rgba(56,189,248,0.15)] md:h-80 md:w-80">
              <img
                src="/profile.png"
                alt="Nitesh - Electrical Engineering Student"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating label */}
            <div className="absolute -bottom-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#101827] px-4 py-3 shadow-xl">
              <div className="rounded-xl bg-sky-400/10 p-2 text-sky-300">
                <Zap size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">IIT Jodhpur</p>
                <p className="text-xs text-slate-400">B.Tech · 2023–2027</p>
              </div>
            </div>

            {/* Small decorative dot */}
            <div className="absolute right-3 top-8 h-4 w-4 rounded-full border-2 border-[#080d18] bg-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.8)]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

