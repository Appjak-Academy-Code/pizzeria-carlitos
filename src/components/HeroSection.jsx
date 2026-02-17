import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ReservationModal from './ReservationModal';

const HeroSection = ({ onViewMenu }) => {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <>
      <ReservationModal isOpen={isReservationOpen} onClose={() => setIsReservationOpen(false)} />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-dark pt-24 md:pt-0">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 right-10 w-32 h-32 bg-brand-orange/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              y: [0, 30, 0],
              rotate: [0, -5, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-20 left-10 w-48 h-48 bg-brand-red/20 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center py-8 md:py-0">
          <div className="text-center md:text-left">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block py-1 px-3 rounded-full bg-brand-yellow/10 text-brand-yellow font-bold text-sm mb-4 md:mb-6"
            >
              🍕 La mejor pizza de la ciudad
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-7xl font-display font-black leading-tight mb-4 md:mb-6 text-white"
            >
              PIZZERÍA <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-brand-red">
                CARLITOS
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-400 mb-6 md:mb-8 max-w-lg mx-auto md:mx-0"
            >
              Sabor que te atrapa, ingredientes frescos y la tradición que nos distingue. ¡Pruébala ya!
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <button
                onClick={onViewMenu}
                className="bg-brand-red text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-brand-orange transition-all hover:scale-105 shadow-lg hover:shadow-brand-orange/30"
              >
                Ver Menú
              </button>
              <button
                onClick={() => setIsReservationOpen(true)}
                className="bg-transparent text-white border-2 border-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-white/10 transition-all hover:scale-105"
              >
                Reservar
              </button>
            </motion.div>
          </div>

          <div className="relative mt-8 md:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="relative z-10"
            >
              <div className="relative group perspective-1000">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-red to-brand-yellow rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 animate-pulse"></div>

                {/* 3D Card */}
                <div className="relative z-10 w-full aspect-square bg-white/5 rounded-3xl flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden backdrop-blur-xl border border-white/10 p-2 transform transition-all duration-500 hover:scale-105 hover:rotate-y-12 hover:rotate-x-12">
                  {/* Inner Highlight */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent rounded-3xl pointer-events-none"></div>

                  <img
                    src="/assets/logo_hero.jpg"
                    alt="Pizzería Carlitos"
                    className="w-full h-full object-cover rounded-2xl shadow-inner"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentNode.innerHTML = '<span class="text-9xl">🍕</span>';
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Floating Emojis (Ingredients) */}
            <motion.div
              animate={{
                y: [-10, 10, -10],
                rotate: [0, 10, 0]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 text-5xl md:text-6xl drop-shadow-lg"
            >
              🧀
            </motion.div>
            <motion.div
              animate={{
                y: [10, -10, 10],
                rotate: [0, -10, 0]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-5 -left-5 text-5xl md:text-6xl drop-shadow-lg"
            >
              🍅
            </motion.div>
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, 15, 0]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-1/4 -left-8 text-4xl md:text-5xl drop-shadow-lg"
            >
              🍄
            </motion.div>
            <motion.div
              animate={{
                y: [0, 20, 0],
                x: [0, 10, 0]
              }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute bottom-1/4 -right-8 text-4xl md:text-5xl drop-shadow-lg"
            >
              🌶️
            </motion.div>
            <motion.div
              animate={{
                y: [-15, 0, -15],
                rotate: [0, -5, 0]
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-10 left-1/4 text-3xl md:text-4xl drop-shadow-lg opacity-80"
            >
              🍃
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
