import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Heart, 
  Music, 
  Image as ImageIcon, 
  MessageSquare, 
  Sparkles,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Camera,
  Gift
} from 'lucide-react';

interface ProposalDashboardProps {
  onShowImages: () => void;
  onShowMessages: () => void;
  onPlayMusic: () => void;
  onShowProposal: () => void;
}

export default function ProposalDashboard({ 
  onShowImages, 
  onShowMessages, 
  onPlayMusic, 
  onShowProposal 
}: ProposalDashboardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleMusicToggle = () => {
    setIsPlaying(!isPlaying);
    onPlayMusic();
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const dashboardButtons = [
    {
      id: 'images',
      title: 'Our Photos',
      description: 'View our beautiful memories together',
      icon: <ImageIcon className="w-8 h-8" />,
      color: 'bg-blue-500 hover:bg-blue-600',
      action: onShowImages
    },
    {
      id: 'messages',
      title: 'Love Messages',
      description: 'Read romantic messages I wrote for you',
      icon: <MessageSquare className="w-8 h-8" />,
      color: 'bg-pink-500 hover:bg-pink-600',
      action: onShowMessages
    },
    {
      id: 'music',
      title: 'Our Songs',
      description: 'Play our favorite romantic music',
      icon: isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />,
      color: 'bg-purple-500 hover:bg-purple-600',
      action: handleMusicToggle
    },
    {
      id: 'surprise',
      title: 'Special Surprise',
      description: 'I have something special to show you',
      icon: <Gift className="w-8 h-8" />,
      color: 'bg-amber-500 hover:bg-amber-600',
      action: () => console.log('Surprise clicked')
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-8"
      >
        <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-4" data-testid="dashboard-title">
          For My Love
        </h1>
        <p className="text-xl text-muted-foreground font-script">
          Choose what you'd like to explore first...
        </p>
      </motion.div>

      {/* Main Dashboard Grid */}
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {dashboardButtons.map((button, index) => (
            <motion.div
              key={button.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card 
                className="h-48 cursor-pointer hover-elevate active-elevate-2 overflow-hidden"
                onClick={button.action}
                data-testid={`button-${button.id}`}
              >
                <CardContent className="h-full p-0 relative">
                  <div className={`h-full ${button.color} text-white transition-colors duration-300`}>
                    <div className="h-full flex flex-col items-center justify-center p-6 text-center">
                      <motion.div
                        animate={{ 
                          rotate: button.id === 'music' && isPlaying ? 360 : 0,
                          scale: button.id === 'music' && isPlaying ? [1, 1.1, 1] : 1
                        }}
                        transition={{ 
                          rotate: { duration: 2, repeat: isPlaying ? Infinity : 0, ease: "linear" },
                          scale: { duration: 1, repeat: isPlaying ? Infinity : 0 }
                        }}
                        className="mb-4"
                      >
                        {button.icon}
                      </motion.div>
                      <h3 className="text-2xl font-bold mb-2">{button.title}</h3>
                      <p className="text-sm opacity-90">{button.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Music Controls */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-card/50 backdrop-blur-sm rounded-lg p-4 mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                size="icon"
                variant="ghost"
                onClick={handleMusicToggle}
                className="hover-elevate"
                data-testid="music-play-toggle"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </Button>
              
              <div className="text-sm">
                <p className="font-medium text-foreground">
                  {isPlaying ? 'Now Playing: Our Song' : 'Music Ready'}
                </p>
                <p className="text-muted-foreground">
                  {isPlaying ? 'That special song from our first dance' : 'Click to play romantic music'}
                </p>
              </div>
            </div>

            <Button
              size="icon"
              variant="ghost"
              onClick={handleMuteToggle}
              className="hover-elevate"
              data-testid="music-mute-toggle"
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </Button>
          </div>

          {/* Visual Music Wave Animation */}
          <AnimatePresence>
            {isPlaying && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-4 flex items-center justify-center gap-1"
              >
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-primary rounded-full"
                    animate={{
                      height: [4, 20, 4],
                    }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Special Proposal Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <Button
            size="lg"
            onClick={onShowProposal}
            className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground font-bold px-12 py-4 text-xl rounded-full shadow-lg hover-elevate active-elevate-2 relative overflow-hidden"
            data-testid="button-proposal"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 opacity-20"
            >
              <Sparkles className="w-6 h-6 absolute top-2 left-4" />
              <Sparkles className="w-4 h-4 absolute bottom-3 right-6" />
              <Heart className="w-5 h-5 absolute top-3 right-4 fill-current" />
            </motion.div>
            <span className="relative z-10 flex items-center gap-3">
              <Heart className="w-6 h-6 fill-current" />
              Something Very Special
              <Heart className="w-6 h-6 fill-current" />
            </span>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}