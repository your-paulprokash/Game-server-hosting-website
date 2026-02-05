import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Mail, FileText, ChevronDown, Plus, ExternalLink } from 'lucide-react';
import { FAQS, SITE_CONFIG } from '../constants';
import { Button } from './ui/Button';

export const Support: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleAction = (type: 'discord' | 'email' | 'ticket') => {
    if (type === 'discord' || type === 'ticket') {
      // Both Discord join and Ticket creation now redirect to the Discord Community
      window.open(SITE_CONFIG.links.discord, '_blank');
    } else if (type === 'email') {
      window.location.href = `mailto:${SITE_CONFIG.links.email}`;
    }
  };

  const contactMethods = [
    {
      type: 'discord' as const,
      icon: MessageCircle,
      title: 'Discord Community',
      description: 'Join our members for quick help and community discussion.',
      action: 'Join Discord',
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10 border-indigo-500/20'
    },
    {
      type: 'ticket' as const,
      icon: FileText,
      title: 'Submit a Ticket',
      description: 'Having technical issues? Open a support ticket via our Discord.',
      action: 'Open Ticket',
      color: 'text-zyro-400',
      bg: 'bg-zyro-500/10 border-zyro-500/20'
    },
    {
      type: 'email' as const,
      icon: Mail,
      title: 'Email Support',
      description: 'For billing inquiries or business partnerships, reach out to us via email.',
      action: 'Send Email',
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20'
    }
  ];

  return (
    <section id="support" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-zyro-400 font-semibold tracking-wider uppercase text-sm">Support Center</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-2 mb-4">We're Here to Help</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Got questions? We've got answers. Reach out to our team or check the frequently asked questions below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Left Column: Contact Methods */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
            {contactMethods.map((method, index) => (
              <motion.div 
                key={method.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleAction(method.type)}
                className={`p-6 rounded-2xl border ${method.bg} transition-transform hover:scale-[1.02] cursor-pointer group`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl bg-slate-900/50 ${method.color}`}>
                    <method.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white mb-1">{method.title}</h4>
                    <p className="text-slate-400 text-sm mb-4 leading-relaxed">{method.description}</p>
                    <span className={`text-sm font-semibold flex items-center ${method.color} group-hover:underline`}>
                      {method.action} <ExternalLink className="ml-1 w-4 h-4" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column: FAQs */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">Frequently Asked Questions</h3>
            <div className="space-y-4">
              {FAQS.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="border border-slate-800 rounded-xl bg-slate-950/50 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-medium text-white pr-8">{faq.question}</span>
                    <span className={`text-zyro-400 transition-transform duration-300 ${openFaqIndex === index ? 'rotate-45' : ''}`}>
                      <Plus size={20} />
                    </span>
                  </button>
                  <AnimatePresence>
                    {openFaqIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-5 pt-0 text-slate-400 text-sm leading-relaxed border-t border-slate-800/50 mt-2">
                          <div className="pt-3">
                             {faq.answer}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-zyro-900/20 to-accent-900/20 border border-slate-800 flex items-center justify-between">
                <div>
                    <h4 className="text-white font-bold text-sm">Can't find what you're looking for?</h4>
                    <p className="text-slate-400 text-xs mt-1">Our team is available 24/7 to assist you.</p>
                </div>
                <Button size="sm" variant="outline" onClick={() => handleAction('email')}>Contact Us</Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};