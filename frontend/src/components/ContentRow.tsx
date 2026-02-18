import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { Content } from '../data/mockContent';
import { ContentCard } from './ContentCard';
import { Button } from './ui/button';

interface ContentRowProps {
  title: string;
  content: Content[];
}

export function ContentRow({ title, content }: ContentRowProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;

    const scrollAmount = 800;
    const newScrollLeft =
      direction === 'left'
        ? scrollContainerRef.current.scrollLeft - scrollAmount
        : scrollContainerRef.current.scrollLeft + scrollAmount;

    scrollContainerRef.current.scrollTo({
      left: newScrollLeft,
      behavior: 'smooth',
    });
  };

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setShowLeftArrow(scrollLeft > 0);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
  };

  if (!content || content.length === 0) return null;

  return (
    <div className="relative group mb-8">
      <h2 className="mb-4 px-4 md:px-8">{title}</h2>

      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute left-0 top-0 bottom-0 z-10 flex items-center"
          >
            <Button
              variant="secondary"
              size="icon"
              className="ml-2 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm"
              onClick={() => scroll('left')}
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
          </motion.div>
        )}

        {/* Content Container */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto scrollbar-hide px-4 md:px-8 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {content.map((item, index) => (
            <ContentCard key={item._id} content={item} index={index} />
          ))}
        </div>

        {/* Right Arrow */}
        {showRightArrow && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute right-0 top-0 bottom-0 z-10 flex items-center"
          >
            <Button
              variant="secondary"
              size="icon"
              className="mr-2 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm"
              onClick={() => scroll('right')}
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
