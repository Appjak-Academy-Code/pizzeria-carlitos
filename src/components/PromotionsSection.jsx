import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Share2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const promotions = [
    {
        id: 'charola-navidena',
        name: 'Charola Navideña',
        description: 'California maki + Sake maki + Sae crunch + Niku crunch + Ichigo maki + Kushiagues + Refresco 2.5L',
        price: 600,
        image: '/assets/promociones/charola_navidena.jpeg',
        validUntil: 'Válido hasta el 31 de Diciembre',
        badge: 'NAVIDAD',
        items: [
            { name: 'California Maki', quantity: 1 },
            { name: 'Sake Maki', quantity: 1 },
            { name: 'Sae Crunch', quantity: 1 },
            { name: 'Niku Crunch', quantity: 1 },
            { name: 'Ichigo Maki', quantity: 1 },
            { name: 'Kushiagues de Queso', quantity: 5 },
            { name: 'Kushiagues Banana', quantity: 5 },
            { name: 'Refresco 2.5 Litros', quantity: 1 }
        ],
        note: 'Incluye aderezos'
    },
    {
        id: 'yakimeshi-kilo',
        name: 'Yakimeshi Mixto por Kilo',
        description: 'Lleva tu Yakimeshi Mixto favorito por medio kilo o kilo completo',
        price: null,
        image: '/assets/promociones/yakimeshi_kilo.jpeg',
        validUntil: 'Disponible siempre',
        badge: 'POR KILO',
        items: [
            { name: 'Medio Kilo', price: '$110' },
            { name: 'Kilo Completo', price: '$200' }
        ],
        note: 'Zanahoria, Calabaza, Cebolla, Arrachera, Pollo, Camarón, Arroz',
        priceOptions: [
            { label: 'Medio Kilo', price: 110 },
            { label: 'Kilo Completo', price: 200 }
        ]
    },
    {
        id: 'teppanyaki-kilo',
        name: 'Teppanyaki por Kilo',
        description: 'Delicioso Teppanyaki preparado al momento, disponible por medio kilo o kilo',
        price: null,
        image: '/assets/promociones/teppanyaki_kilo.jpeg',
        validUntil: 'Disponible siempre',
        badge: 'POR KILO',
        items: [
            { name: 'Medio Kilo', price: '$100' },
            { name: 'Kilo Completo', price: '$180' }
        ],
        priceOptions: [
            { label: 'Medio Kilo', price: 100 },
            { label: 'Kilo Completo', price: 180 }
        ]
    },
    {
        id: 'udon-kilo',
        name: 'Udon Sencillo por Kilo',
        description: 'Pasta Udon con verduras a la plancha y salsa de anguila, por medio kilo o kilo',
        price: null,
        image: '/assets/promociones/udon_kilo.jpeg',
        validUntil: 'Disponible siempre',
        badge: 'POR KILO',
        items: [
            { name: 'Medio Kilo', price: '$110' },
            { name: 'Kilo Completo', price: '$200' }
        ],
        priceOptions: [
            { label: 'Medio Kilo', price: 110 },
            { label: 'Kilo Completo', price: 200 }
        ]
    },
    {
        id: 'tempura-regalo',
        name: 'Regalo Especial',
        description: 'Tempura Helado GRATIS en compras mayores a $300',
        price: null,
        image: '/assets/promociones/tempura_promo.png',
        validUntil: 'Promoción permanente',
        badge: '🎁 REGALO',
        isInfoOnly: true, // No add to cart button
        items: [
            { name: 'Compra mínima', price: '$300' },
            { name: 'Regalo', price: 'Tempura Helado' }
        ],
        note: 'El tempura helado se agregará automáticamente a tu pedido al alcanzar $300'
    }
];

const PromotionsSection = () => {
    const [selectedPromo, setSelectedPromo] = useState(null);
    const [selectedPriceOption, setSelectedPriceOption] = useState(null);
    const { addToCart } = useCart();

    // Reset price option when promo changes
    useEffect(() => {
        if (selectedPromo?.priceOptions) {
            setSelectedPriceOption(selectedPromo.priceOptions[0]);
        } else {
            setSelectedPriceOption(null);
        }
    }, [selectedPromo]);

    const handleAddToCart = (promo) => {
        if (promo.isInfoOnly) return;

        let itemToAdd = {
            name: promo.name,
            price: promo.price || 0,
            image: promo.image,
            description: promo.description,
            category: 'promociones'
        };

        // Handle variable pricing
        if (promo.priceOptions && selectedPriceOption) {
            itemToAdd.name = `${promo.name} (${selectedPriceOption.label})`;
            itemToAdd.price = selectedPriceOption.price;
        } else if (promo.priceOptions && !selectedPriceOption) {
            // Default to first option if not selected (shouldn't happen due to useEffect)
            const defaultOption = promo.priceOptions[0];
            itemToAdd.name = `${promo.name} (${defaultOption.label})`;
            itemToAdd.price = defaultOption.price;
        }

        addToCart(itemToAdd, 1);
    };

    const handleShareWhatsApp = (promo) => {
        let priceText = '';
        if (promo.price) {
            priceText = `💰 $${promo.price}`;
        } else if (promo.priceOptions) {
            priceText = `💰 Desde $${promo.priceOptions[0].price}`;
        }

        const message = `🍣 *${promo.name}* - Nami Neko Sushi\n\n${promo.description}\n${priceText}\n📅 ${promo.validUntil}\n\n¡Ordena ahora! 👇\nhttps://nami-neko.web.app`;
        const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(message)}`;
        window.location.href = whatsappUrl;
    };

    return (
        <section className="py-16 bg-gradient-to-br from-sushi-rice via-white to-sushi-green/5 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute inset-0 bg-[url('/assets/pattern.png')] opacity-5 pointer-events-none"></div>

            <motion.div
                animate={{
                    y: [-20, 20, -20],
                    rotate: [0, 5, 0]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 text-6xl opacity-10 pointer-events-none filter blur-sm"
            >
                🎉
            </motion.div>
            <motion.div
                animate={{
                    y: [15, -15, 15],
                    rotate: [0, -5, 0]
                }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 left-10 text-5xl opacity-10 pointer-events-none filter blur-sm"
            >
                🎊
            </motion.div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block"
                    >
                        <span className="inline-block bg-gradient-to-r from-sushi-orange to-red-500 text-white px-6 py-2 rounded-full text-sm font-bold mb-4 shadow-lg shadow-sushi-orange/30">
                            ✨ PROMOCIONES DEL MES
                        </span>
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-display font-black text-sushi-dark mb-4 drop-shadow-sm">
                        Ofertas Especiales
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto font-medium">
                        Aprovecha nuestras promociones exclusivas y disfruta más por menos
                    </p>
                </div>

                {/* Carousel Container */}
                <div className="relative max-w-7xl mx-auto">
                    {/* Navigation Buttons */}
                    <button
                        className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white p-2 md:p-4 rounded-full shadow-lg md:shadow-xl transition-all hover:scale-110 flex items-center justify-center backdrop-blur-sm border border-gray-100 cursor-pointer"
                        aria-label="Anterior"
                    >
                        <ChevronLeft className="text-sushi-dark w-5 h-5 md:w-6 md:h-6" />
                    </button>
                    <button
                        className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white p-2 md:p-4 rounded-full shadow-lg md:shadow-xl transition-all hover:scale-110 flex items-center justify-center backdrop-blur-sm border border-gray-100 cursor-pointer"
                        aria-label="Siguiente"
                    >
                        <ChevronRight className="text-sushi-dark w-5 h-5 md:w-6 md:h-6" />
                    </button>

                    {/* Swiper Carousel */}
                    <div className="py-8 -my-8">
                        <Swiper
                            modules={[Autoplay, Navigation, Pagination]}
                            spaceBetween={24}
                            slidesPerView={1}
                            loop={true}
                            autoplay={{
                                delay: 5000,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: true
                            }}
                            navigation={{
                                prevEl: '.swiper-button-prev-custom',
                                nextEl: '.swiper-button-next-custom',
                            }}
                            pagination={{
                                clickable: true,
                                dynamicBullets: true,
                            }}
                            breakpoints={{
                                640: {
                                    slidesPerView: 2,
                                },
                                1024: {
                                    slidesPerView: 3,
                                },
                            }}
                            className="w-full pb-12 px-4"
                        >
                            {promotions.map((promo, index) => (
                                <SwiperSlide key={`${promo.id}-${index}`} className="h-auto">
                                    <motion.div
                                        className="h-full cursor-pointer perspective-1000"
                                        onClick={() => setSelectedPromo(promo)}
                                        whileHover={{ scale: 1.02, y: -5 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                    >
                                        <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group h-full flex flex-col border border-gray-100">
                                            {/* Image Container */}
                                            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
                                                <img
                                                    src={promo.image}
                                                    alt={promo.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                />
                                                {/* Badge */}
                                                {promo.badge && (
                                                    <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-sushi-orange to-red-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg shadow-red-500/30 transform group-hover:scale-110 transition-transform">
                                                        {promo.badge}
                                                    </div>
                                                )}

                                                {/* Price Overlay on Card */}
                                                <div className="absolute bottom-4 left-4 z-20 text-white">
                                                    {promo.price ? (
                                                        <div className="flex flex-col">
                                                            <span className="text-xs font-bold opacity-90">Precio Especial</span>
                                                            <span className="text-3xl font-black drop-shadow-md">${promo.price}</span>
                                                        </div>
                                                    ) : promo.priceOptions ? (
                                                        <div className="flex flex-col">
                                                            <span className="text-xs font-bold opacity-90">Desde</span>
                                                            <span className="text-3xl font-black drop-shadow-md">${promo.priceOptions[0].price}</span>
                                                        </div>
                                                    ) : null}
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="p-6 flex flex-col flex-grow bg-white relative">
                                                <h3 className="text-2xl font-display font-black text-sushi-dark mb-2 leading-tight group-hover:text-sushi-orange transition-colors">
                                                    {promo.name}
                                                </h3>
                                                <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
                                                    {promo.description}
                                                </p>

                                                <div className="flex items-center gap-2 text-xs text-gray-400 mb-4 bg-gray-50 p-2 rounded-lg">
                                                    <span>📅</span>
                                                    <span>{promo.validUntil}</span>
                                                </div>

                                                {/* Action Buttons */}
                                                <div className="flex gap-2 mt-auto">
                                                    {!promo.isInfoOnly ? (
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                if (promo.priceOptions) {
                                                                    setSelectedPromo(promo);
                                                                } else {
                                                                    handleAddToCart(promo);
                                                                }
                                                            }}
                                                            className="flex-1 bg-sushi-dark hover:bg-sushi-orange text-white py-3 rounded-xl font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group/btn"
                                                        >
                                                            <Plus size={18} className="group-hover/btn:rotate-90 transition-transform" />
                                                            {promo.priceOptions ? 'Ver Opciones' : 'Agregar'}
                                                        </button>
                                                    ) : (
                                                        <button
                                                            className="flex-1 bg-gray-100 text-gray-500 py-3 rounded-xl font-bold cursor-default flex items-center justify-center gap-2"
                                                        >
                                                            Ver detalles
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleShareWhatsApp(promo);
                                                        }}
                                                        className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-1"
                                                        aria-label="Compartir en WhatsApp"
                                                    >
                                                        <Share2 size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedPromo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedPromo(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
                        >
                            <button
                                onClick={() => setSelectedPromo(null)}
                                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors backdrop-blur-md"
                            >
                                <X size={24} />
                            </button>

                            {/* Image Section */}
                            <div className="relative w-full md:w-1/2 bg-gray-100">
                                <img
                                    src={selectedPromo.image}
                                    alt={selectedPromo.name}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent md:hidden" />
                                {selectedPromo.badge && (
                                    <div className="absolute top-4 left-4 bg-gradient-to-r from-sushi-orange to-red-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                                        {selectedPromo.badge}
                                    </div>
                                )}
                            </div>

                            {/* Details Section */}
                            <div className="flex-1 p-6 md:p-8 flex flex-col overflow-y-auto">
                                <h3 className="text-3xl md:text-4xl font-display font-black text-sushi-dark mb-3 leading-tight">
                                    {selectedPromo.name}
                                </h3>
                                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                                    {selectedPromo.description}
                                </p>

                                {/* Price Options Selector */}
                                {selectedPromo.priceOptions && !selectedPromo.isInfoOnly && (
                                    <div className="mb-6 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                        <h4 className="font-bold text-sushi-dark mb-3 flex items-center gap-2">
                                            <span className="w-6 h-6 rounded-full bg-sushi-orange text-white flex items-center justify-center text-xs">1</span>
                                            Elige una opción:
                                        </h4>
                                        <div className="space-y-2">
                                            {selectedPromo.priceOptions.map((option, idx) => (
                                                <label
                                                    key={idx}
                                                    className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${selectedPriceOption?.label === option.label
                                                        ? 'border-sushi-orange bg-white shadow-md'
                                                        : 'border-transparent bg-white hover:bg-gray-100'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedPriceOption?.label === option.label
                                                            ? 'border-sushi-orange'
                                                            : 'border-gray-300'
                                                            }`}>
                                                            {selectedPriceOption?.label === option.label && (
                                                                <div className="w-2.5 h-2.5 rounded-full bg-sushi-orange" />
                                                            )}
                                                        </div>
                                                        <span className="font-medium text-sushi-dark">{option.label}</span>
                                                    </div>
                                                    <span className="font-bold text-sushi-orange text-lg">${option.price}</span>
                                                    <input
                                                        type="radio"
                                                        name="priceOption"
                                                        className="hidden"
                                                        checked={selectedPriceOption?.label === option.label}
                                                        onChange={() => setSelectedPriceOption(option)}
                                                    />
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Items Included List */}
                                <div className="mb-6">
                                    <h4 className="font-bold text-sushi-dark mb-3 flex items-center gap-2">
                                        <span className="w-6 h-6 rounded-full bg-sushi-dark text-white flex items-center justify-center text-xs">
                                            {selectedPromo.priceOptions && !selectedPromo.isInfoOnly ? '2' : 'ℹ️'}
                                        </span>
                                        {selectedPromo.priceOptions ? 'Detalles:' : 'Incluye:'}
                                    </h4>
                                    <ul className="space-y-3 bg-gray-50 p-4 rounded-2xl">
                                        {selectedPromo.items.map((item, index) => (
                                            <li key={index} className="flex items-center gap-3 text-gray-700">
                                                {item.quantity ? (
                                                    <span className="w-6 h-6 bg-sushi-green/20 text-sushi-dark rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                                                        {item.quantity}
                                                    </span>
                                                ) : (
                                                    <span className="w-6 h-6 bg-sushi-orange/20 text-sushi-orange rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                                                        ✓
                                                    </span>
                                                )}
                                                <span className="flex-1">{item.name}</span>
                                                {item.price && <span className="font-bold text-sushi-orange">{item.price}</span>}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {selectedPromo.note && (
                                    <p className="text-sm text-gray-500 italic mb-6 bg-yellow-50 p-3 rounded-lg border border-yellow-100 flex items-start gap-2">
                                        <span>💡</span>
                                        {selectedPromo.note}
                                    </p>
                                )}

                                <div className="mt-auto pt-6 border-t border-gray-100">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex flex-col">
                                            <span className="text-sm text-gray-400 font-medium">Precio Total</span>
                                            {selectedPromo.price ? (
                                                <span className="text-5xl font-black text-sushi-orange tracking-tight">
                                                    ${selectedPromo.price}
                                                </span>
                                            ) : selectedPriceOption ? (
                                                <span className="text-5xl font-black text-sushi-orange tracking-tight">
                                                    ${selectedPriceOption.price}
                                                </span>
                                            ) : (
                                                <span className="text-2xl font-bold text-sushi-orange">
                                                    Gratis con tu compra
                                                </span>
                                            )}
                                        </div>
                                        <div className="text-right">
                                            <span className="block text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Vigencia</span>
                                            <span className="text-sm font-medium text-sushi-dark bg-gray-100 px-3 py-1 rounded-full">
                                                {selectedPromo.validUntil}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-4">
                                        {!selectedPromo.isInfoOnly && (
                                            <button
                                                onClick={() => {
                                                    handleAddToCart(selectedPromo);
                                                    setSelectedPromo(null);
                                                }}
                                                className="flex-1 bg-sushi-dark hover:bg-sushi-orange text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3 group"
                                            >
                                                <Plus size={24} className="group-hover:rotate-90 transition-transform" />
                                                Agregar al carrito
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleShareWhatsApp(selectedPromo)}
                                            className={`bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-3 ${selectedPromo.isInfoOnly ? 'flex-1 justify-center' : ''}`}
                                        >
                                            <Share2 size={24} />
                                            {selectedPromo.isInfoOnly ? 'Compartir Promoción' : 'WhatsApp'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default PromotionsSection;
