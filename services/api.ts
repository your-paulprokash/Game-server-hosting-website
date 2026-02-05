import { SITE_CONFIG } from '../constants';

// Types representing WHMCS Data
export interface WHMCSProduct {
    id: number;
    name: string; // e.g., "Minecraft Obsidian Plan"
    status: 'Active' | 'Suspended' | 'Pending';
    domain: string; // Used as the server IP or label
    nextDueDate: string;
    price: string;
    // Custom field to link to Pterodactyl
    pterodactylServerId: string; 
    gameId: 'minecraft' | 'rust' | 'valheim' | 'fivem';
}

export const api = {
    /**
     * LOGGING IN
     */
    login: async (email: string, password: string) => {
        // MOCK MODE
        if (SITE_CONFIG.urls.useMockData) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({ success: true, userId: 12345, email });
                }, 1000);
            });
        }

        // REAL MODE
        // 1. Create an endpoint on your backend (e.g., /api/login)
        // 2. That endpoint should validate credentials against WHMCS API: "ValidateLogin"
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            
            if (!response.ok) throw new Error('Login failed');
            return await response.json();
        } catch (error) {
            console.error("Login API Error:", error);
            throw error;
        }
    },

    /**
     * REGISTRATION
     */
    register: async (userData: any) => {
        // MOCK MODE
        if (SITE_CONFIG.urls.useMockData) {
            console.log("Creating WHMCS account for:", userData);
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({ success: true, userId: 12345 });
                }, 1500);
            });
        }

        // REAL MODE
        // Endpoint should call WHMCS API: "AddClient"
        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            });

            if (!response.ok) throw new Error('Registration failed');
            return await response.json();
        } catch (error) {
            console.error("Registration API Error:", error);
            throw error;
        }
    },

    /**
     * FETCHING SERVICES
     */
    getUserServices: async (userId: number): Promise<WHMCSProduct[]> => {
        // MOCK MODE
        if (SITE_CONFIG.urls.useMockData) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve([
                        {
                            id: 101,
                            name: "Minecraft Stone Plan",
                            status: 'Active',
                            domain: "mc.zyronodes.com:25565",
                            nextDueDate: "2024-11-25",
                            price: "$18.99",
                            pterodactylServerId: "ab12cd34", // The UUID from Pterodactyl
                            gameId: 'minecraft'
                        },
                        {
                            id: 102,
                            name: "Rust Pro Plan",
                            status: 'Active',
                            domain: "rust.zyronodes.com:28015",
                            nextDueDate: "2024-11-28",
                            price: "$29.99",
                            pterodactylServerId: "ef56gh78",
                            gameId: 'rust'
                        },
                        {
                            id: 103,
                            name: "FiveM Dev Server",
                            status: 'Suspended',
                            domain: "192.168.1.50:30120",
                            nextDueDate: "2024-10-20",
                            price: "$11.99",
                            pterodactylServerId: "ij90kl12",
                            gameId: 'fivem'
                        }
                    ]);
                }, 800);
            });
        }

        // REAL MODE
        // Endpoint should call WHMCS API: "GetClientsProducts"
        try {
            const response = await fetch(`/api/services?userId=${userId}`);
            if (!response.ok) throw new Error('Failed to fetch services');
            return await response.json();
        } catch (error) {
            console.error("Services API Error:", error);
            return [];
        }
    }
};