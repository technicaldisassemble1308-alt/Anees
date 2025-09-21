import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowLeft, 
  ArrowRight, 
  X, 
  Upload,
  Heart,
  Download,
  Share2
} from 'lucide-react';

interface ImageShowcaseProps {
  onBack: () => void;
}

// TODO: Replace with user's actual images when provided
const placeholderImages = [
  {
    id: 1,
    src: '/api/placeholder/800/600',
    alt: 'Upload your first special photo',
    caption: 'Your beautiful memories will appear here'
  },
  {
    id: 2,
    src: '/api/placeholder/800/600',
    alt: 'Upload your second special photo',
    caption: 'Each photo tells our love story'
  },
  {
    id: 3,
    src: '/api/placeholder/800/600',
    alt: 'Upload your third special photo',
    caption: 'Moments that make my heart smile'
  }
];

export default function ImageShowcase({ onBack }: ImageShowcaseProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === placeholderImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? placeholderImages.length - 1 : prev - 1
    );
  };

  const currentImage = placeholderImages[currentImageIndex];

  const handleImageUpload = () => {
    // TODO: Implement actual image upload functionality
    console.log('Image upload triggered');
    alert('Upload feature ready for your implementation!');
  };

  const handleDownload = () => {
    console.log('Download image');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Our Beautiful Memory',
        text: 'Look at this beautiful moment we shared!',
        url: window.location.href
      });
    } else {
      console.log('Share image');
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

        <h1 className="font-serif text-3xl font-bold text-foreground" data-testid="showcase-title">
          Our Beautiful Memories
        </h1>

        <Button
          onClick={handleImageUpload}
          className="bg-primary hover:bg-primary/90 text-primary-foreground hover-elevate"
          data-testid="button-upload"
        >
          <Upload className="w-4 h-4 mr-2" />
          Add Photos
        </Button>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Main Image Display */}
        <Card className="mb-8 overflow-hidden">
          <CardContent className="p-0">
            <div className="relative aspect-video bg-muted">
              <motion.img
                key={currentImage.id}
                src={currentImage.src}
                alt={currentImage.alt}
                className="w-full h-full object-cover cursor-pointer"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                onClick={() => setIsFullscreen(true)}
                data-testid="main-image"
              />

              {/* Navigation Arrows */}
              <Button
                size="icon"
                variant="ghost"
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
                data-testid="button-prev-image"
              >
                <ArrowLeft className="w-6 h-6" />
              </Button>

              <Button
                size="icon"
                variant="ghost"
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
                data-testid="button-next-image"
              >
                <ArrowRight className="w-6 h-6" />
              </Button>

              {/* Image Counter */}
              <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} of {placeholderImages.length}
              </div>

              {/* Action Buttons */}
              <div className="absolute bottom-4 right-4 flex gap-2">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={handleDownload}
                  className="bg-black/50 hover:bg-black/70 text-white"
                  data-testid="button-download-image"
                >
                  <Download className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={handleShare}
                  className="bg-black/50 hover:bg-black/70 text-white"
                  data-testid="button-share-image"
                >
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Image Caption */}
            <div className="p-6 text-center">
              <h3 className="font-script text-xl text-primary mb-2" data-testid="image-caption">
                {currentImage.caption}
              </h3>
              <p className="text-muted-foreground">
                Tap the image to view in fullscreen
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Thumbnail Grid */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-8">
          {placeholderImages.map((image, index) => (
            <motion.div
              key={image.id}
              className={`aspect-square cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-300 hover-elevate ${
                index === currentImageIndex 
                  ? 'border-primary shadow-lg' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => setCurrentImageIndex(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid={`thumbnail-${index}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>

        {/* Upload Instructions */}
        <Card className="bg-muted/30 border-dashed border-2 border-muted-foreground/30">
          <CardContent className="p-8 text-center">
            <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">Ready for Your Photos</h3>
            <p className="text-muted-foreground mb-4">
              Upload your special memories to personalize this showcase
            </p>
            <Button 
              onClick={handleImageUpload} 
              className="hover-elevate"
              data-testid="button-upload-center"
            >
              <Heart className="w-4 h-4 mr-2 fill-current" />
              Upload Our Memories
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 flex items-center justify-center"
            onClick={() => setIsFullscreen(false)}
            data-testid="fullscreen-modal"
          >
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsFullscreen(false)}
              className="absolute top-4 right-4 text-white hover:text-white hover:bg-white/20 z-10"
              data-testid="button-close-fullscreen"
            >
              <X className="w-6 h-6" />
            </Button>

            <motion.img
              src={currentImage.src}
              alt={currentImage.alt}
              className="max-w-full max-h-full object-contain"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}