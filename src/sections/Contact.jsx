import { motion } from "framer-motion";
import { Mail, MapPin, GraduationCap, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const emailLink =
  "https://mail.google.com/mail/?view=cm&fs=1&to=niteshkkanojia@gmail.com";

export default function Contact() {
  return (
    <div>
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mb-14"
      >
        <p className="section-label mb-4">Get in touch</p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
          Let's Connect<span className="text-gradient">.</span>
        </h2>

        <p className="mt-5 text-gray-400 text-lg leading-relaxed">
          Interested in engineering, technology or collaborating on interesting
          projects? Feel free to reach out. I would be happy to connect and
          exchange ideas.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Contact Information */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-card p-7 sm:p-9">
          <h3 className="text-2xl text-white font-semibold">
            Have something in mind?
          </h3>

          <p className="text-gray-400 mt-3 mb-8 leading-relaxed">
            Whether it's an engineering opportunity, a technical discussion or a
            potential collaboration, my inbox is open.
          </p>

          {/* Gmail Contact Button */}
          <a
            href={emailLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-sky-400 text-slate-950 font-semibold px-6 py-4 rounded-lg hover:bg-sky-300 transition"
          >
            <Mail size={19} />
            Get in Touch
            <ArrowUpRight size={17} />
          </a>

          {/* Education & Location */}
          <div className="mt-10 pt-8 border-t border-white/10 grid sm:grid-cols-2 gap-7">
            <div className="flex gap-3">
              <GraduationCap className="text-sky-400 shrink-0" size={22} />
              <div>
                <p className="text-white text-sm font-medium">Education</p>
                <p className="text-gray-500 text-sm mt-1">
                  B.Tech Electrical Engineering
                  <br />
                  IIT Jodhpur · 2023–2027
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <MapPin className="text-sky-400 shrink-0" size={22} />
              <div>
                <p className="text-white text-sm font-medium">Location</p>
                <p className="text-gray-500 text-sm mt-1">India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-card p-7 sm:p-9">
          <p className="section-label mb-6">Find me online</p>

          <div className="space-y-4">
            {/* GitHub */}
            <a
              href="https://github.com/Nitesh0409"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-xl border border-white/10 hover:border-sky-400/40 transition group"
            >
              <div className="flex items-center gap-4">
                <FaGithub
                  size={22}
                  className="text-gray-400 group-hover:text-sky-400 transition"
                />

                <div>
                  <p className="text-white font-medium">GitHub</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Projects & source code
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={18}
                className="text-gray-500 group-hover:text-sky-400 transition"
              />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/nitesh-kkanojia0409"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-xl border border-white/10 hover:border-sky-400/40 transition group"
            >
              <div className="flex items-center gap-4">
                <FaLinkedin
                  size={22}
                  className="text-gray-400 group-hover:text-sky-400 transition"
                />

                <div>
                  <p className="text-white font-medium">LinkedIn</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Professional profile
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={18}
                className="text-gray-500 group-hover:text-sky-400 transition"
              />
            </a>

            {/* Email */}
            <a
              href={emailLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-xl border border-white/10 hover:border-sky-400/40 transition group"
            >
              <div className="flex items-center gap-4">
                <Mail
                  size={22}
                  className="text-gray-400 group-hover:text-sky-400 transition"
                />

                <div>
                  <p className="text-white font-medium">Email</p>
                  <p className="text-xs text-gray-500 mt-1">
                    niteshkkanojia@gmail.com
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={18}
                className="text-gray-500 group-hover:text-sky-400 transition"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
