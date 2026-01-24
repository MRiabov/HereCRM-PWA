import React from 'react';

const ServiceCatalogScreen = () => {
    return (
        <div className="flex flex-col h-full">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <button className="p-1 -ml-1 text-gray-500">
                        <span className="material-icons-round">chevron_left</span>
                    </button>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Service Catalog</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Pricing & Units</p>
                    </div>
                </div>
                <button className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300">
                    <span className="material-icons-round text-xl">more_vert</span>
                </button>
            </header>

            <div className="px-6 py-4 bg-surface-light/40 dark:bg-surface-dark/40 border-b border-gray-200 dark:border-gray-800">
                <div className="relative group">
                    <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">search</span>
                    <input 
                        className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                        placeholder="Search services..." 
                        type="text"
                    />
                </div>
                <div className="mt-4 flex gap-2">
                    <button className="flex-1 bg-primary text-white font-semibold py-2.5 px-4 rounded-xl shadow-soft flex items-center justify-center gap-2 text-sm">
                        <span className="material-icons-round text-lg">add_circle</span>
                        Add New Service
                    </button>
                    <button className="w-11 h-11 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl flex items-center justify-center text-gray-500">
                        <span className="material-icons-round">filter_list</span>
                    </button>
                </div>
            </div>

            <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
                <div className="px-6 py-4">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Common Services</h2>
                    <div className="space-y-3">
                        <ServiceItem 
                            icon="window" 
                            title="Window Cleaning" 
                            price="$85.00" 
                            unit="/ per job" 
                            iconColor="text-primary" 
                            iconBg="bg-blue-50 dark:bg-blue-900/20" 
                        />
                        <ServiceItem 
                            icon="faucet" 
                            title="Faucet Repair" 
                            price="$120.00" 
                            unit="/ hour" 
                            iconColor="text-orange-500" 
                            iconBg="bg-orange-50 dark:bg-orange-900/20" 
                        />
                        <ServiceItem 
                            icon="ac_unit" 
                            title="AC Tune-up" 
                            price="$150.00" 
                            unit="/ unit" 
                            iconColor="text-green-500" 
                            iconBg="bg-green-50 dark:bg-green-900/20" 
                        />
                    </div>

                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-6 mb-4">Hourly & Consultation</h2>
                    <div className="space-y-3">
                        <ServiceItem 
                            icon="engineering" 
                            title="Emergency Visit" 
                            price="$75.00" 
                            unit="/ flat fee" 
                            iconColor="text-purple-500" 
                            iconBg="bg-purple-50 dark:bg-purple-900/20" 
                        />
                        <ServiceItem 
                            icon="content_paste" 
                            title="Consultation" 
                            price="$50.00" 
                            unit="/ 30 min" 
                            iconColor="text-gray-500" 
                            iconBg="bg-gray-50 dark:bg-gray-800" 
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

const ServiceItem = ({ icon, title, price, unit, iconColor, iconBg }) => (
    <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between group active:scale-[0.98] transition-transform">
        <div className="flex items-center gap-4">
            <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center ${iconColor}`}>
                <span className="material-icons-round">{icon}</span>
            </div>
            <div>
                <h3 className="font-bold text-gray-900 dark:text-white">{title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{price} <span className="text-gray-400">{unit}</span></p>
            </div>
        </div>
        <button className="p-2 text-gray-400 hover:text-primary transition-colors">
            <span className="material-icons-round">edit</span>
        </button>
    </div>
);

export default ServiceCatalogScreen;
