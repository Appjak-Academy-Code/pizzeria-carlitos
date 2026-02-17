import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, MapPin, Phone, Instagram, Facebook, MessageCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

import brandLogo from '../assets/pizzeria_carlitos_logo.jpg';

const Layout = ({ children }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isHoveringCTA, setIsHoveringCTA] = useState(false);
    const { cartCount, setIsCartOpen } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Menú', href: '#menu' },
        { name: 'Ubicación', href: '#location' },
    ];

    const whatsappNumber = '522231746268';
    const whatsappMessage = encodeURIComponent('Hola Pizzería Carlitos, quisiera hacer un pedido 🍕');
    const whatsappLink = `whatsapp://send?phone=${whatsappNumber}&text=${whatsappMessage}`;

    return (
        <div className="min-h-screen flex flex-col overflow-x-hidden bg-brand-dark">
            <nav
                className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-dark/95 backdrop-blur-md shadow-lg py-2 border-b border-brand-gray' : 'bg-transparent py-4'
                    }`}
            >
                <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
                    <a href="#" className="block hover:scale-105 transition-transform">
                        <img
                            src={brandLogo}
                            alt="Pizzería Carlitos"
                            className="h-12 md:h-16 w-auto object-contain rounded-lg shadow-sm"
                        />
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-white font-bold text-xl hover:text-brand-yellow transition-colors font-display tracking-wide"
                            >
                                {link.name}
                            </a>
                        ))}

                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative p-2 text-white hover:text-brand-yellow transition-colors"
                        >
                            <ShoppingBag size={24} />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-brand-red text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={() => setIsHoveringCTA(true)}
                            onMouseLeave={() => setIsHoveringCTA(false)}
                            className={`px-8 py-3 rounded-full font-bold text-lg transition-all shadow-lg flex items-center gap-2 ${isHoveringCTA
                                ? 'bg-brand-orange text-white hover:shadow-orange-500/30 scale-105'
                                : 'bg-brand-red text-white hover:shadow-red-500/30'
                                }`}
                        >
                            <AnimatePresence mode='wait'>
                                {isHoveringCTA ? (
                                    <motion.span
                                        key="whatsapp"
                                        initial={{ y: 10, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -10, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="flex items-center gap-2"
                                    >
                                        <MessageCircle size={20} />
                                        Ordena Ya!
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="pedir"
                                        initial={{ y: 10, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -10, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        Pedir Ahora
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-2 sm:gap-4">
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative p-1.5 sm:p-2 text-white"
                        >
                            <ShoppingBag size={20} className="sm:w-6 sm:h-6" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-brand-red text-white text-xs font-bold w-4 h-5 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[10px] sm:text-xs">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <button
                            className="text-white p-1"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <Menu size={24} className="sm:w-7 sm:h-7" />
                        </button>
                    </div>
                </div>

                {/* Mobile Nav */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-brand-gray border-t border-brand-dark absolute w-full shadow-xl"
                        >
                            <div className="flex flex-col p-6 space-y-6">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        className="text-2xl font-bold text-white font-display"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </a>
                                ))}
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-brand-red text-white px-6 py-3 rounded-full font-bold text-lg text-center flex items-center justify-center gap-2"
                                >
                                    <MessageCircle size={24} />
                                    Pedir por Whats
                                </a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            <main className="flex-grow pt-24">
                {children}
            </main>

            <footer className="bg-black text-white py-12 border-t border-brand-gray">
                <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8 text-center md:text-left">
                    <div>
                        <div className="mb-6 flex justify-center md:justify-start">
                            <img
                                src={brandLogo}
                                alt="Pizzería Carlitos"
                                className="h-16 w-auto object-contain rounded-lg"
                            />
                        </div>
                        <p className="text-gray-400 max-w-xs mx-auto md:mx-0">
                            Calidad, sabor y tradición en cada rebanada. ¡Las mejores pizzas de Tepeaca!
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 font-display text-brand-orange">Contacto</h4>
                        <div className="space-y-2 text-gray-400">
                            <p className="flex items-center gap-2 justify-center md:justify-start"><MapPin size={18} className="text-brand-red" /> Calle Francisco I Madero entre 10 y 12 sur, Barrio El Eccehomo, Tepeaca Pue.</p>
                            <p className="flex items-center gap-2 justify-center md:justify-start"><Phone size={18} className="text-brand-red" /> 223 174 6268 / 223 174 6254</p>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4 font-display text-brand-orange">Síguenos</h4>
                        <div className="flex space-x-4 justify-center md:justify-start">
                            {/* <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-brand-yellow transition-colors"><Instagram /></a> */}
                            {/* <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-brand-yellow transition-colors"><Facebook /></a> */}
                        </div>
                    </div>
                </div>
                <div className="container mx-auto px-6 mt-12 pt-8 border-t border-brand-gray text-center text-gray-500 text-sm">
                    © {new Date().getFullYear()} Pizzería Carlitos. Todos los derechos reservados.
                </div>
            </footer>
        </div>
    );
};

export default Layout;
