import { useState, useRef } from 'react';
import { Play, Plus, ChevronDown, Volume2, VolumeX } from 'lucide-react';

interface VideoCardProps {
  id: number;
  title: string;
  image: string;
  description: string;
  duration: string;
  progress?: number;
}

export function VideoCard({ id, title, image, description, duration, progress = 0 }: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    // Simulate video play
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Handle autoplay restrictions
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      className="relative flex-shrink-0 w-64 sm:w-80 group/card cursor-pointer transition-all duration-300"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={`relative aspect-[16/9] rounded-lg overflow-hidden shadow-2xl transition-all duration-500 ease-out ${
        isHovered ? 'scale-125 z-50 shadow-purple-500/50' : 'scale-100'
      }`}>
        {/* Thumbnail Image */}
        <img
          src={image}
          alt={title}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            isHovered ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Video Element (plays on hover) */}
        <video
          ref={videoRef}
          muted={isMuted}
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Sample video - in production, you'd use actual video URLs */}
          <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
        </video>

        {/* Animated Border Glow */}
        <div className={`absolute inset-0 rounded-lg transition-all duration-500 ${
          isHovered ? 'ring-2 ring-purple-400 ring-offset-2 ring-offset-purple-900' : ''
        }`} />

        {/* Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t transition-all duration-500 ${
          isHovered ? 'from-black/95 via-black/60 to-transparent' : 'from-black/90 via-black/40 to-transparent'
        }`} />
        
        {/* Number Badge (visible when not hovered) */}
        <div className={`absolute bottom-4 left-4 z-20 transition-all duration-500 ease-out ${
          isHovered ? 'opacity-0 translate-y-8 scale-75' : 'opacity-100 translate-y-0 scale-100'
        }`}>
          <span className="text-8xl font-bold text-white/20 leading-none" style={{ WebkitTextStroke: '3px white' }}>
            {id}
          </span>
        </div>
        
        {/* Title Badge */}
        <div className={`absolute top-4 right-4 bg-purple-600/90 backdrop-blur-sm px-3 py-1 rounded-md transition-all duration-500 ${
          isHovered ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
        }`}>
          <span className="text-white text-sm font-semibold">{title}</span>
        </div>

        {/* Progress Bar */}
        {progress > 0 && (
          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gray-600/50 transition-all duration-500 ${
            isHovered ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
          }`}>
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500 relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              {/* Shimmer effect on progress bar */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
            </div>
          </div>
        )}

        {/* Hover Content */}
        <div className={`absolute inset-0 flex flex-col justify-end p-4 transition-all duration-500 ease-out ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
        }`}>
          <div className="space-y-3 animate-fade-in">
            <h3 className="text-white font-bold text-lg drop-shadow-lg">{title}</h3>
            <p className="text-white/90 text-sm line-clamp-2 drop-shadow-md">{description}</p>
            
            <div className="flex items-center gap-2 text-white/80 text-xs">
              <span>{duration}</span>
              <span>•</span>
              <span className="px-2 py-0.5 border border-white/50 rounded text-xs">HD</span>
              {progress > 0 && (
                <>
                  <span>•</span>
                  <span className="text-purple-300">{progress}% complete</span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button className="Brain Awareness Info Page\index.html">
                 
                know more
              </button>
              <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all transform hover:scale-110 hover:rotate-90 shadow-lg">
                <Plus size={20} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMuted(!isMuted);
                }}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all ml-auto transform hover:scale-110 shadow-lg"
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
              <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all transform hover:scale-110 hover:rotate-180 shadow-lg">
                <ChevronDown size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}