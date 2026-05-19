import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

interface EnvelopeProps {
  onOpen: () => void;
}

export function Envelope({ onOpen }: EnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    // Give time for the animation before switching to content
    setTimeout(onOpen, 2500);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-beige-warm z-50 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-20 paper-texture" />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative w-[300px] h-[220px] md:w-[500px] md:h-[380px] perspective-1000"
      >
        {/* Envelope Back */}
        <div className={cn(
          "absolute inset-0 bg-white shadow-2xl rounded-sm border border-neutral-200 paper-texture flex items-center justify-center",
          "before:content-[''] before:absolute before:inset-0 before:bg-beige-warm/10"
        )}>
          <div className="text-center opacity-30 select-none">
            <span className="text-neutral-400 font-serif italic text-6xl">M</span>
          </div>
        </div>

        {/* Outer label for the envelope */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none">
           <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-neutral-300 font-sans mb-1">
             Para a nossa Família e Amigos
           </p>
           <div className="w-8 h-[1px] bg-neutral-200 mx-auto" />
        </div>

        {/* Inner Card (Simulated) */}
        <div className="absolute inset-2 bg-ivory shadow-inner z-10 paper-texture border border-neutral-100" />

        {/* Envelope Body (Sides and Bottom) */}
        <div className="absolute inset-0 z-20 overflow-hidden pointer-events-none">
          {/* Bottom Fold */}
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-neutral-50 shadow-[0_-5px_15px_-5px_rgba(0,0,0,0.1)] clip-path-envelope-bottom border-t border-neutral-200" />
          {/* Left Fold */}
          <div className="absolute top-0 bottom-0 left-0 w-1/2 bg-neutral-100/50 clip-path-envelope-left border-r border-neutral-200" />
          {/* Right Fold */}
          <div className="absolute top-0 bottom-0 right-0 w-1/2 bg-neutral-100/50 clip-path-envelope-right border-l border-neutral-200" />
        </div>

        {/* The Flap */}
        <motion.div
          animate={isOpening ? { rotateX: -160, zIndex: 0 } : { rotateX: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
          className="absolute inset-0 z-30 bg-white border-b border-neutral-200 clip-path-envelope-flap paper-texture shadow-lg"
        />

        {/* Wax Seal - MOVED OUTSIDE THE FLAP TO PREVENT CLIPPING */}
        <motion.div
          animate={isOpening ? { 
            rotateX: -160, 
            y: -180, 
            opacity: 0,
            scale: 0.8,
            transition: { duration: 1.5, ease: "easeInOut" }
          } : { rotateX: 0, scale: 1 }}
          style={{ transformOrigin: "top" }}
          className="absolute top-[60%] left-1/2 -translate-x-1/2 z-40 cursor-pointer"
          onClick={handleOpen}
        >
          <div className="relative group flex flex-col items-center">
            <div className="relative">
              <img 
                src="/src/assets/images/shell_wax_seal_1779206106370.png" 
                alt="Selo de Matilde" 
                className="w-16 h-16 md:w-20 md:h-20 wax-seal-shadow transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-gold/20 -z-10 blur-xl"
              />
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-6 text-center"
            >
              <p className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-neutral-400 font-sans font-semibold mb-1 group-hover:text-gold transition-colors">
                Tocar para abrir
              </p>
              <p className="text-[8px] uppercase tracking-[0.2em] text-neutral-300 font-sans">
                Convite Especial
              </p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Cinematic White Out */}
      <AnimatePresence>
        {isOpening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="absolute inset-0 bg-ivory z-[60]"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
