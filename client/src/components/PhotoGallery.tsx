import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import galleryBg from '@assets/generated_images/Romantic_photo_collage_background_af6c1fa6.png';

// TODO: Replace with real photos from your relationship
const photos = [
  {
    id: 1,
    src: galleryBg,
    alt: "Our first adventure together",
    caption: "Remember this day? Your smile lit up the entire world."
  },
  {
    id: 2,
    src: galleryBg,
    alt: "Candid moment laughing",
    caption: "I love how you laugh with your whole heart."
  },
  {
    id: 3,
    src: galleryBg,
    alt: "Romantic dinner date",
    caption: "Every meal with you is a celebration."
  },
  {
    id: 4,
    src: galleryBg,
    alt: "Travel memories",
    caption: "Adventures are always better when shared with you."
  },
  {
    id: 5,
    src: galleryBg,
    alt: "Cozy home moment",
    caption: "Home is wherever you are."
  },
  {
    id: 6,
    src: galleryBg,
    alt: "Special celebration",
    caption: "Creating beautiful memories, one moment at a time."
  }
];

export default function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const openPhoto = (id: number) => {
    setSelectedPhoto(id);
  };

  const closePhoto = () => {
    setSelectedPhoto(null);
  };

  const navigate = (direction: 'prev' | 'next') => {
    if (selectedPhoto === null) return;
    
    const currentIndex = photos.findIndex(photo => photo.id === selectedPhoto);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : photos.length - 1;
    } else {
      newIndex = currentIndex < photos.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedPhoto(photos[newIndex].id);
  };

  const selectedPhotoData = photos.find(photo => photo.id === selectedPhoto);

  return (
    <section className="py-16 px-4 bg-card">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="gallery-title">
            Precious Memories
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A collection of moments that tell the story of our love
          </p>
        </motion.div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="relative aspect-square cursor-pointer overflow-hidden rounded-md hover-elevate"
              onClick={() => openPhoto(photo.id)}
              data-testid={`photo-${photo.id}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors duration-300"></div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedPhoto && selectedPhotoData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={closePhoto}
              data-testid="lightbox-modal"
            >
              <div className="relative max-w-4xl max-h-full">
                {/* Close Button */}
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute -top-12 right-0 text-white hover:text-white hover:bg-white/20 z-10"
                  onClick={closePhoto}
                  data-testid="button-close-lightbox"
                >
                  <X className="w-6 h-6" />
                </Button>

                {/* Navigation Buttons */}
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-white hover:bg-white/20 z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('prev');
                  }}
                  data-testid="button-prev-photo"
                >
                  <ChevronLeft className="w-6 h-6" />
                </Button>

                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-white hover:bg-white/20 z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('next');
                  }}
                  data-testid="button-next-photo"
                >
                  <ChevronRight className="w-6 h-6" />
                </Button>

                {/* Photo */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="bg-white rounded-lg overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={selectedPhotoData.src}
                    alt={selectedPhotoData.alt}
                    className="w-full max-h-[70vh] object-contain"
                    data-testid="lightbox-image"
                  />
                  <div className="p-6 text-center">
                    <p className="font-script text-lg text-primary" data-testid="photo-caption">
                      {selectedPhotoData.caption}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}