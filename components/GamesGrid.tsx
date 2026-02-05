import React from 'react';
import { GAMES } from '../constants';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface GamesGridProps {
  onGameSelect: (id: string) => void;
}

export const GamesGrid: React.FC<GamesGridProps> = ({ onGameSelect }) => {
  // If we have many games, we always use slider on desktop too.
  // If few games, we use grid on desktop, but STILL use slider on mobile.
  const isManyGames = GAMES.length > 3;

  const handleGameClick = (gameId: string) => {
    onGameSelect(gameId);
    
    // Smooth scroll to pricing
    const element = document.getElementById('pricing');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="games" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Choose Your Game</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We support all major titles with specialized optimization configs for each game engine.
          </p>
        </div>

        <div className={
            isManyGames 
                // CASE 1: > 3 Games. Always slider (Mobile & Desktop)
                ? "flex flex-nowrap overflow-x-auto gap-6 pb-8 snap-x snap-mandatory px-4 md:px-0 scrollbar-hide"
                // CASE 2: <= 3 Games. Slider on Mobile, Grid on Desktop
                : "flex flex-nowrap overflow-x-auto gap-6 pb-8 snap-x snap-mandatory px-4 scrollbar-hide md:grid md:grid-cols-2 lg:grid-cols-3 md:justify-center md:px-0 md:pb-0 md:overflow-visible"
        }>
          {GAMES.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleGameClick(game.id)}
              className={`group relative h-96 rounded-2xl overflow-hidden cursor-pointer bg-slate-900 border border-slate-800 hover:border-zyro-500/50 transition-all duration-300 shadow-lg hover:shadow-zyro-500/10 ${
                  isManyGames 
                    // CASE 1: > 3 Games. Slider sizing everywhere.
                    ? "min-w-[85vw] sm:min-w-[300px] md:min-w-[280px] lg:min-w-[300px] flex-shrink-0 snap-center"
                    // CASE 2: <= 3 Games. Slider sizing on mobile, Full width (Grid) on desktop.
                    : "min-w-[85vw] sm:min-w-[300px] flex-shrink-0 snap-center md:w-full md:min-w-0"
              }`}
            >
              {/* Background Image Container */}
              <div className="absolute inset-0 bg-slate-900">
                <img 
                  src={game.image} 
                  alt={game.name} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                
                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent z-10" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end z-20">
                {/* Icon Badge */}
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${game.color} flex items-center justify-center mb-3 text-white shadow-lg backdrop-blur-sm bg-opacity-90`}>
                   {game.icon && <game.icon size={20} />}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2 flex items-center">
                  {game.name}
                  <ArrowUpRight className="ml-2 w-5 h-5 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 text-zyro-400" />
                </h3>
                
                <p className="text-slate-300 text-sm line-clamp-2 mb-4 opacity-90 group-hover:opacity-100 transition-opacity">
                  {game.description}
                </p>

                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                    <span className="text-zyro-400 font-semibold text-sm">Starting at $9.99/mo</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};