import React from 'react';
import { Server } from 'lucide-react';
import { SITE_CONFIG } from '../constants';

// Custom SVG Icons for Brands
const FacebookIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const DiscordIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1569 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z"/>
  </svg>
);

interface FooterProps {
  onGameSelect: (id: string) => void;
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onGameSelect, onNavigate }) => {
  
  const smoothScroll = (targetId: string) => {
    // If we are not on landing page, we need to let App handle nav first.
    // However, this component is simple display, we assume parent handles view change if nav link clicked.
    // But for footer specific scroll, we check existence.
    const element = document.querySelector(targetId);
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
    } else {
        // Fallback if element doesn't exist (we are on another view)
        onNavigate('landing');
        setTimeout(() => {
            const el = document.querySelector(targetId);
            if (el) {
                const offset = 80;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = el.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        }, 100);
    }
  };

  const handleGameClick = (e: React.MouseEvent<HTMLAnchorElement>, gameId: string) => {
    e.preventDefault();
    onGameSelect(gameId);
    smoothScroll('#pricing');
  };

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    smoothScroll(targetId);
  };

  const handlePageLink = (e: React.MouseEvent<HTMLAnchorElement>, view: string) => {
      e.preventDefault();
      onNavigate(view);
  };

  return (
    <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-zyro-400 to-zyro-600 flex items-center justify-center text-white">
                <Server size={18} />
              </div>
              <span className="text-xl font-bold text-white">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              {SITE_CONFIG.description}
            </p>
            <div className="flex space-x-4">
                {SITE_CONFIG.links.facebook && (
                    <a href={SITE_CONFIG.links.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="Facebook">
                    <FacebookIcon size={20} />
                    </a>
                )}
                {SITE_CONFIG.links.instagram && (
                    <a href={SITE_CONFIG.links.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="Instagram">
                    <InstagramIcon size={20} />
                    </a>
                )}
                {SITE_CONFIG.links.discord && (
                    <a href={SITE_CONFIG.links.discord} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="Discord">
                    <DiscordIcon size={20} />
                    </a>
                )}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#pricing" onClick={(e) => handleGameClick(e, 'minecraft')} className="hover:text-zyro-400 transition-colors">Minecraft Hosting</a></li>
              <li><a href="#pricing" onClick={(e) => handleGameClick(e, 'rust')} className="hover:text-zyro-400 transition-colors">Rust Hosting</a></li>
              <li><a href="#pricing" onClick={(e) => handleGameClick(e, 'valheim')} className="hover:text-zyro-400 transition-colors">Valheim Hosting</a></li>
              <li><a href="#pricing" onClick={(e) => handleGameClick(e, 'fivem')} className="hover:text-zyro-400 transition-colors">FiveM Hosting</a></li>
              <li><a href="#features" onClick={(e) => handleSectionClick(e, '#features')} className="hover:text-zyro-400 transition-colors">Dedicated Servers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#features" onClick={(e) => handleSectionClick(e, '#features')} className="hover:text-zyro-400 transition-colors">About Us</a></li>
              <li><a href="#support" onClick={(e) => handleSectionClick(e, '#support')} className="hover:text-zyro-400 transition-colors">Contact</a></li>
            </ul>
          </div>

           <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="/terms" onClick={(e) => handlePageLink(e, 'terms')} className="hover:text-zyro-400 transition-colors">Terms of Service</a></li>
              <li><a href="/privacy" onClick={(e) => handlePageLink(e, 'privacy')} className="hover:text-zyro-400 transition-colors">Privacy Policy</a></li>
              <li><a href="/refund" onClick={(e) => handlePageLink(e, 'refund')} className="hover:text-zyro-400 transition-colors">Refund Policy</a></li>
              <li><a href="/sla" onClick={(e) => handlePageLink(e, 'sla')} className="hover:text-zyro-400 transition-colors">SLA</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-600 text-sm">
                &copy; {new Date().getFullYear()} {SITE_CONFIG.name} LLC. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
                <span className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-xs text-slate-400">All Systems Operational</span>
                </span>
            </div>
        </div>
      </div>
    </footer>
  );
};