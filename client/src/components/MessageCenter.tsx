import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowLeft, 
  Heart, 
  MessageCircle,
  Shuffle,
  Download,
  Share2
} from 'lucide-react';
import TypewriterText from './TypewriterText';

interface MessageCenterProps {
  onBack: () => void;
}

// TODO: Customize these messages with your personal romantic messages
const loveMessages = [
  {
    id: 1,
    title: "Good Morning Beautiful",
    message: "Every morning I wake up grateful for another day to love you. Your smile is the sunshine that brightens my entire world.",
    type: "morning"
  },
  {
    id: 2,
    title: "Why I Love You",
    message: "I love the way you laugh with your whole heart. I love how you make ordinary moments feel magical. I love that you're mine.",
    type: "love"
  },
  {
    id: 3,
    title: "My Promise",
    message: "I promise to love you through every season, to support your dreams, and to be your partner in all of life's adventures.",
    type: "promise"
  },
  {
    id: 4,
    title: "You Are",
    message: "You are my best friend, my greatest love, my safe harbor in any storm. You are everything I never knew I needed.",
    type: "appreciation"
  },
  {
    id: 5,
    title: "Our Future",
    message: "I dream of growing old with you, of sharing countless sunrises and sunsets, of building a beautiful life together filled with love and laughter.",
    type: "future"
  },
  {
    id: 6,
    title: "Simply Because",
    message: "I love you not just for who you are, but for who I am when I'm with you. You bring out the best in me every single day.",
    type: "because"
  }
];

export default function MessageCenter({ onBack }: MessageCenterProps) {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [showTypewriter, setShowTypewriter] = useState(true);
  const [showActions, setShowActions] = useState(false);

  const currentMessage = loveMessages[currentMessageIndex];

  const nextMessage = () => {
    setShowTypewriter(false);
    setShowActions(false);
    setTimeout(() => {
      setCurrentMessageIndex((prev) => 
        prev === loveMessages.length - 1 ? 0 : prev + 1
      );
      setShowTypewriter(true);
    }, 300);
  };

  const prevMessage = () => {
    setShowTypewriter(false);
    setShowActions(false);
    setTimeout(() => {
      setCurrentMessageIndex((prev) => 
        prev === 0 ? loveMessages.length - 1 : prev - 1
      );
      setShowTypewriter(true);
    }, 300);
  };

  const randomMessage = () => {
    setShowTypewriter(false);
    setShowActions(false);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * loveMessages.length);
      setCurrentMessageIndex(randomIndex);
      setShowTypewriter(true);
    }, 300);
  };

  const handleTypewriterComplete = () => {
    setShowActions(true);
  };

  const handleDownload = () => {
    console.log('Download message');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: currentMessage.title,
        text: currentMessage.message,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(currentMessage.message);
      console.log('Message copied to clipboard');
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <Button
          onClick={onBack}
          variant="ghost"
          className="hover-elevate"
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Dashboard
        </Button>

        <h1 className="font-serif text-3xl font-bold text-foreground" data-testid="messages-title">
          Love Messages
        </h1>

        <Button
          onClick={randomMessage}
          variant="outline"
          className="hover-elevate"
          data-testid="button-random"
        >
          <Shuffle className="w-4 h-4 mr-2" />
          Surprise Me
        </Button>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Message Counter */}
        <div className="text-center mb-6">
          <p className="text-muted-foreground">
            Message {currentMessageIndex + 1} of {loveMessages.length}
          </p>
        </div>

        {/* Main Message Card */}
        <Card className="mb-8 min-h-96">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <motion.h2 
                key={`title-${currentMessage.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="font-serif text-2xl md:text-3xl font-bold text-primary mb-4"
                data-testid="message-title"
              >
                {currentMessage.title}
              </motion.h2>

              <motion.div
                key={`message-${currentMessage.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mb-6"
              >
                {showTypewriter ? (
                  <TypewriterText
                    text={currentMessage.message}
                    speed={30}
                    className="font-script text-lg md:text-xl text-foreground leading-relaxed"
                    onComplete={handleTypewriterComplete}
                  />
                ) : (
                  <p className="font-script text-lg md:text-xl text-foreground leading-relaxed">
                    {currentMessage.message}
                  </p>
                )}
              </motion.div>

              {/* Floating Hearts */}
              <div className="relative h-16 overflow-hidden">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute left-1/2 transform -translate-x-1/2 text-primary/30"
                    style={{ left: `${40 + i * 20}%` }}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 1,
                    }}
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <AnimatePresence>
              {showActions && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="flex justify-center gap-4"
                >
                  <Button
                    onClick={handleDownload}
                    variant="outline"
                    className="hover-elevate"
                    data-testid="button-download-message"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                  
                  <Button
                    onClick={handleShare}
                    variant="outline"
                    className="hover-elevate"
                    data-testid="button-share-message"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center mb-8">
          <Button
            onClick={prevMessage}
            variant="outline"
            className="hover-elevate"
            data-testid="button-prev-message"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous Message
          </Button>

          <div className="flex gap-2">
            {loveMessages.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentMessageIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentMessageIndex 
                    ? 'bg-primary' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
                data-testid={`message-dot-${index}`}
              />
            ))}
          </div>

          <Button
            onClick={nextMessage}
            variant="outline"
            className="hover-elevate"
            data-testid="button-next-message"
          >
            Next Message
            <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
          </Button>
        </div>

        {/* Message Categories */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {loveMessages.map((message, index) => (
            <motion.div
              key={message.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`cursor-pointer ${
                index === currentMessageIndex ? 'opacity-100' : 'opacity-60'
              }`}
              onClick={() => setCurrentMessageIndex(index)}
              data-testid={`message-preview-${index}`}
            >
              <Card className="hover-elevate">
                <CardContent className="p-4 text-center">
                  <MessageCircle className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <h4 className="font-medium text-sm">{message.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {message.message.slice(0, 50)}...
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}