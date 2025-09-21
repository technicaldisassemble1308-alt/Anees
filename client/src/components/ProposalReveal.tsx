import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Heart, Download, Share2 } from 'lucide-react';
import TypewriterText from './TypewriterText';

export default function ProposalReveal() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showButtons, setShowButtons] = useState(false);

  // TODO: Customize with your personal proposal message
  const proposalSteps = [
    "My beloved,",
    "Every sunrise is more beautiful because I get to see it with you.",
    "Every challenge is conquerable because you're by my side.",
    "You've made me believe in fairy tales and happily ever afters.",
    "I want to spend every remaining day of my life making you as happy as you've made me.",
    "So here, in this moment, with all my love..."
  ];

  const finalMessage = "Will you marry me?";

  const handleStepComplete = () => {
    if (currentStep < proposalSteps.length - 1) {
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 800);
    } else {
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1000);
      setTimeout(() => {
        setShowButtons(true);
      }, 3000);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'We\'re Engaged!',
        text: 'I said YES! 💍❤️',
        url: window.location.href
      });
    } else {
      // Fallback for browsers without Web Share API
      navigator.clipboard.writeText(window.location.href);
      console.log('Link copied to clipboard!');
    }
  };

  const handleDownload = () => {
    // This would capture the page as an image or generate a PDF
    console.log('Download proposal triggered');
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-background to-card relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, -40, -20],
              x: [-10, 10, -10],
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          >
            <Heart className="w-6 h-6 fill-current" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Proposal Steps */}
        <div className="min-h-96 flex flex-col justify-center mb-8">
          <AnimatePresence mode="wait">
            {currentStep < proposalSteps.length && (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
                className="mb-6"
              >
                <TypewriterText
                  text={proposalSteps[currentStep]}
                  speed={60}
                  className="font-script text-xl md:text-2xl lg:text-3xl text-primary leading-relaxed block"
                  onComplete={handleStepComplete}
                />
              </motion.div>
            )}

            {/* Final Proposal Question */}
            {currentStep >= proposalSteps.length && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="text-center"
                data-testid="final-proposal"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-8xl md:text-9xl mb-8"
                >
                  💍
                </motion.div>
                
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8">
                  {finalMessage}
                </h1>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  className="font-script text-lg md:text-xl text-muted-foreground"
                  data-testid="proposal-subtitle"
                >
                  I promise to love, cherish, and make you laugh every single day for the rest of our lives.
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <AnimatePresence>
          {showButtons && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-8 py-3 text-lg hover-elevate active-elevate-2"
                onClick={() => console.log('YES! clicked')}
                data-testid="button-yes"
              >
                <Heart className="mr-2 w-5 h-5 fill-current" />
                YES! A Thousand Times YES!
              </Button>

              <div className="flex gap-2 justify-center">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleShare}
                  className="hover-elevate"
                  data-testid="button-share"
                >
                  <Share2 className="mr-2 w-4 h-4" />
                  Share Our Joy
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleDownload}
                  className="hover-elevate"
                  data-testid="button-download"
                >
                  <Download className="mr-2 w-4 h-4" />
                  Save This Moment
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skip Button (for demo purposes) */}
        {currentStep < proposalSteps.length && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mt-8"
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentStep(proposalSteps.length);
                setShowButtons(true);
              }}
              className="text-muted-foreground hover:text-foreground"
              data-testid="button-skip"
            >
              Skip to the question →
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}