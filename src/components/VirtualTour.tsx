import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Maximize2, Info, ArrowLeft, ArrowRight, MousePointer2 } from 'lucide-react';
import { TOUR_STOPS } from '../constants';

export default function VirtualTour() {
  const [currentStopId, setCurrentStopId] = useState('lobby');
  const currentStop = TOUR_STOPS.find(s => s.id === currentStopId) || TOUR_STOPS[0];

  const handleNavigate = (targetId: string) => {
    setCurrentStopId(targetId);
  };

  return (
    <section id="tour" className="py-24 bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Experience <span className="text-[#FFD700]">STI Muñoz</span> From Anywhere.
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Step inside our world-class campus. Explore our laboratories, library, and student spaces in an immersive 360° virtual tour.
          </p>
        </div>

        <div className="relative group">
          {/* Main Viewer */}
          <div className="relative aspect-video rounded-[2rem] overflow-hidden border-4 border-white/5 shadow-2xl bg-black">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStop.id}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <img
                  src={currentStop.image}
                  alt={currentStop.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20"></div>

                {/* Hotspots */}
                {currentStop.hotspots.map((spot, idx) => (
                  <motion.button
                    key={idx}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    onClick={() => handleNavigate(spot.targetId)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className="absolute group/spot -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="relative">
                      <div className="w-8 h-8 md:w-12 md:h-12 bg-[#FFD700] rounded-full flex items-center justify-center animate-pulse shadow-[0_0_20px_rgba(255,215,0,0.5)]">
                        <MousePointer2 className="text-[#0047AB]" size={20} />
                      </div>
                      <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 group-hover/spot:opacity-100 transition-opacity bg-white px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl">
                        <p className="text-xs font-bold text-[#0047AB]">{spot.label}</p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* UI Overlays */}
            <div className="absolute top-8 left-8 md:flex flex-col gap-4 hidden">
               <div className="bg-black/50 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 max-w-sm">
                  <h3 className="text-white font-bold text-xl mb-1">{currentStop.name}</h3>
                  <p className="text-gray-300 text-sm leading-snug">{currentStop.description}</p>
               </div>
            </div>

            <div className="absolute bottom-8 right-8 flex gap-3">
              <button className="bg-white/10 backdrop-blur hover:bg-white/20 text-white p-3 rounded-xl border border-white/20">
                <Maximize2 size={24} />
              </button>
              <button className="bg-white/10 backdrop-blur hover:bg-white/20 text-white p-3 rounded-xl border border-white/20">
                <Info size={24} />
              </button>
            </div>

             {/* Mobile Info Bar */}
             <div className="md:hidden absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 p-6">
                <h3 className="text-white font-bold text-lg">{currentStop.name}</h3>
                <p className="text-gray-300 text-xs">{currentStop.description}</p>
             </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 gap-4">
            {TOUR_STOPS.map((stop) => (
              <button
                key={stop.id}
                onClick={() => setCurrentStopId(stop.id)}
                className={`transition-all duration-300 h-2 rounded-full ${
                  currentStopId === stop.id ? 'w-12 bg-[#FFD700]' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 bg-white/5 rounded-3xl p-8 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="flex gap-4 items-center">
              <div className="w-16 h-16 bg-[#FFD700] rounded-full flex items-center justify-center text-[#0047AB]">
                 <GraduationCap size={32} />
              </div>
              <div>
                 <h4 className="text-white font-bold text-xl">Love our facilities?</h4>
                 <p className="text-gray-400">Join our growing community of future leaders today.</p>
              </div>
           </div>
           <button 
             onClick={() => document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' })}
             className="w-full md:w-auto bg-[#FFD700] text-[#0047AB] px-12 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl"
           >
              Secure Your Slot Now
           </button>
        </div>
      </div>
    </section>
  );
}
