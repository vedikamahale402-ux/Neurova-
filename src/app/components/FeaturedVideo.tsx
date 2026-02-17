import { useState } from 'react';
import { Play, Info, Volume2, VolumeX, X } from 'lucide-react';

export function FeaturedVideo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showInfo, setShowInfo] = useState(false);

  return (
    <section className="bg-gradient-to-br from-purple-700 via-purple-800 to-blue-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white mb-8 animate-fade-in">Featured Course</h2>
        
        <div className="relative rounded-2xl overflow-hidden shadow-2xl group hover:shadow-purple-500/30 transition-all duration-500">
          {/* Video/Poster Container */}
          <div className="relative aspect-video bg-black">
            {!isPlaying ? (
              <>
                {/* Poster Image */}
                <img
                  src="https://images.unsplash.com/photo-1767378262839-9d615a266ad3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZWR1Y2F0aW9uJTIwbmV1cm9sb2d5fGVufDF8fHx8MTc2NzgwODI1NHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Featured Course"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                
                {/* Content */}
                <div className="absolute inset-0 flex items-center p-12">
                  <div className="max-w-2xl space-y-4 animate-fade-in">
                    <div className="inline-block bg-purple-600 text-white px-3 py-1 rounded-md text-sm font-semibold mb-2 transform hover:scale-105 transition-transform cursor-pointer">
                      New Course
                    </div>
                    <h3 className="text-5xl font-bold text-white mb-4 drop-shadow-2xl">
                      Complete Guide to Ischemic Stroke
                    </h3>
                    <p className="text-xl text-white/90 mb-6 drop-shadow-lg">
                      Master the latest protocols in ischemic stroke diagnosis and treatment. Learn from world-renowned neurologists.
                    </p>
                    
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setIsPlaying(true)}
                        className="bg-white text-black px-8 py-3 rounded-md hover:bg-white/90 transition-all flex items-center gap-3 font-semibold shadow-lg transform hover:scale-110 active:scale-95 group/btn"
                      >
                        <Play size={24} fill="currentColor" className="group-hover/btn:animate-pulse" />
                        Play Course
                      </button>
                      <button
                        onClick={() => setShowInfo(!showInfo)}
                        className="bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-md hover:bg-white/30 transition-all flex items-center gap-3 font-semibold transform hover:scale-105 active:scale-95"
                      >
                        <Info size={24} />
                        More Info
                      </button>
                    </div>

                    <div className="flex items-center gap-4 text-white/80 text-sm mt-4">
                      <span className="text-green-400 font-semibold animate-pulse-glow px-2 py-1 rounded bg-green-400/10">98% Match</span>
                      <span>2024</span>
                      <span className="px-2 py-0.5 border border-white/50 rounded hover:border-white transition-colors">HD</span>
                      <span>12 Modules</span>
                      <span>8 Hours</span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Video Player */}
                <video
                  autoPlay
                  muted={isMuted}
                  controls
                  className="w-full h-full"
                  src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                />
                
                {/* Close Button */}
                <button
                  onClick={() => setIsPlaying(false)}
                  className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all z-10 transform hover:scale-110 hover:rotate-90"
                >
                  <X size={24} />
                </button>
              </>
            )}

            {/* Mute Toggle (shown when playing) */}
            {isPlaying && (
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="absolute bottom-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all z-10 transform hover:scale-110"
              >
                {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
              </button>
            )}
          </div>

          {/* Info Panel */}
          {showInfo && (
            <div className="bg-gradient-to-br from-purple-900 to-blue-900 p-8 animate-fade-in border-t-2 border-purple-500">
              <div className="flex items-start justify-between mb-4">
                <h4 className="text-2xl font-bold text-white">About this Course</h4>
                <button
                  onClick={() => setShowInfo(false)}
                  className="text-white/70 hover:text-white transition-colors transform hover:rotate-90 hover:scale-110"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 text-white/90">
                <div className="space-y-2">
                  <h5 className="font-semibold text-white mb-2">What You'll Learn</h5>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2 hover:translate-x-1 transition-transform">
                      <span className="text-purple-400">•</span>
                      <span>Advanced imaging interpretation</span>
                    </li>
                    <li className="flex items-start gap-2 hover:translate-x-1 transition-transform">
                      <span className="text-purple-400">•</span>
                      <span>Thrombolytic therapy protocols</span>
                    </li>
                    <li className="flex items-start gap-2 hover:translate-x-1 transition-transform">
                      <span className="text-purple-400">•</span>
                      <span>Endovascular treatment options</span>
                    </li>
                    <li className="flex items-start gap-2 hover:translate-x-1 transition-transform">
                      <span className="text-purple-400">•</span>
                      <span>Post-stroke care management</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h5 className="font-semibold text-white mb-2">Course Details</h5>
                  <ul className="space-y-2 text-sm">
                    <li className="hover:translate-x-1 transition-transform"><strong>Instructor:</strong> Dr. Sarah Martinez, MD</li>
                    <li className="hover:translate-x-1 transition-transform"><strong>Level:</strong> Intermediate</li>
                    <li className="hover:translate-x-1 transition-transform"><strong>Certification:</strong> Yes</li>
                    <li className="hover:translate-x-1 transition-transform"><strong>Language:</strong> English</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}