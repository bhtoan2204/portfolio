import { GraduationCap, Award, Star } from "lucide-react";

export function Education() {
  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-16">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-green-600 to-emerald-600 border-2 md:border-4 border-green-400 shadow-lg shadow-green-500/50" style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)'
            }}>
              <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-white" />
              <h2 className="text-2xl md:text-3xl text-white tracking-wider" style={{ fontFamily: 'monospace' }}>TRAINING GROUNDS</h2>
            </div>
          </div>
          <p className="text-gray-400 text-sm md:text-lg" style={{ fontFamily: 'monospace' }}>Education & Certifications</p>
        </div>

        {/* Education Card */}
        <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur border-2 md:border-4 border-green-500/50 p-6 md:p-8 shadow-2xl hover:shadow-green-500/30 transition-shadow" style={{
          clipPath: 'polygon(24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%, 0 24px)'
        }}>
          {/* 8-bit decorative elements */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-green-400"></div>
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-green-400"></div>

          <div className="relative">
            {/* University */}
            <div className="mb-6">
              <h3 className="text-2xl md:text-3xl text-white mb-2" style={{ fontFamily: 'monospace' }}>University of Science, VNUHCM</h3>
              <p className="text-cyan-400 text-lg md:text-xl mb-2" style={{ fontFamily: 'monospace' }}>Bachelor of IT in Software Engineering</p>
              <p className="text-purple-300 text-sm md:text-base" style={{ fontFamily: 'monospace' }}>2020 – 2024</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
              {/* GPA */}
              <div className="bg-slate-700/50 border-2 border-purple-500/30 p-4 md:p-6 hover:border-cyan-400 transition-colors" style={{
                clipPath: 'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)'
              }}>
                <div className="flex items-center gap-2 md:gap-3 mb-3">
                  <div className="p-2 bg-gradient-to-br from-yellow-400 to-orange-500 border-2 border-white/30">
                    <Star className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <h4 className="text-lg md:text-xl text-white" style={{ fontFamily: 'monospace' }}>Academic Score</h4>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl md:text-4xl text-cyan-400" style={{ fontFamily: 'monospace' }}>8.15</span>
                  <span className="text-gray-400 text-sm md:text-base" style={{ fontFamily: 'monospace' }}>/ 10.00</span>
                </div>
                <p className="text-green-400 mt-2 text-sm md:text-base" style={{ fontFamily: 'monospace' }}>Good Degree</p>
              </div>

              {/* TOEIC */}
              <div className="bg-slate-700/50 border-2 border-purple-500/30 p-4 md:p-6 hover:border-cyan-400 transition-colors" style={{
                clipPath: 'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)'
              }}>
                <div className="flex items-center gap-2 md:gap-3 mb-3">
                  <div className="p-2 bg-gradient-to-br from-blue-400 to-cyan-500 border-2 border-white/30">
                    <Award className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <h4 className="text-lg md:text-xl text-white" style={{ fontFamily: 'monospace' }}>TOEIC (2023)</h4>
                </div>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-3xl md:text-4xl text-cyan-400" style={{ fontFamily: 'monospace' }}>1000</span>
                  <span className="text-gray-400 text-sm md:text-base" style={{ fontFamily: 'monospace' }}>/ 1390</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs md:text-sm" style={{ fontFamily: 'monospace' }}>
                  <div>
                    <span className="text-gray-400">Listening:</span>
                    <span className="text-purple-300 ml-2">400</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Reading:</span>
                    <span className="text-purple-300 ml-2">300</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Speaking:</span>
                    <span className="text-purple-300 ml-2">140</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Writing:</span>
                    <span className="text-purple-300 ml-2">160</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievement Badge */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-yellow-500 to-orange-500 border-2 border-yellow-400 shadow-lg shadow-yellow-500/50" style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)'
              }}>
                <Award className="w-4 h-4 md:w-5 md:h-5 text-white" />
                <span className="text-white tracking-wider text-xs md:text-sm" style={{ fontFamily: 'monospace' }}>ACHIEVEMENT UNLOCKED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}