import React from 'react';
import { useNavigate } from 'react-router-dom';

const RequestUpgradeCard = ({ data }) => {
    const navigate = useNavigate();
    const {
        featureName = "Broadcasts",
        price = 10,
        period = "mo",
        description = "Unlock mass messaging and email campaigns to reach your entire client base with a single click."
    } = data || {};

    return (
        <div className="w-full max-w-[95%] bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-800 p-5 rounded-2xl shadow-soft mt-2">
            <div className="flex items-center gap-2 mb-3 text-amber-500">
                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">Premium Feature</span>
            </div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2 leading-snug">{featureName} is a Premium Addon.</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
                {description}
            </p>
            <div className="space-y-3">
                <button 
                    onClick={() => navigate('/settings/subscription')}
                    className="w-full bg-primary text-white py-3 rounded-xl text-sm font-bold shadow-glow flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                >
                    <span className="material-symbols-outlined text-sm">shopping_cart</span>
                    Buy Addon (${price}/{period})
                </button>
                <button 
                    onClick={() => navigate('/settings/subscription')}
                    className="w-full bg-gray-50 dark:bg-gray-800 text-primary py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-1 active:bg-gray-100 transition-colors"
                >
                    Learn More
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
            </div>
        </div>
    );
};

export default RequestUpgradeCard;
