import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Heart, 
  ArrowLeft, 
  Sparkles,
  Download,
  Share2,
  Camera,
  MessageCircle
} from 'lucide-react';
import TypewriterText from './TypewriterText';

interface FinalProposalProps {
  onBack: () => void;
}

export default function FinalProposal({ onBack }: FinalProposalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [showProposal, setShowProposal] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const [userResponse, setUserResponse] = useState<'yes' | 'thinking' | null>(null);

  // TODO: Customize with your personal proposal message
  const proposalSteps = [
    "My love, you've seen our photos, heard our songs, and read my messages...",
    "Every memory we've shared has led us to this perfect moment.",
    "You are my heart, my soul, my everything.",
    "I can't imagine my life without you by my side."
  ];

  const handleStepComplete = () => {
    if (currentStep < proposalSteps.length - 1) {
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1000);
    } else {
      setTimeout(() => {
        setShowProposal(true);
      }, 1500);
      setTimeout(() => {
        setShowActions(true);
      }, 3000);
    }
  };

  const handleYesResponse = () => {
    setUserResponse('yes');
  };

  const handleThinkingResponse = () => {
    setUserResponse('thinking');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'We\'re Engaged! 💍',
        text: 'I said YES to the love of my life! ❤️',
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText('We\'re engaged! 💍❤️');
      console.log('Engagement announcement copied to clipboard');
    }
  };

  const handleDownload = () => {
    console.log('Download proposal memory');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4 relative overflow-hidden">
      {/* Romantic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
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
              duration: 8,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          >
            <Heart className="w-4 h-4 fill-current" />
          </motion.div>
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8 relative z-10">
        <Button
          onClick={onBack}
          variant="ghost"
          className="hover-elevate"
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Dashboard
        </Button>

        <h1 className="font-serif text-3xl font-bold text-foreground" data-testid="proposal-title">
          A Special Question
        </h1>

        <div className="w-24"></div> {/* Spacer */}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Message Steps */}
        {!showProposal && (
          <Card className="mb-8 min-h-96">
            <CardContent className="p-8 flex flex-col justify-center">
              <div className="text-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.8 }}
                    className="mb-8"
                  >
                    <TypewriterText
                      text={proposalSteps[currentStep]}
                      speed={40}
                      className="font-script text-xl md:text-2xl lg:text-3xl text-primary leading-relaxed"
                      onComplete={handleStepComplete}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Progress Dots */}
                <div className="flex justify-center gap-2">
                  {proposalSteps.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index <= currentStep ? 'bg-primary' : 'bg-muted-foreground/30'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Final Proposal */}
        <AnimatePresence>
          {showProposal && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="text-center"
            >
              <Card className="mb-8 relative overflow-hidden">
                <CardContent className="p-12">
                  {/* Ring Animation */}
                  <motion.div
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                      scale: { duration: 2, repeat: Infinity }
                    }}
                    className="text-8xl md:text-9xl mb-8"
                  >
                    💍
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
                    data-testid="final-question"
                  >
                    Will You Marry Me?
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="font-script text-lg md:text-xl text-muted-foreground mb-8"
                    data-testid="proposal-message"
                  >
                    I promise to love you, cherish you, and make you laugh every day for the rest of our lives.
                  </motion.p>

                  {/* Response Based on User Choice */}
                  <AnimatePresence>
                    {userResponse === 'yes' && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-8"
                      >
                        <div className="text-6xl mb-4">🎉✨❤️</div>
                        <h2 className="font-serif text-3xl text-primary font-bold mb-4">
                          She Said YES!
                        </h2>
                        <p className="font-script text-lg text-muted-foreground">
                          I'm the luckiest person in the world! I love you so much! 💕
                        </p>
                      </motion.div>
                    )}

                    {userResponse === 'thinking' && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-8"
                      >
                        <div className="text-4xl mb-4">💭❤️</div>
                        <p className="font-script text-lg text-primary">
                          Take all the time you need, my love. No pressure, just know that I'll wait for you. ❤️
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Action Buttons */}
                  <AnimatePresence>
                    {showActions && !userResponse && (
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
                      >
                        <Button
                          size="lg"
                          onClick={handleYesResponse}
                          className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-12 py-4 text-xl rounded-full shadow-lg hover-elevate active-elevate-2 relative overflow-hidden"
                          data-testid="button-yes"
                        >
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="mr-3"
                          >
                            <Heart className="w-6 h-6 fill-current" />
                          </motion.div>
                          YES! A Thousand Times YES!
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                            className="ml-3"
                          >
                            <Heart className="w-6 h-6 fill-current" />
                          </motion.div>
                        </Button>

                        <Button
                          size="lg"
                          variant="outline"
                          onClick={handleThinkingResponse}
                          className="font-medium px-8 py-4 text-lg hover-elevate"
                          data-testid="button-thinking"
                        >
                          I need to think about it...
                        </Button>
                      </motion.div>
                    )}

                    {/* Share Buttons */}
                    {userResponse === 'yes' && (
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="flex flex-wrap gap-3 justify-center"
                      >
                        <Button
                          onClick={handleShare}
                          className="bg-accent hover:bg-accent/90 text-accent-foreground hover-elevate"
                          data-testid="button-share-engagement"
                        >
                          <Share2 className="w-4 h-4 mr-2" />
                          Share Our Joy
                        </Button>

                        <Button
                          onClick={handleDownload}
                          variant="outline"
                          className="hover-elevate"
                          data-testid="button-download-memory"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Save This Moment
                        </Button>

                        <Button
                          onClick={() => console.log('Take photo')}
                          variant="outline"
                          className="hover-elevate"
                          data-testid="button-take-photo"
                        >
                          <Camera className="w-4 h-4 mr-2" />
                          Capture the Moment
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>

                {/* Decorative Elements */}
                <div className="absolute top-4 left-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-6 h-6 text-primary/30" />
                  </motion.div>
                </div>
                <div className="absolute top-4 right-4">
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-8 h-8 text-accent/40" />
                  </motion.div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Heart className="w-5 h-5 text-primary/40 fill-current" />
                  </motion.div>
                </div>
                <div className="absolute bottom-4 right-4">
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  >
                    <Heart className="w-4 h-4 text-accent/50 fill-current" />
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}