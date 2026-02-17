import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const TempuraGiftBanner = () => {
    const { cartItems = [] } = useCart() || {};
    const [isVisible, setIsVisible] = useState(true);
    const [showConfetti, setShowConfetti] = useState(false);

    // Calculate total
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const isEligible = total >= 300;
    const remaining = Math.max(0, 300 - total);

    // Show confetti animation when user becomes eligible
    useEffect(() => {
        if (isEligible && total >= 300 && total < 350) {
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 3000);
        }
    }, [isEligible, total]);

    if (!isVisible) return null;

    return (
        <AnimatePresence>
            {cartItems.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    className="fixed bottom-6 right-6 z-40 max-w-sm"
                >
                    <div className={`relative rounded-2xl shadow-2xl overflow-hidden ${isEligible
                        ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                        : 'bg-gradient-to-br from-sushi-orange to-red-500'
                        }`}>
                        {/* Confetti Effect */}
                        {showConfetti && (
                            <div className="absolute inset-0 pointer-events-none">
                                {[...Array(20)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{
                                            x: '50%',
                                            y: '50%',
                                            scale: 0,
                                            rotate: 0
                                        }}
                                        animate={{
                                            x: `${Math.random() * 200 - 100}%`,
                                            y: `${Math.random() * 200 - 100}%`,
                                            scale: [0, 1, 0],
                                            rotate: Math.random() * 360
                                        }}
                                        transition={{
                                            duration: 2,
                                            delay: Math.random() * 0.5
                                        }}
                                        className="absolute text-2xl"
                                    >
                                        {['🎉', '🎊', '✨', '🍰'][Math.floor(Math.random() * 4)]}
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        <button
                            onClick={() => setIsVisible(false)}
                            className="absolute top-2 right-2 p-1 bg-black/20 hover:bg-black/40 rounded-full transition-colors"
                        >
                            <X size={16} className="text-white" />
                        </button>

                        <div className="p-4 text-white">
                            <div className="flex items-start gap-3">
                                <motion.div
                                    animate={{
                                        rotate: isEligible ? [0, -10, 10, -10, 0] : 0,
                                        scale: isEligible ? [1, 1.1, 1] : 1
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        repeat: isEligible ? Infinity : 0,
                                        repeatDelay: 2
                                    }}
                                >
                                    <Gift size={32} />
                                </motion.div>

                                <div className="flex-1">
                                    {isEligible ? (
                                        <>
                                            <h3 className="font-display font-black text-lg mb-1">
                                                ¡Felicidades! 🎉
                                            </h3>
                                            <p className="text-sm opacity-90">
                                                Tu compra incluye un <strong>Tempura Helado de regalo</strong>
                                            </p>
                                            <div className="mt-2 flex items-center gap-2">
                                                <img
                                                    src="/assets/promociones/tempura_regalo.jpg"
                                                    alt="Tempura Helado"
                                                    className="w-12 h-12 rounded-lg object-cover border-2 border-white/50"
                                                />
                                                <span className="text-xs opacity-75">
                                                    Se agregará automáticamente a tu pedido
                                                </span>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <h3 className="font-display font-black text-lg mb-1">
                                                ¡Casi lo logras! 🎁
                                            </h3>
                                            <p className="text-sm opacity-90 mb-2">
                                                Agrega <strong>${remaining}</strong> más y recibe un <strong>Tempura Helado gratis</strong>
                                            </p>
                                            {/* Progress Bar */}
                                            <div className="w-full bg-white/30 rounded-full h-2 overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${(total / 300) * 100}%` }}
                                                    transition={{ duration: 0.5 }}
                                                    className="h-full bg-white rounded-full"
                                                />
                                            </div>
                                            <p className="text-xs mt-1 opacity-75">
                                                ${total} de $300
                                            </p>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default TempuraGiftBanner;
