import { Camera } from "lucide-react";
import photo1 from "../assets/113f5a7ccbe7cc85090f2ec3c0798094d558729e.png";
import photo2 from "../assets/c6401f21f72d089f583772d70a8e2b7f75ccb854.png";
import photo3 from "../assets/532697d3bddc2bd482b23af28efee41bdd89a32d.png";

const photos = [
  { src: photo1, title: "BEACH QUEST" },
  { src: photo2, title: "GRADUATION ACHIEVEMENT" },
  { src: photo3, title: "PLAYER AVATAR" },
];

export function PhotoGallery() {
  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-16">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-pink-600 to-purple-600 border-2 md:border-4 border-pink-400 shadow-lg shadow-pink-500/50" style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)'
            }}>
              <Camera className="w-5 h-5 md:w-6 md:h-6 text-white" />
              <h2 className="text-2xl md:text-3xl text-white tracking-wider" style={{ fontFamily: 'monospace' }}>MEMORY GALLERY</h2>
            </div>
          </div>
          <p className="text-gray-400 text-sm md:text-lg" style={{ fontFamily: 'monospace' }}>Captured Moments</p>
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="group relative bg-slate-800/50 backdrop-blur border-2 md:border-4 border-purple-500/30 p-3 md:p-4 hover:border-cyan-400 transition-all duration-300 overflow-hidden"
              style={{
                clipPath: 'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)'
              }}
            >
              {/* 8-bit corners */}
              <div className="absolute top-0 left-0 w-3 h-3 bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute top-0 right-0 w-3 h-3 bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>

              {/* Image container */}
              <div className="relative aspect-square overflow-hidden mb-3 border-2 border-purple-500/50 group-hover:border-cyan-400 transition-colors">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                {/* Scanline effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/10 to-transparent animate-pulse pointer-events-none"></div>
              </div>

              {/* Title */}
              <div className="text-center">
                <div className="inline-block px-3 md:px-4 py-1 md:py-2 bg-gradient-to-r from-purple-600 to-cyan-600 border border-cyan-400">
                  <span className="text-white text-xs md:text-sm tracking-wider" style={{ fontFamily: 'monospace' }}>
                    {photo.title}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
