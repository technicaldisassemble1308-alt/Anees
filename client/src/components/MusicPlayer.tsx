import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Music,
  Heart,
  ArrowLeft
} from 'lucide-react';

interface Song {
  id: number;
  title: string;
  artist: string;
  description: string;
  // TODO: Add actual audio file URL when user provides songs
  audioUrl?: string;
}

interface MusicPlayerProps {
  onBack: () => void;
}

// TODO: Replace with user's actual romantic songs
const playlist: Song[] = [
  {
    id: 1,
    title: "Our First Dance",
    artist: "Your Favorite Artist",
    description: "The song that was playing when we first danced together",
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" // Placeholder
  },
  {
    id: 2,
    title: "Perfect",
    artist: "Ed Sheeran",
    description: "Because you are perfect for me",
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" // Placeholder
  },
  {
    id: 3,
    title: "All of Me",
    artist: "John Legend",
    description: "You have all of me, forever and always",
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" // Placeholder
  },
  {
    id: 4,
    title: "Thinking Out Loud",
    artist: "Ed Sheeran",
    description: "Growing old with you is all I want",
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" // Placeholder
  }
];

export default function MusicPlayer({ onBack }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentSong = playlist[currentSongIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', nextSong);

    // Set initial volume and mute state
    audio.volume = volume;
    audio.muted = isMuted;

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', nextSong);
    };
  }, [currentSongIndex]);

  // Separate effect for volume and mute changes
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => {
        // Handle audio play restriction
        console.log('Audio play was prevented by browser');
      });
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    setCurrentSongIndex((prev) => 
      prev === playlist.length - 1 ? 0 : prev + 1
    );
    setCurrentTime(0);
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => 
      prev === 0 ? playlist.length - 1 : prev - 1
    );
    setCurrentTime(0);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-background to-pink-50 dark:from-purple-950/20 dark:via-background dark:to-pink-950/20 p-4">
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

        <h1 className="font-serif text-3xl font-bold text-foreground flex items-center gap-2" data-testid="music-title">
          <Music className="w-8 h-8 text-primary" />
          Our Romantic Playlist
        </h1>

        <div className="w-24"></div> {/* Spacer for alignment */}
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Main Player Card */}
        <Card className="mb-8 overflow-hidden">
          <CardContent className="p-0">
            {/* Album Art Area */}
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative">
              <motion.div
                animate={{ rotate: isPlaying ? 360 : 0 }}
                transition={{ duration: 20, repeat: isPlaying ? Infinity : 0, ease: "linear" }}
                className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center"
              >
                <Heart className="w-16 h-16 text-primary fill-current" />
              </motion.div>

              {/* Floating Hearts */}
              {isPlaying && (
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute text-primary/30"
                      style={{
                        left: `${20 + i * 15}%`,
                        top: `${30 + (i % 2) * 40}%`,
                      }}
                      animate={{
                        y: [-10, -30, -10],
                        opacity: [0.3, 0.8, 0.3],
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.5,
                      }}
                    >
                      <Heart className="w-3 h-3 fill-current" />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Song Info */}
            <div className="p-6 text-center">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-2" data-testid="current-song-title">
                {currentSong.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-2" data-testid="current-song-artist">
                {currentSong.artist}
              </p>
              <p className="text-sm text-muted-foreground/80 font-script" data-testid="current-song-description">
                {currentSong.description}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="px-6 pb-2">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span>{formatTime(currentTime)}</span>
                <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                  <div 
                    className="bg-primary h-full transition-all duration-300"
                    style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                  />
                </div>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="p-6 pt-4">
              <div className="flex items-center justify-center gap-4 mb-4">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={prevSong}
                  className="hover-elevate"
                  data-testid="button-prev-song"
                >
                  <SkipBack className="w-5 h-5" />
                </Button>

                <Button
                  size="lg"
                  onClick={togglePlay}
                  className="rounded-full w-16 h-16 bg-primary hover:bg-primary/90 text-primary-foreground hover-elevate active-elevate-2"
                  data-testid="button-play-pause"
                >
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                </Button>

                <Button
                  size="icon"
                  variant="ghost"
                  onClick={nextSong}
                  className="hover-elevate"
                  data-testid="button-next-song"
                >
                  <SkipForward className="w-5 h-5" />
                </Button>
              </div>

              {/* Volume Control */}
              <div className="flex items-center gap-3">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={toggleMute}
                  className="hover-elevate"
                  data-testid="button-mute"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </Button>
                
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                  data-testid="volume-slider"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Playlist */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-serif text-xl font-bold mb-4 text-center">Our Playlist</h3>
            <div className="space-y-3">
              {playlist.map((song, index) => (
                <motion.div
                  key={song.id}
                  className={`p-3 rounded-lg cursor-pointer transition-all duration-300 hover-elevate ${
                    index === currentSongIndex 
                      ? 'bg-primary/10 border border-primary/20' 
                      : 'bg-muted/30 hover:bg-muted/50'
                  }`}
                  onClick={() => setCurrentSongIndex(index)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-testid={`playlist-song-${index}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      index === currentSongIndex ? 'bg-primary text-primary-foreground' : 'bg-muted'
                    }`}>
                      {index === currentSongIndex && isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{song.title}</p>
                      <p className="text-sm text-muted-foreground">{song.artist}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Audio Element */}
        <audio
          ref={audioRef}
          src={currentSong.audioUrl}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Upload Instructions */}
        <Card className="mt-6 bg-muted/30 border-dashed border-2 border-muted-foreground/30">
          <CardContent className="p-6 text-center">
            <Music className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">Add Your Special Songs</h3>
            <p className="text-muted-foreground mb-4">
              Upload your favorite romantic songs to make this playlist truly yours
            </p>
            <Button 
              onClick={() => console.log('Music upload triggered')} 
              className="hover-elevate"
              data-testid="button-upload-music"
            >
              <Heart className="w-4 h-4 mr-2 fill-current" />
              Upload Our Songs
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}