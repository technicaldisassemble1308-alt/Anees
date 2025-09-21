import { useRef } from 'react';
import HeroSection from '@/components/HeroSection';
import LoveStoryTimeline from '@/components/LoveStoryTimeline';
import PhotoGallery from '@/components/PhotoGallery';
import HeartPuzzle from '@/components/HeartPuzzle';
import ProposalReveal from '@/components/ProposalReveal';
import ThemeToggle from '@/components/ThemeToggle';

export default function ProposalPage() {
  const timelineRef = useRef<HTMLDivElement>(null);

  const scrollToTimeline = () => {
    timelineRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <ThemeToggle />
      
      {/* Hero Section */}
      <HeroSection onScrollToStory={scrollToTimeline} />
      
      {/* Love Story Timeline */}
      <div ref={timelineRef}>
        <LoveStoryTimeline />
      </div>
      
      {/* Photo Gallery */}
      <PhotoGallery />
      
      {/* Interactive Heart Puzzle */}
      <HeartPuzzle />
      
      {/* Final Proposal Reveal */}
      <ProposalReveal />
    </div>
  );
}