import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { VideoCard } from './VideoCard';

const courses = [
  {
    id: 1,
    title: 'Understanding Brain Anatomy',
    image: 'https://images.unsplash.com/photo-1725689587796-af783f04c0e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFpbiUyMG1lZGljYWwlMjBzdHVkZW50fGVufDF8fHx8MTc2NzgwODI1NHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Learn the fundamental structures of the brain and how strokes affect different regions.',
    duration: '2h 15min',
    progress: 65,
  },
  {
    id: 2,
    title: 'Stroke Recognition',
    image: 'https://images.unsplash.com/photo-1767378262839-9d615a266ad3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZWR1Y2F0aW9uJTIwbmV1cm9sb2d5fGVufDF8fHx8MTc2NzgwODI1NHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Master the FAST method and other critical stroke identification techniques.',
    duration: '1h 45min',
    progress: 30,
  },
  {
    id: 3,
    title: 'Emergency Response',
    image: 'https://images.unsplash.com/photo-1679001976061-43be2417a90e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJva2UlMjBhd2FyZW5lc3MlMjBoZWFsdGh8ZW58MXx8fHwxNzY3ODA4MDgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Time is brain. Learn rapid assessment protocols and emergency intervention.',
    duration: '3h 30min',
    progress: 0,
  },
  {
    id: 4,
    title: 'Clinical Assessment',
    image: 'https://images.unsplash.com/photo-1674702727317-d29b2788dc4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdHJhaW5pbmd8ZW58MXx8fHwxNzY3NzkxNTE5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Comprehensive neurological examination techniques for stroke patients.',
    duration: '2h 50min',
    progress: 100,
  },
  {
    id: 5,
    title: 'Patient Care',
    image: 'https://images.unsplash.com/photo-1576670160060-c4e874631c5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzY3ODA4MjU1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Post-stroke care, rehabilitation strategies, and patient communication.',
    duration: '1h 55min',
    progress: 45,
  },
];

export function TrendingSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollButtons();
    window.addEventListener('resize', checkScrollButtons);
    return () => window.removeEventListener('resize', checkScrollButtons);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScrollButtons, 300);
    }
  };

  return (
    <section className="bg-gradient-to-br from-purple-700 via-purple-800 to-blue-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white mb-8">Trending Now</h2>
        
        <div className="relative group">
          {/* Left Arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-purple-900/80 hover:bg-purple-900 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-lg"
              aria-label="Scroll left"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            onScroll={checkScrollButtons}
            className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {courses.map((course) => (
              <VideoCard
                key={course.id}
                id={course.id}
                title={course.title}
                image={course.image}
                description={course.description}
                duration={course.duration}
                progress={course.progress}
              />
            ))}
          </div>

          {/* Right Arrow */}
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-purple-900/80 hover:bg-purple-900 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-lg"
              aria-label="Scroll right"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}