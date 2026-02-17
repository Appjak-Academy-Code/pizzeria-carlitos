import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Users, MessageCircle, Minus, Plus } from 'lucide-react';

const ReservationModal = ({ isOpen, onClose }) => {
    const [people, setPeople] = useState(2);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [name, setName] = useState('');

    const handleIncrement = () => setPeople(prev => prev + 1);
    const handleDecrement = () => setPeople(prev => (prev > 1 ? prev - 1 : 1));

    const handleReserve = () => {
        if (!date || !time || !name) {
            alert('Por favor completa todos los campos');
            return;
        }

        const formattedDate = new Date(date).toLocaleDateString('es-MX', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        const message = `🍕 *RESERVACIÓN PIZZERÍA CARLITOS*\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
            `👤 *Nombre*\n` +
            `   ${name}\n\n` +
            `👥 *Número de Personas*\n` +
            `   ${people} ${people === 1 ? 'persona' : 'personas'}\n\n` +
            `📅 *Fecha*\n` +
            `   ${formattedDate}\n\n` +
            `⏰ *Hora*\n` +
            `   ${time}\n\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━\n` +
            `¡Esperamos verte pronto! ✨`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappLink = `whatsapp://send?phone=522231746268&text=${encodedMessage}`;

        window.location.href = whatsappLink;
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-brand-dark/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed z-[70] bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    >
                        <div className="bg-brand-dark p-6 text-white flex justify-between items-center bg-[url('/assets/pizza_pattern_dark.png')] bg-cover">
                            <h3 className="text-2xl font-display font-bold">Reservar Mesa</h3>
                            <button onClick={onClose} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Name */}
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-2">Tu Nombre</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Ej. Juan Pérez"
                                    className="w-full bg-gray-100 rounded-xl px-4 py-3 font-bold text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-orange"
                                />
                            </div>

                            {/* People Counter */}
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-2">Personas</label>
                                <div className="flex items-center justify-between bg-gray-100 rounded-xl p-2">
                                    <button
                                        onClick={handleDecrement}
                                        className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-brand-dark shadow-sm hover:scale-105 transition-transform"
                                    >
                                        <Minus size={20} />
                                    </button>
                                    <div className="flex items-center gap-2 font-black text-2xl text-brand-dark">
                                        <Users size={24} className="text-brand-orange" />
                                        <span>{people}</span>
                                    </div>
                                    <button
                                        onClick={handleIncrement}
                                        className="w-10 h-10 bg-brand-orange text-white rounded-lg flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
                                    >
                                        <Plus size={20} />
                                    </button>
                                </div>
                            </div>

                            {/* Date & Time */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-500 mb-2">Fecha</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="date"
                                            value={date}
                                            onChange={(e) => setDate(e.target.value)}
                                            className="w-full bg-gray-100 rounded-xl pl-10 pr-4 py-3 font-bold text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-orange"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-500 mb-2">Hora</label>
                                    <div className="relative">
                                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="time"
                                            value={time}
                                            onChange={(e) => setTime(e.target.value)}
                                            className="w-full bg-gray-100 rounded-xl pl-10 pr-4 py-3 font-bold text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-orange"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleReserve}
                                className="w-full bg-[#25D366] text-white py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 hover:bg-[#128C7E] transition-all hover:scale-[1.02] shadow-lg shadow-green-500/30"
                            >
                                <MessageCircle size={24} />
                                Confirmar por WhatsApp
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ReservationModal;
