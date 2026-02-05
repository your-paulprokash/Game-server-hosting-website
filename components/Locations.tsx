import React from 'react';
import { LOCATIONS } from '../constants';
import { motion } from 'framer-motion';
import { MapPin, Signal, Wifi } from 'lucide-react';

export const Locations: React.FC = () => {
  return (
    <section id="locations" className="py-24 bg-slate-900 border-t border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-zyro-400 font-semibold tracking-wider uppercase text-sm">Global Network</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-2 mb-6">Low Latency, Everywhere.</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Host close to your players. Our premium network spans 4 continents with tier-1 data centers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {LOCATIONS.map((loc, index) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-950/50 border border-slate-800 rounded-xl p-6 hover:border-zyro-500/50 hover:bg-slate-950 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl" role="img" aria-label={`Flag of ${loc.country}`}>{loc.flag}</span>
                  <div>
                    <h4 className="text-white font-bold">{loc.city}</h4>
                    <span className="text-xs text-slate-500 uppercase tracking-wide">{loc.country}</span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-green-500">
                    <Wifi size={16} />
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Region</span>
                    <span className="text-slate-200">{loc.region}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Network Capacity</span>
                    <span className="text-slate-200">200 Gbps</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Status</span>
                    <span className="flex items-center text-green-400 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                        Operational
                    </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative Map Background (Stylized) */}
        <div className="hidden lg:block absolute inset-0 opacity-10 pointer-events-none">
            {/* Dots representing world map nodes could go here, or a simple gradient overlay */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zyro-900/20 via-slate-900/0 to-slate-900/0"></div>
        </div>

      </div>
    </section>
  );
};