
import { Award, ExternalLink, Code2, Sparkles, Eye } from "lucide-react";
import certificate from "../assets/apna-dsa-java.jpg";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-slate-950 text-white py-24 px-6 sm:px-10"
    >
      {/* Background Effects */}
      <div className="absolute top-10 left-[-100px] w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-[-100px] w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-400 text-sm font-semibold mb-6">
            <Sparkles size={16} />
            My Learning Journey
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-6 rounded-full" />

          <p className="max-w-2xl mx-auto mt-6 text-gray-400 text-base sm:text-lg leading-8">
            Every certification represents a step forward in my
            journey of learning, building and growing as a developer.
          </p>

        </div>

        {/* Certificate Card */}
        <div className="max-w-5xl mx-auto">

          <div className="group relative grid lg:grid-cols-2 gap-8 items-center p-5 sm:p-8 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-500 hover:border-cyan-400/40 hover:shadow-[0_0_50px_rgba(34,211,238,0.08)]">

            {/* Gradient Border Effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-400/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none" />

            {/* Certificate Image */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900">

              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-2 rounded-full bg-slate-950/80 backdrop-blur-md text-cyan-400 text-xs font-semibold border border-white/10">
                <Award size={14} />
                Verified Learning
              </div>

              <img
                src={certificate}
                alt="Apna College Alpha DSA with Java Certificate"
                className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.04]"
              />

            </div>

            {/* Certificate Details */}
            <div className="relative py-3 lg:py-6">

              <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/10 border border-cyan-400/20 text-cyan-400 mb-7 group-hover:scale-110 transition duration-300">
                <Award size={30} />
              </div>

              <p className="text-cyan-400 text-sm font-bold uppercase tracking-[0.2em]">
                Apna College
              </p>

              <h3 className="text-3xl sm:text-4xl font-bold mt-3 leading-tight">
                Alpha — DSA with{" "}
                <span className="text-cyan-400">Java</span>
              </h3>

              <p className="text-gray-400 leading-8 mt-5 text-base">
                Successfully completed the Alpha course focused on
                Data Structures and Algorithms using Java,
                strengthening my programming fundamentals and
                problem-solving skills.
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-3 mt-7">
                {["Java", "Data Structures", "Algorithms", "Problem Solving"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-sm text-gray-300 hover:border-cyan-400/40 hover:text-cyan-400 transition duration-300"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>

              {/* Bottom Info */}
              <div className="flex items-center gap-3 mt-9 pt-6 border-t border-white/10">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                  <Code2 size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Continuous Learning
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Building skills, one step at a time.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Footer Text */}
        <div className="flex items-center justify-center gap-4 mt-16">
          <div className="h-px w-12 sm:w-24 bg-gradient-to-r from-transparent to-cyan-400" />
          <p className="text-xs sm:text-sm tracking-[0.25em] uppercase text-gray-500 font-semibold">
            Keep Learning · Keep Growing
          </p>
          <div className="h-px w-12 sm:w-24 bg-gradient-to-l from-transparent to-purple-500" />
        </div>

      </div>
    </section>
  );
}
