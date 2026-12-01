import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Download } from 'lucide-react';
import { useFocusTrap, useKeyboardNavigation } from './useA11y';
import { useRef } from 'react';

interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
  alt?: string;
  title?: string;
  description?: string;
}

interface MediaGalleryProps {
  items: MediaItem[];
  columns?: number;
  gap?: number;
}

export function MediaGallery({ items, columns = 3, gap = 4 }: MediaGalleryProps) {
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (item: MediaItem, index: number) => {
    setSelectedItem(item);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedItem(null);
  };

  const goToNext = () => {
    const nextIndex = (currentIndex + 1) % items.length;
    setCurrentIndex(nextIndex);
    setSelectedItem(items[nextIndex]);
  };

  const goToPrevious = () => {
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    setCurrentIndex(prevIndex);
    setSelectedItem(items[prevIndex]);
  };

  return (
    <>
      <div
        className={`grid gap-${gap}`}
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        role="list"
        aria-label="Media gallery"
      >
        {items.map((item, index) => (
          <motion.button
            key={item.id}
            onClick={() => openLightbox(item, index)}
            className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-500"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            role="listitem"
            aria-label={item.alt || `View ${item.type} ${index + 1}`}
          >
            {item.type === 'image' ? (
              <img
                src={item.thumbnail || item.url}
                alt={item.alt || `Gallery image ${index + 1}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <video
                src={item.url}
                className="w-full h-full object-cover"
                muted
                loop
                playsInline
              />
            )}
            
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      {selectedItem && (
        <Lightbox
          item={selectedItem}
          currentIndex={currentIndex}
          totalItems={items.length}
          onClose={closeLightbox}
          onNext={goToNext}
          onPrevious={goToPrevious}
        />
      )}
    </>
  );
}

interface LightboxProps {
  item: MediaItem;
  currentIndex: number;
  totalItems: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

function Lightbox({ item, currentIndex, totalItems, onClose, onNext, onPrevious }: LightboxProps) {
  const [zoom, setZoom] = useState(1);
  const lightboxRef = useRef<HTMLDivElement>(null);

  useFocusTrap(lightboxRef, true);
  useKeyboardNavigation(
    undefined,
    onClose,
    (direction) => {
      if (direction === 'left') onPrevious();
      if (direction === 'right') onNext();
    }
  );

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.5, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.5, 1));

  return (
    <motion.div
      ref={lightboxRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Media viewer"
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-sm transition-colors z-10"
        aria-label="Close viewer"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Navigation */}
      {totalItems > 1 && (
        <>
          <button
            onClick={onPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-sm transition-colors"
            aria-label="Previous item"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-sm transition-colors"
            aria-label="Next item"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Zoom controls for images */}
      {item.type === 'image' && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-white/10 backdrop-blur-sm rounded-full p-2">
          <button
            onClick={handleZoomOut}
            disabled={zoom <= 1}
            className="p-2 hover:bg-white/20 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-5 h-5" />
          </button>
          
          <span className="px-4 py-2 text-white text-sm flex items-center">
            {Math.round(zoom * 100)}%
          </span>
          
          <button
            onClick={handleZoomIn}
            disabled={zoom >= 3}
            className="p-2 hover:bg-white/20 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-5 h-5" />
          </button>

          <button
            onClick={() => {
              const link = document.createElement('a');
              link.href = item.url;
              link.download = item.title || 'download';
              link.click();
            }}
            className="p-2 hover:bg-white/20 text-white rounded-full transition-colors ml-2"
            aria-label="Download"
          >
            <Download className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Counter */}
      <div className="absolute top-4 left-4 px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm">
        {currentIndex + 1} / {totalItems}
      </div>

      {/* Media content */}
      <motion.div
        key={item.id}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="max-w-7xl max-h-[90vh] flex items-center justify-center p-8"
      >
        {item.type === 'image' ? (
          <img
            src={item.url}
            alt={item.alt || 'Gallery image'}
            style={{ transform: `scale(${zoom})` }}
            className="max-w-full max-h-full object-contain transition-transform duration-200"
          />
        ) : (
          <video
            src={item.url}
            controls
            autoPlay
            className="max-w-full max-h-full"
            aria-label={item.alt || 'Gallery video'}
          >
            Your browser does not support the video tag.
          </video>
        )}
      </motion.div>

      {/* Caption */}
      {(item.title || item.description) && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 max-w-2xl text-center">
          {item.title && (
            <h3 className="text-white text-lg font-semibold mb-2">{item.title}</h3>
          )}
          {item.description && (
            <p className="text-white/80 text-sm">{item.description}</p>
          )}
        </div>
      )}
    </motion.div>
  );
}

// Video player component
interface VideoPlayerProps {
  src: string;
  poster?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  className?: string;
}

export function VideoPlayer({ 
  src, 
  poster, 
  autoPlay = false, 
  loop = false, 
  muted = false,
  controls = true,
  className = '' 
}: VideoPlayerProps) {
  return (
    <div className={`relative rounded-xl overflow-hidden ${className}`}>
      <video
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        controls={controls}
        playsInline
        className="w-full h-full"
        aria-label="Video player"
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
