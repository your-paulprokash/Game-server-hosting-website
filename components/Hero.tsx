import React from 'react';
import { Button } from './ui/Button';
import { ArrowRight, Star, ChevronRight, Zap, Globe, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { HERO_CONTENT } from '../constants';

export const Hero: React.FC = () => {
  
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-slate-950">
         {/* Subtle Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"></div>
        
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-zyro-600/20 rounded-[100%] blur-[100px] -z-10 mix-blend-screen opacity-50" />
        <div className="absolute top-[20%] right-[10%] w-[600px] h-[600px] bg-accent-600/10 rounded-full blur-[120px] -z-10 mix-blend-screen opacity-40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
        
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700/50 backdrop-blur-md shadow-lg mb-8 hover:border-zyro-500/50 transition-colors cursor-default"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-xs font-medium text-slate-300 tracking-wide uppercase">{HERO_CONTENT.badge}</span>
          <ChevronRight className="w-3 h-3 text-slate-500" />
        </motion.div>

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-white mb-8 leading-[0.95]"
        >
          {HERO_CONTENT.titlePrefix} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-zyro-200 to-zyro-500 drop-shadow-2xl">
            {HERO_CONTENT.titleHighlight}
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed font-light"
        >
          {HERO_CONTENT.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <div className="relative group w-full sm:w-auto">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-zyro-500 to-accent-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-200 animate-tilt"></div>
            <Button 
                size="lg" 
                onClick={() => scrollToSection('#pricing')}
                className="relative w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white !border-0 pl-8 pr-6 py-4 h-auto text-lg"
            >
              {HERO_CONTENT.primaryButton}
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform text-zyro-400" />
            </Button>
          </div>
          <Button 
            variant="ghost" 
            size="lg" 
            onClick={() => scrollToSection('#features')}
            className="w-full sm:w-auto text-slate-400 hover:text-white border border-transparent hover:border-slate-800 hover:bg-slate-900/50"
          >
            {HERO_CONTENT.secondaryButton}
          </Button>
        </motion.div>

        {/* Tech Specs / Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-24 w-full max-w-5xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 bg-slate-900/40 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-6 md:p-8">
            {[
              { label: 'Network Capacity', value: '12 Tbps', icon: Shield },
              { label: 'Uptime Guarantee', value: '99.99%', icon: Globe },
              { label: 'Support Response', value: '< 15m', icon: Zap },
              { label: 'Active Servers', value: '150k+', icon: Star },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center text-center space-y-2 group cursor-default">
                 <div className="mb-2 p-2 rounded-lg bg-slate-800/50 text-zyro-400 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    <stat.icon size={20} />
                 </div>
                 <span className="text-3xl font-bold text-white tracking-tight">{stat.value}</span>
                 <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
};