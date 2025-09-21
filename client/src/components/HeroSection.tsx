import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import heroImage from '@assets/generated_images/Romantic_sunset_couple_silhouette_4f6f504b.png';

interface HeroSectionProps {
  onScrollToStory: () => void;
}

export default function HeroSection({ onScrollToStory }: HeroSectionProps) {
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowSubtitle(true), 1500);
    const timer2 = setTimeout(() => setShowButton(true), 3000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Romantic sunset silhouette" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60"></div>
      </div>

      {/* Floating Hearts Animation */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/20"
            style={{
              left: `${20 + i * 15}%`,
              top: `${60 + (i % 2) * 20}%`,
            }}
            animate={{
              y: [-20, -60, -20],
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.8,
            }}
          >
            <Heart className="w-4 h-4 fill-current" />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <motion.h1 
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          data-testid="hero-title"
        >
          Our Love Story
        </motion.h1>
        
        {showSubtitle && (
          <motion.p 
            className="font-script text-xl md:text-2xl lg:text-3xl mb-8 text-accent/90"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            data-testid="hero-subtitle"
          >
            Every moment led us to this special day...
          </motion.p>
        )}

        {showButton && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Button
              onClick={onScrollToStory}
              size="lg"
              className="bg-primary/80 backdrop-blur-sm border-primary-border hover:bg-primary/90 text-primary-foreground font-medium px-8 py-3 text-lg hover-elevate active-elevate-2"
              data-testid="button-start-journey"
            >
              Begin Our Journey
              <Heart className="ml-2 w-5 h-5 fill-current" />
            </Button>
          </motion.div>
        )}
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-6 h-6" data-testid="scroll-indicator" />
      </motion.div>
    </section>
  );
}