import { Gamepad2, Sparkles } from "lucide-react";
import profileImg from "../assets/d141dbd3-d847-4fe2-b075-51d08b9df1d7.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-12 md:py-0 overflow-hidden">
      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-32 h-32 md:w-64 md:h-64 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 md:w-96 md:h-96 bg-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse delay-1000"></div>

      <div className="text-center space-y-6 md:space-y-8 max-w-4xl">
        {/* 8-bit Avatar */}
        <div className="flex justify-center mb-6 md:mb-8">
          <div className="relative group">
            {/* Pixel border effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-75 blur group-hover:opacity-100 transition duration-300"></div>
            <div className="relative">
              <div className="w-32 h-32 md:w-40 md:h-40 border-4 border-cyan-400 overflow-hidden" style={{
                imageRendering: 'pixelated',
                clipPath: 'polygon(0 8%, 8% 8%, 8% 0, 92% 0, 92% 8%, 100% 8%, 100% 92%, 92% 92%, 92% 100%, 8% 100%, 8% 92%, 0 92%)'
              }}>
                <img 
                  src={profileImg} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Pixel corners */}
              <div className="absolute -top-1 -left-1 w-2 h-2 bg-cyan-400"></div>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400"></div>
              <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-cyan-400"></div>
              <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-cyan-400"></div>
            </div>
          </div>
        </div>

        {/* Player Badge */}
        <div className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-purple-600 to-cyan-600 border-2 md:border-4 border-purple-400 shadow-lg shadow-purple-500/50" style={{
          clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)'
        }}>
          <Gamepad2 className="w-5 h-5 md:w-6 md:h-6 text-white" />
          <span className="text-white tracking-wider text-sm md:text-base" style={{ fontFamily: 'monospace' }}>LEVEL 99 DEVELOPER</span>
        </div>

        {/* Main Title with Gaming Effect */}
        <div className="space-y-3 md:space-y-4 px-2">
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 animate-pulse" style={{ fontFamily: 'monospace' }}>
            BANH HAO TOAN
          </h1>
          <div className="flex items-center justify-center gap-2 md:gap-3 text-cyan-400 flex-wrap">
            <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
            <p className="text-base md:text-xl lg:text-2xl tracking-wide" style={{ fontFamily: 'monospace' }}>Backend Developer</p>
            <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
          </div>
        </div>

        {/* Stats Box */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-8 md:mt-12 px-2">
          {[
            { value: "2+", label: "Years XP" },
            { value: "22 April 2002", label: "Birthday" },
            { value: "Tan Phu, Ho Chi Minh City", label: "Location" },
            { value: "80%", label: "Performance ↑" }
          ].map((stat, index) => (
            <div 
              key={index}
              className="bg-slate-800/50 backdrop-blur border-2 md:border-4 border-purple-500/30 p-3 md:p-4 transform hover:scale-105 transition-transform" 
              style={{
                clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)'
              }}
            >
              <div className="text-cyan-400 text-2xl md:text-3xl" style={{ fontFamily: 'monospace' }}>{stat.value}</div>
              <div className="text-purple-300 text-xs md:text-sm" style={{ fontFamily: 'monospace' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Bio */}
        <p className="text-gray-300 text-sm md:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed px-4" style={{ fontFamily: 'monospace' }}>
          Backend developer with intermediate DevOps skills, experienced in designing robust and scalable server systems. 
          Seeking to grow into a Solution Architect role to build secure and high-performance platforms.
        </p>

        {/* Scroll Indicator */}
        <div className="pt-8 md:pt-12 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-400 mx-auto flex items-start justify-center p-2" style={{
            clipPath: 'polygon(0 4px, 4px 4px, 4px 0, calc(100% - 4px) 0, calc(100% - 4px) 4px, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 4px calc(100% - 4px), 0 calc(100% - 4px))'
          }}>
            <div className="w-1 h-3 bg-cyan-400 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}