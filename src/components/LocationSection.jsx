import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Instagram, Facebook, MessageCircle } from 'lucide-react';

const LocationSection = () => {
    const whatsappNumber = '522231746268';
    const whatsappMessage = encodeURIComponent('Hola Pizzería Carlitos, quisiera hacer un pedido 🍕');
    const whatsappLink = `whatsapp://send?phone=${whatsappNumber}&text=${whatsappMessage}`;

    return (
        <section id="location" className="py-20 bg-brand-dark relative overflow-hidden">
            {/* Background pattern if needed, or just clean */}
            <div className="absolute inset-0 opacity-10 bg-[url('/assets/pizza_pattern_dark.png')] bg-repeat"></div>

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
                <div>
                    <h2 className="text-4xl md:text-5xl font-display font-black text-brand-dark mb-8">
                        VISÍTANOS
                    </h2>

                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-brand-dark mb-2">Ubicación</h3>
                                <p className="text-gray-600">
                                    Calle Francisco I Madero entre 10 y 12 sur,<br />
                                    Barrio El Eccehomo, Tepeaca Pue.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-brand-yellow/10 p-3 rounded-full text-brand-yellow">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-brand-dark mb-2">Horario</h3>
                                <p className="text-gray-600">
                                    Lunes - Domingo<br />
                                    12:00 PM - 10:00 PM
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-brand-dark/10 p-3 rounded-full text-brand-dark">
                                <MessageCircle size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-brand-dark mb-2">Contacto</h3>

                                <div className="flex flex-col gap-3 items-start">
                                    <a
                                        href={whatsappLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#128C7E] transition-all hover:scale-105 shadow-lg shadow-green-500/20"
                                    >
                                        <MessageCircle size={20} />
                                        Pedir por WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500 relative group">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15096.38138988012!2d-97.90906230000001!3d18.9620023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cfbf7cb3562a1b%3A0xe54e601550972e09!2sTepeaca%2C%20Pue.!5e0!3m2!1sen!2smx!4v1701630000000!5m2!1sen!2smx"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Ubicación Pizzería Carlitos"
                        className="pointer-events-none"
                    ></iframe>
                    <a
                        href="https://goo.gl/maps/placeholder"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center"
                        aria-label="Abrir ubicación en Google Maps"
                    >
                        <span className="opacity-0 group-hover:opacity-100 bg-white text-brand-dark px-4 py-2 rounded-full font-bold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                            Ver en Google Maps 🗺️
                        </span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default LocationSection;
