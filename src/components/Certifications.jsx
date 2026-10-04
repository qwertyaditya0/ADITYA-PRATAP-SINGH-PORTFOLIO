import { Award, ExternalLink } from "lucide-react";
import certificate from "../assets/apna-dsa-java.jpg";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-slate-900 text-white py-24 px-6 sm:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            Learning & Certifications
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold">
            My <span className="text-cyan-400">Certifications</span>
          </h2>

          <div className="w-16 h-1 bg-cyan-400 mx-auto mt-5 rounded-full"></div>

          <p className="max-w-2xl mx-auto mt-6 text-gray-400 text-lg leading-8">
            Certifications that reflect my continuous learning and
            technical growth.
          </p>
        </div>

        {/* Certificate Card */}
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center bg-slate-950/70 border border-white/5 rounded-3xl p-6 sm:p-8 hover:border-cyan-400/30 transition duration-500">

            {/* Certificate Image */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
              <img
                src={certificate}
                alt="Apna College Alpha DSA with Java Certificate"
                className="w-full h-auto object-cover hover:scale-105 transition duration-500"
              />
            </div>

            {/* Details */}
            <div>
              <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 mb-6">
                <Award size={28} />
              </div>

              <p className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
                Apna College
              </p>

              <h3 className="text-3xl font-bold mt-2">
                Alpha — DSA with Java
              </h3>

              <p className="text-gray-400 leading-7 mt-5">
                Successfully completed the Alpha course focused on
                Data Structures & Algorithms using Java.
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                <span className="px-3 py-2 rounded-lg bg-slate-900 border border-white/5 text-sm text-gray-300">
                  Java
                </span>

                <span className="px-3 py-2 rounded-lg bg-slate-900 border border-white/5 text-sm text-gray-300">
                  DSA
                </span>

                <span className="px-3 py-2 rounded-lg bg-slate-900 border border-white/5 text-sm text-gray-300">
                  Problem Solving
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}