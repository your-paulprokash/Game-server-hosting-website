import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    Server, Box, Shield, LogOut, ExternalLink, CreditCard,
    Calendar, AlertCircle
} from 'lucide-react';
import { Button } from './ui/Button';
import { GAMES, SITE_CONFIG } from '../constants';
import { api, WHMCSProduct } from '../services/api';

interface ClientDashboardProps {
    onLogout: () => void;
}

export const ClientDashboard: React.FC<ClientDashboardProps> = ({ onLogout }) => {
  const [services, setServices] = useState<WHMCSProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch WHMCS Data on Mount
  useEffect(() => {
    const fetchData = async () => {
        setIsLoading(true);
        // We assume User ID 12345 for this demo. In a real app, get this from Auth context/local storage
        const data = await api.getUserServices(12345);
        setServices(data);
        setIsLoading(false);
    };
    fetchData();
  }, []);

  const handleControlPanel = (pterodactylId: string) => {
    // Redirect to external Pterodactyl Panel
    window.open(`${SITE_CONFIG.urls.pterodactyl}/server/${pterodactylId}`, '_blank');
  };

  const handleManageBilling = (serviceId: number) => {
      // Redirect to specific product in WHMCS
      window.open(`${SITE_CONFIG.urls.whmcs}/clientarea.php?action=productdetails&id=${serviceId}`, '_blank');
  };

  const getGameInfo = (id: string) => GAMES.find(g => g.id === id);

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-bold text-white mb-2">My Dashboard</h1>
                    <p className="text-slate-400">Manage your services and billing.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" onClick={() => window.open(SITE_CONFIG.urls.whmcs, '_blank')} className="border-slate-700">
                        <CreditCard className="w-4 h-4 mr-2" /> Billing Area
                    </Button>
                    <Button variant="outline" onClick={onLogout} className="border-red-900/30 text-red-400 hover:bg-red-950 hover:border-red-800 hover:text-red-300">
                        <LogOut className="w-4 h-4 mr-2" /> Sign Out
                    </Button>
                </div>
            </div>

            {/* Account Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center space-x-4">
                    <div className="p-3 bg-zyro-500/10 rounded-xl text-zyro-400">
                        <Server size={24} />
                    </div>
                    <div>
                        <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Active Services</p>
                        <p className="text-2xl font-bold text-white">
                            {isLoading ? '...' : services.filter(s => s.status === 'Active').length}
                        </p>
                    </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center space-x-4">
                    <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
                        <ExternalLink size={24} />
                    </div>
                    <div>
                        <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Pterodactyl</p>
                        <p className="text-lg font-bold text-white">Connected</p>
                    </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center space-x-4">
                    <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
                        <Shield size={24} />
                    </div>
                    <div>
                        <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Account Status</p>
                        <p className="text-lg font-bold text-white">Verified</p>
                    </div>
                </div>
            </div>

            {/* Server List Grid */}
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Box className="text-zyro-400" size={20} />
                Your Servers
            </h2>

            {isLoading ? (
                <div className="flex items-center justify-center h-64">
                    <div className="w-8 h-8 border-2 border-zyro-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map(server => {
                        const game = getGameInfo(server.gameId);
                        const isActive = server.status === 'Active';
                        
                        return (
                            <motion.div 
                                key={server.id} 
                                layoutId={`server-card-${server.id}`}
                                className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-zyro-500/50 transition-all duration-300 shadow-lg hover:shadow-zyro-500/10 flex flex-col h-full"
                            >
                                {/* Card Header with Game Image */}
                                <div className="h-32 relative overflow-hidden bg-slate-950">
                                    <div className="absolute inset-0">
                                        {game && (
                                            <img 
                                                src={game.image} 
                                                alt={game.name}
                                                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" 
                                            />
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                                    </div>
                                    
                                    <div className="absolute top-4 right-4 z-10">
                                        <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wide border backdrop-blur-md ${
                                            isActive
                                            ? 'bg-green-500/20 text-green-300 border-green-500/30' 
                                            : 'bg-red-500/20 text-red-300 border-red-500/30'
                                        }`}>
                                            {server.status}
                                        </span>
                                    </div>

                                    <div className="absolute bottom-4 left-4 z-10 flex items-center space-x-2">
                                        {game?.icon && (
                                            <div className={`p-1.5 rounded-lg bg-gradient-to-br ${game.color} text-white shadow-lg`}>
                                                <game.icon size={16} />
                                            </div>
                                        )}
                                        <span className="text-white font-bold text-lg drop-shadow-md">
                                            {game?.name || server.name}
                                        </span>
                                    </div>
                                </div>
                                
                                {/* Card Body */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="mb-4">
                                        <h3 className="text-white font-bold text-lg mb-1">{server.name}</h3>
                                        <p className="text-slate-400 text-xs font-mono">{server.domain}</p>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-3 mb-6 mt-auto">
                                        <div className="bg-slate-950/80 rounded-lg p-2.5 text-center border border-slate-800">
                                            <div className="flex items-center justify-center gap-1 text-slate-500 text-[10px] uppercase font-bold tracking-wider mb-1">
                                                <Calendar size={10} /> Due Date
                                            </div>
                                            <span className="text-slate-200 text-sm font-semibold">{server.nextDueDate}</span>
                                        </div>
                                        <div className="bg-slate-950/80 rounded-lg p-2.5 text-center border border-slate-800">
                                            <div className="flex items-center justify-center gap-1 text-slate-500 text-[10px] uppercase font-bold tracking-wider mb-1">
                                                <CreditCard size={10} /> Price
                                            </div>
                                            <span className="text-slate-200 text-sm font-semibold">{server.price}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <Button 
                                            className="w-full group-hover:bg-zyro-500 group-hover:text-white transition-colors" 
                                            onClick={() => handleControlPanel(server.pterodactylServerId)}
                                            disabled={!isActive}
                                        >
                                            <ExternalLink size={16} className="mr-2" />
                                            Open Control Panel
                                        </Button>
                                        <Button 
                                            variant="outline" 
                                            className="w-full text-xs py-2 h-auto border-slate-800 text-slate-400 hover:text-white"
                                            onClick={() => handleManageBilling(server.id)}
                                        >
                                            Manage Billing (WHMCS)
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                    
                    {/* Add New Server Card */}
                    <div 
                        className="border-2 border-dashed border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-zyro-500/30 hover:bg-slate-900/30 transition-all cursor-pointer group min-h-[350px]"
                        onClick={() => window.open(`${SITE_CONFIG.urls.whmcs}/cart.php`, '_blank')}
                    >
                        <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 group-hover:text-zyro-400 group-hover:border-zyro-500/50 mb-4 transition-all">
                             <Box size={32} />
                        </div>
                        <h3 className="text-white font-bold text-lg mb-2">Deploy New Service</h3>
                        <p className="text-slate-400 text-sm mb-6 max-w-[200px]">Launch a new high-performance game server via our store.</p>
                        <Button variant="outline" size="sm">Go to Store</Button>
                    </div>
                </div>
            )}

             {!isLoading && services.length === 0 && (
                <div className="text-center py-12 bg-slate-900/50 border border-slate-800 rounded-2xl">
                    <AlertCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white">No active services found</h3>
                    <p className="text-slate-400 mt-2 mb-6">It looks like you don't have any active servers yet.</p>
                    <Button onClick={() => window.open(`${SITE_CONFIG.urls.whmcs}/cart.php`, '_blank')}>Browse Catalog</Button>
                </div>
            )}
        </div>
    </div>
  );
};