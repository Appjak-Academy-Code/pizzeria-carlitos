import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartGiftBanner = () => {
    const { cartItems = [] } = useCart() || {};

    // Calculate total
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const isEligible = total >= 300;
    const remaining = Math.max(0, 300 - total);

    return (
        <div className="px-6 pt-6 pb-2">
            <motion.div
                layout
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`relative overflow-hidden rounded-xl p-4 shadow-sm border ${isEligible
                    ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'
                    : 'bg-gradient-to-r from-orange-50 to-red-50 border-orange-200'
                    }`}
            >
                <div className="flex items-center gap-4 relative z-10">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-sm ${isEligible
                        ? 'bg-green-100 text-green-600'
                        : 'bg-orange-100 text-sushi-orange'
                        }`}>
                        {isEligible ? (
                            <motion.div
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
                            >
                                <Gift size={24} />
                            </motion.div>
                        ) : (
                            <Gift size={24} />
                        )}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                        {isEligible ? (
                            <div>
                                <h4 className="font-bold text-green-800 text-sm flex items-center gap-1">
                                    ¡Felicidades! <Sparkles size={14} className="text-yellow-500" />
                                </h4>
                                <p className="text-xs text-green-700 font-medium leading-tight mt-0.5">
                                    Tu pedido incluye un <strong>Tempura Helado GRATIS</strong>
                                </p>
                            </div>
                        ) : (
                            <div>
                                <h4 className="font-bold text-sushi-dark text-sm">
                                    ¡Te faltan ${remaining}!
                                </h4>
                                <p className="text-xs text-gray-600 font-medium leading-tight mt-0.5 mb-2">
                                    Para recibir un <strong>Tempura Helado GRATIS</strong>
                                </p>
                                {/* Progress Bar */}
                                <div className="w-full bg-white/50 rounded-full h-1.5 overflow-hidden border border-orange-100">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(total / 300) * 100}%` }}
                                        transition={{ duration: 0.5 }}
                                        className="h-full bg-sushi-orange rounded-full"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Image Preview */}
                    {isEligible && (
                        <div className="w-12 h-12 rounded-lg overflow-hidden border-2 border-white shadow-sm shrink-0">
                            <img
                                src="/assets/promociones/tempura_regalo.jpg"
                                alt="Regalo"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default CartGiftBanner;
