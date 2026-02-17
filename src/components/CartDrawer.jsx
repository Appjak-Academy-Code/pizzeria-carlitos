import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartGiftBanner from './CartGiftBanner';

const CartDrawer = () => {
    const {
        cartItems,
        isCartOpen,
        setIsCartOpen,
        removeFromCart,
        updateQuantity,
        cartTotal,
        clearCart,
        customerName,
        setCustomerName
    } = useCart();

    // Removed local state for customerName since it's now in context

    const handleCheckout = () => {
        if (!customerName.trim()) {
            alert('Por favor ingresa tu nombre para el pedido');
            return;
        }

        if (cartItems.length === 0) return;

        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = String(now.getFullYear()).slice(-2);
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');

        const orderId = `Carlitos-${day}${month}${year}-${hours}${minutes}`;

        const dateStr = now.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });
        const timeStr = now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: true });

        // Build beautifully formatted message
        let message = '🍕 *PEDIDO PIZZERÍA CARLITOS*\n';
        message += '━━━━━━━━━━━━━━━━━━━━━━━\n\n';

        message += '📋 *Detalles del Pedido*\n';
        message += `   • ID: ${orderId}\n`;
        message += `   • Fecha: ${dateStr}\n`;
        message += `   • Hora: ${timeStr}\n\n`;

        message += '👤 *Cliente*\n';
        message += `   ${customerName}\n\n`;

        message += '🍽️ *Tu Orden*\n';
        message += '━━━━━━━━━━━━━━━━━━━━━━━\n';

        cartItems.forEach((item, index) => {
            message += `\n${index + 1}. ${item.name}\n`;
            message += `   🔢 Cantidad: ${item.quantity}\n`;
            message += `   💰 Precio: ${item.price} c/u\n`; // Removing $ since price string might have it or be range
            message += `   📝 Notas: ${item.notes || 'Sin notas'}\n`;
        });

        message += '\n━━━━━━━━━━━━━━━━━━━━━━━\n';
        message += `💰 *TOTAL APROX: $${cartTotal}*\n`;
        message += '━━━━━━━━━━━━━━━━━━━━━━━\n';
        message += '⚠️ _Nota: El total final puede variar dependiendo de los tamaños elegidos._ ⚠️\n\n';
        message += '¡Gracias por tu preferencia! 🍕';

        const encodedMessage = encodeURIComponent(message);
        const whatsappLink = `whatsapp://send?phone=522231746268&text=${encodedMessage}`;

        window.location.href = whatsappLink;
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-brand-dark/50 backdrop-blur-sm z-[60]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 z-[70] w-full max-w-md bg-white shadow-2xl flex flex-col"
                    >
                        <div className="bg-brand-dark p-6 text-white flex justify-between items-center shadow-md">
                            <div className="flex items-center gap-3">
                                <ShoppingBag size={24} className="text-brand-orange" />
                                <h3 className="text-2xl font-display font-bold">Tu Orden</h3>
                            </div>
                            <button onClick={() => setIsCartOpen(false)} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {/* Gift Banner Removed */}
                            {/* <CartGiftBanner /> */}

                            {cartItems.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
                                    <ShoppingBag size={64} />
                                    <p className="text-xl font-bold">Tu carrito está vacío</p>
                                    <button
                                        onClick={() => setIsCartOpen(false)}
                                        className="text-brand-orange font-bold hover:underline"
                                    >
                                        Ir al Menú
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="space-y-4">
                                        {cartItems.map((item, index) => (
                                            <motion.div
                                                key={`${item.id}-${index}`}
                                                layout
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="bg-gray-50 rounded-xl p-4 flex gap-4 shadow-sm border border-gray-100"
                                            >
                                                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                                                <div className="flex-1">
                                                    <div className="flex justify-between items-start mb-1">
                                                        <h4 className="font-bold text-brand-dark">{item.name}</h4>
                                                        <button
                                                            onClick={() => removeFromCart(index)}
                                                            className="text-gray-400 hover:text-red-500 transition-colors"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </div>
                                                    <p className="text-brand-orange font-bold text-sm mb-2">{item.price}</p>
                                                    {item.notes && <p className="text-xs text-brand-gray mb-2 italic">"{item.notes}"</p>}

                                                    <div className="flex items-center gap-3">
                                                        <button
                                                            onClick={() => updateQuantity(index, -1)}
                                                            className="w-6 h-6 bg-white rounded flex items-center justify-center shadow text-brand-dark hover:bg-gray-100"
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="font-bold text-sm">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(index, 1)}
                                                            className="w-6 h-6 bg-brand-orange text-white rounded flex items-center justify-center shadow hover:bg-orange-600"
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
                                <div className="mb-4">
                                    <label className="block text-sm font-bold text-gray-500 mb-2">Nombre para el pedido</label>
                                    <input
                                        type="text"
                                        value={customerName}
                                        onChange={(e) => setCustomerName(e.target.value)}
                                        placeholder="Tu nombre"
                                        className="w-full bg-gray-100 rounded-xl px-4 py-3 font-bold text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-orange"
                                    />
                                </div>

                                <div className="flex justify-between items-center mb-6 text-xl font-black text-brand-dark">
                                    <span>Total (Estimado)</span>
                                    <span>${cartTotal}</span>
                                </div>

                                <button
                                    onClick={handleCheckout}
                                    className="w-full bg-[#25D366] text-white py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 hover:bg-[#128C7E] transition-all hover:scale-[1.02] shadow-lg shadow-green-500/30"
                                >
                                    <MessageCircle size={24} />
                                    Ordenar por WhatsApp
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
