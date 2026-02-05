import React from 'react';
import { PLANS, GAMES, SITE_CONFIG } from '../constants';
import { Check, X, ExternalLink } from 'lucide-react';
import { Button } from './ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

interface PricingProps {
  activeGame: string;
  setActiveGame: (id: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ activeGame, setActiveGame }) => {
  const plans = PLANS[activeGame];
  // If we have many plans, we use slider everywhere.
  // If few plans, we use slider on mobile, but centered flex on desktop.
  const isManyPlans = plans.length > 3;

  const handleOrder = (url?: string) => {
    if (url) {
        window.open(url, '_blank');
    } else {
        // Fallback to generic billing area if no specific link is set
        window.open(SITE_CONFIG.urls.whmcs, '_blank');
    }
  };

  return (
    <section id="pricing" className="py-24 bg-slate-950 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-zyro-600/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-600/10 rounded-full blur-[100px] translate-y-1/4 translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
          <p className="text-slate-400 text-lg">No hidden fees. Upgrade or downgrade at any time.</p>
        </div>

        {/* Game Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {GAMES.map((game) => (
            <button
              key={game.id}
              onClick={() => setActiveGame(game.id)}
              className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
                activeGame === game.id
                  ? 'bg-white text-slate-900 shadow-lg shadow-white/10 scale-105'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-600'
              }`}
            >
              {game.icon && <game.icon size={16} />}
              {game.name}
            </button>
          ))}
        </div>

        {/* Pricing Cards */}
        <div className={
            isManyPlans
             // CASE 1: > 3 Plans. Always slider (Mobile & Desktop)
             ? "flex flex-nowrap overflow-x-auto gap-8 pb-12 snap-x snap-mandatory px-4 md:px-0 items-stretch scrollbar-hide"
             // CASE 2: <= 3 Plans. Slider on Mobile, Centered Flex on Desktop
             : "flex flex-nowrap overflow-x-auto gap-8 pb-12 snap-x snap-mandatory px-4 scrollbar-hide md:flex-wrap md:justify-center md:px-0 md:pb-0 md:overflow-visible"
        }>
          <AnimatePresence mode="wait">
            {plans.map((plan, index) => (
              <motion.div
                key={`${activeGame}-${plan.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className={`relative rounded-2xl p-8 flex flex-col ${
                  plan.recommended 
                    ? 'bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-zyro-500 shadow-2xl shadow-zyro-500/20' 
                    : 'bg-slate-900 border border-slate-800'
                } ${
                  isManyPlans
                    // CASE 1: > 3 Plans. Slider sizing everywhere.
                    ? "min-w-[300px] md:min-w-[380px] flex-shrink-0 snap-center"
                    // CASE 2: <= 3 Plans. Slider sizing mobile, Flex sizing desktop.
                    : "min-w-[300px] flex-shrink-0 snap-center md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-2rem)] md:max-w-md md:min-w-0"
                }`}
              >
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-zyro-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline mb-4">
                    <span className="text-4xl font-bold text-white">${plan.price}</span>
                    <span className="text-slate-500 ml-2">/mo</span>
                  </div>
                  <p className="text-slate-400 text-sm">{plan.cpu}</p>
                </div>

                <div className="flex-1 space-y-4 mb-8">
                  {/* Key Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-slate-950/50 p-3 rounded-lg text-center">
                        <span className="block text-slate-400 text-xs uppercase">RAM</span>
                        <span className="block text-white font-bold">{plan.ram}</span>
                    </div>
                    <div className="bg-slate-950/50 p-3 rounded-lg text-center">
                        <span className="block text-slate-400 text-xs uppercase">Slots</span>
                        <span className="block text-white font-bold">{plan.slots}</span>
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                        ) : (
                          <X className="w-5 h-5 text-slate-600 mr-3 flex-shrink-0" />
                        )}
                        <span className={feature.included ? 'text-slate-300' : 'text-slate-600'}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button 
                    variant={plan.recommended ? 'primary' : 'outline'} 
                    className="w-full"
                    onClick={() => handleOrder(plan.url)}
                >
                  Configure Server <ExternalLink size={16} className="ml-2" />
                </Button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};