
import {
  Code2,
  ExternalLink,
  Flame,
  Trophy,
  BookOpen,
  Target,
  Sparkles,
  ArrowRight,
  Layers,
  Search,
  GitBranch,
  Network,
  ListChecks,
} from "lucide-react";

const roadmap = [
  {
    title: "Java Fundamentals",
    description: "Core Java and programming basics",
    icon: Code2,
  },
  {
    title: "Arrays & Strings",
    description: "Fundamental problem-solving patterns",
    icon: Layers,
  },
  {
    title: "Searching & Sorting",
    description: "Efficient searching and sorting techniques",
    icon: Search,
  },
  {
    title: "Hashing & Recursion",
    description: "HashMaps, recursion and backtracking",
    icon: GitBranch,
  },
  {
    title: "Linked List, Stack & Queue",
    description: "Linear data structures and operations",
    icon: ListChecks,
  },
  {
    title: "Trees & Graphs",
    description: "Non-linear data structures and traversal",
    icon: Network,
  },
  {
    title: "Advanced DSA",
    description: "Advanced algorithms and problem solving",
    icon: Trophy,
  },
];

const platforms = [
  {
    name: "Striver A2Z DSA",
    subtitle: "Structured DSA Roadmap",
    description:
      "Following a structured roadmap to master Data Structures and Algorithms through consistent practice using Java.",
    url: "https://takeuforward.org/profile/aditya_dsa100",
    button: "Explore Striver Profile",
    icon: Code2,
    tag: "DSA Roadmap",
  },
  {
    name: "GeeksforGeeks",
    subtitle: "Coding Practice Platform",
    description:
      "Practicing coding problems, improving logical thinking and strengthening algorithmic problem-solving skills.",
    url: "https://www.geeksforgeeks.org/profile/adityap9rk",
    button: "Explore GFG Profile",
    icon: Trophy,
    tag: "Problem Solving",
  },
];

export default function DSAJourney() {
  return (
    <section
      id="dsa"
      className="relative overflow-hidden bg-slate-950 text-white py-24 px-6 sm:px-10"
    >
      {/* Background Glow */}
      <div className="absolute top-20 -left-32 w-80 h-80 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 -right-32 w-80 h-80 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-400 text-sm font-semibold mb-6">
            <Sparkles size={16} />
            Problem Solving Journey
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              DSA Journey
            </span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-6 rounded-full" />

          <p className="max-w-2xl mx-auto mt-6 text-gray-400 text-base sm:text-lg leading-8">
            Consistently learning, practicing and improving my
            problem-solving skills through Data Structures and
            Algorithms using Java.
          </p>

        </div>

        {/* Learning Overview */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">

          <div className="group p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-cyan-400/30 transition duration-300">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-cyan-400/10 text-cyan-400 mb-5">
              <Code2 size={25} />
            </div>
            <h3 className="text-lg font-bold">Language</h3>
            <p className="text-gray-400 text-sm mt-2">
              Java
            </p>
          </div>

          <div className="group p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-purple-400/30 transition duration-300">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-purple-400/10 text-purple-400 mb-5">
              <Target size={25} />
            </div>
            <h3 className="text-lg font-bold">Focus</h3>
            <p className="text-gray-400 text-sm mt-2">
              DSA & Problem Solving
            </p>
          </div>

          <div className="group p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-blue-400/30 transition duration-300 sm:col-span-2 lg:col-span-1">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-400/10 text-blue-400 mb-5">
              <BookOpen size={25} />
            </div>
            <h3 className="text-lg font-bold">Practice Platforms</h3>
            <p className="text-gray-400 text-sm mt-2">
              Striver A2Z & GeeksforGeeks
            </p>
          </div>

        </div>

        {/* Roadmap */}
        <div className="max-w-5xl mx-auto mb-20">

          <div className="text-center mb-12">
            <p className="text-cyan-400 text-xs font-bold uppercase tracking-[0.25em]">
              My Learning Path
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold mt-3">
              DSA Learning Roadmap
            </h3>
            <p className="text-gray-500 mt-3 text-sm">
              A structured path towards mastering problem solving.
            </p>
          </div>

          <div className="relative">

            {/* Timeline */}
            <div className="absolute left-[23px] top-5 bottom-5 w-px bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500 opacity-40" />

            <div className="space-y-5">
              {roadmap.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="relative flex gap-5 items-center group"
                  >

                    <div className="relative z-10 w-12 h-12 shrink-0 rounded-xl border border-cyan-400/20 bg-slate-950 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400/10 group-hover:border-cyan-400/50 group-hover:scale-110 transition duration-300">
                      <Icon size={21} />
                    </div>

                    <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-cyan-400/30 hover:translate-x-1 transition duration-300">

                      <div>
                        <h4 className="font-bold text-gray-100">
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">
                          {item.description}
                        </p>
                      </div>

                      <span className="text-xs font-semibold text-cyan-400 bg-cyan-400/10 border border-cyan-400/10 px-3 py-1.5 rounded-full w-fit">
                        Step {String(index + 1).padStart(2, "0")}
                      </span>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Coding Platforms */}
        <div className="text-center mb-10">
          <p className="text-cyan-400 text-xs font-bold uppercase tracking-[0.25em]">
            My Coding Profiles
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold mt-3">
            Where I Practice
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-7 max-w-5xl mx-auto">

          {platforms.map((platform) => {
            const Icon = platform.icon;

            return (
              <div
                key={platform.name}
                className="group relative overflow-hidden p-7 sm:p-8 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl hover:border-cyan-400/40 hover:shadow-[0_0_40px_rgba(34,211,238,0.07)] hover:-translate-y-2 transition-all duration-500"
              >

                {/* Card Glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400/5 blur-[70px] rounded-full pointer-events-none" />

                <div className="relative z-10">

                  <div className="flex justify-between items-start">

                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 group-hover:scale-110 transition duration-300">
                      <Icon size={27} />
                    </div>

                    <span className="flex items-center gap-2 text-xs font-semibold text-cyan-400 bg-cyan-400/10 px-3 py-2 rounded-full border border-cyan-400/10">
                      <Flame size={14} />
                      {platform.tag}
                    </span>

                  </div>

                  <p className="text-cyan-400 text-xs font-bold uppercase tracking-[0.2em] mt-7">
                    {platform.subtitle}
                  </p>

                  <h3 className="text-2xl sm:text-3xl font-bold mt-2">
                    {platform.name}
                  </h3>

                  <p className="text-gray-400 leading-7 mt-4 text-sm sm:text-base">
                    {platform.description}
                  </p>

                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 mt-7 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] hover:gap-5 transition-all duration-300"
                  >
                    {platform.button}
                    <ExternalLink size={17} />
                  </a>

                </div>
              </div>
            );
          })}

        </div>

        {/* Bottom Message */}
        <div className="text-center mt-16 flex items-center justify-center gap-3">
          <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-cyan-400" />

          <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-gray-500 font-semibold">
            Consistency · Practice · Growth
          </p>

          <div className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-purple-500" />
        </div>

      </div>
    </section>
  );
}
