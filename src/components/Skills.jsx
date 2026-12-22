
import {
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaCode,
  FaDatabase,
  FaServer,
  FaLaptopCode,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMysql,
  SiSpringboot,
  SiPostman,
  SiVisualstudiocode,
} from "react-icons/si";

import { Sparkles, ArrowUpRight } from "lucide-react";

const skillCategories = [
  {
    title: "Programming & Core Java",
    subtitle: "Programming Fundamentals",
    icon: <FaJava />,
    color: "text-orange-400",
    skills: [
      { name: "Java", icon: <FaJava className="text-orange-400" />, status: "Core Focus" },
      { name: "OOP Concepts", icon: <FaCode className="text-blue-400" />, status: "Fundamentals" },
      { name: "DSA with Java", icon: <FaCode className="text-cyan-400" />, status: "Practicing" },
    ],
  },

  {
    title: "Backend Development",
    subtitle: "Java Backend Ecosystem",
    icon: <FaServer />,
    color: "text-green-400",
    skills: [
      { name: "Spring Boot", icon: <SiSpringboot className="text-green-400" />, status: "Learning" },
      { name: "REST APIs", icon: <FaServer className="text-cyan-400" />, status: "Learning" },
    ],
  },

  {
    title: "Frontend Development",
    subtitle: "User Interface Development",
    icon: <FaLaptopCode />,
    color: "text-cyan-400",
    skills: [
      { name: "HTML5", icon: <FaHtml5 className="text-orange-500" />, status: "Familiar" },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" />, status: "Familiar" },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" />, status: "Familiar" },
      { name: "React.js", icon: <FaReact className="text-cyan-400" />, status: "Familiar" },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" />, status: "Familiar" },
    ],
  },

  {
    title: "Database Management",
    subtitle: "Data Storage & Management",
    icon: <FaDatabase />,
    color: "text-blue-400",
    skills: [
      { name: "SQL", icon: <FaDatabase className="text-blue-400" />, status: "Learning" },
      { name: "MySQL", icon: <SiMysql className="text-sky-400" />, status: "Learning" },
    ],
  },

  {
    title: "Tools & Development",
    subtitle: "Development Workflow",
    icon: <FaCode />,
    color: "text-purple-400",
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-orange-500" />, status: "Familiar" },
      { name: "GitHub", icon: <FaGithub className="text-white" />, status: "Familiar" },
      { name: "VS Code", icon: <SiVisualstudiocode className="text-blue-400" />, status: "Using" },
      { name: "Postman", icon: <SiPostman className="text-orange-400" />, status: "Exploring" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-slate-950 text-white py-24 px-6 sm:px-10"
    >
      {/* Background Effects */}
      <div className="absolute top-20 -left-32 w-80 h-80 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-80 h-80 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-400 text-sm font-semibold mb-6">
            <Sparkles size={16} />
            My Technical Expertise
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            Technical{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-6 rounded-full" />

          <p className="max-w-2xl mx-auto mt-6 text-gray-400 text-base sm:text-lg leading-8">
            My technical toolkit focused on Java Full Stack Development,
            frontend technologies, backend engineering and database
            management.
          </p>

        </div>

        {/* Main Stack Highlight */}
        <div className="max-w-5xl mx-auto mb-12 p-6 sm:p-8 rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.08] via-slate-900/80 to-purple-500/[0.08]">

          <div className="flex flex-col sm:flex-row items-center gap-6">

            <div className="w-16 h-16 shrink-0 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 text-3xl">
              <FaJava />
            </div>

            <div className="text-center sm:text-left">
              <p className="text-cyan-400 text-xs font-bold uppercase tracking-[0.2em]">
                Career Focus
              </p>

              <h3 className="text-2xl sm:text-3xl font-bold mt-2">
                Java Full Stack Developer
              </h3>

              <p className="text-gray-400 text-sm mt-2 leading-7">
                Building my development skills with Java, Spring Boot,
                React and MySQL.
              </p>
            </div>

          </div>
        </div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 gap-6">

          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="group relative overflow-hidden p-7 sm:p-8 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl hover:border-cyan-400/30 hover:shadow-[0_0_35px_rgba(34,211,238,0.06)] transition-all duration-500"
            >

              {/* Card Glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400/5 blur-[70px] rounded-full pointer-events-none" />

              {/* Category Header */}
              <div className="relative flex items-center gap-4 mb-7">

                <div className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl ${category.color}`}>
                  {category.icon}
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    {category.title}
                  </h3>

                  <p className="text-gray-500 text-xs mt-1">
                    {category.subtitle}
                  </p>
                </div>

              </div>

              {/* Skills Grid */}
              <div className="relative grid sm:grid-cols-2 gap-3">

                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 p-4 rounded-xl bg-slate-900/80 border border-white/5 hover:border-cyan-400/30 hover:bg-slate-800/80 transition-all duration-300"
                  >

                    <div className="text-2xl shrink-0 group-hover:scale-110 transition duration-300">
                      {skill.icon}
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-200">
                        {skill.name}
                      </p>

                      <p className="text-[10px] text-cyan-400 mt-1">
                        {skill.status}
                      </p>
                    </div>

                  </div>
                ))}

              </div>

            </div>
          ))}

        </div>

        {/* Bottom Highlight */}
        <div className="mt-16 text-center">

          <p className="text-gray-500 text-sm">
            Currently strengthening my skills in
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-5">

            {["Core Java", "Spring Boot", "SQL", "DSA"].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-400 text-sm font-medium"
              >
                <Sparkles size={13} />
                {item}
              </span>
            ))}

          </div>

          <p className="text-gray-600 text-xs mt-8 tracking-[0.2em] uppercase">
            Learn · Build · Improve
          </p>

        </div>

      </div>
    </section>
  );
}
