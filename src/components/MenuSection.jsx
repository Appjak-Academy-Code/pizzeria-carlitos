import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Grid, List, Plus, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const categories = [
    { id: 'pizzas', name: 'Pizzas' },
    { id: 'snacks', name: 'Snacks' },
    { id: 'bebidas', name: 'Bebidas' },
    { id: 'frappes', name: 'Frappés y Smoothies' },
];


// Configuration Constants
const PIZZA_SIZES = ['Individual', 'Mediana', 'Familiar', 'Extra', 'Jumbo'];
const CRUST_TYPES = [
    { id: 'normal', name: 'Normal', priceModifier: 0 },
    { id: 'salchicha', name: 'Orilla de Salchicha', priceModifier: 0 }, // Prices defined in matrix
    { id: 'queso', name: 'Orilla de Queso', priceModifier: 0 },
];

const PIZZA_PRICING = {
    'normal': { 'Individual': 80, 'Mediana': 130, 'Familiar': 160, 'Extra': 220, 'Jumbo': 270 },
    'salchicha': { 'Individual': 120, 'Mediana': 190, 'Familiar': 220, 'Extra': 300, 'Jumbo': 430 },
    'queso': { 'Individual': 140, 'Mediana': 210, 'Familiar': 260, 'Extra': 360, 'Jumbo': 430 },
};

const menuItems = [
    // Pizzas - All use standard pricing, variants generated dynamically
    { category: 'pizzas', name: 'Hawaiana', description: 'Jamón, queso, piña. ¡Un clásico!', image: '/assets/pizza_generic.png', popular: true },
    { category: 'pizzas', name: 'Mexicana', description: 'Chorizo, frijoles y jalapeño. Sabor auténtico.', image: '/assets/pizza_generic.png' },
    { category: 'pizzas', name: 'Country', description: 'Chorizo, jamón y jalapeño.', image: '/assets/pizza_generic.png' },
    { category: 'pizzas', name: 'Carlitos', description: 'Champiñón, peperoni y jalapeño. La especialidad.', image: '/assets/pizza_generic.png', popular: true },
    { category: 'pizzas', name: 'Vegetariana', description: 'Queso, aguacate, maíz y jalapeño. Fresca y deliciosa.', image: '/assets/pizza_generic.png' },
    { category: 'pizzas', name: 'Carnera', description: 'Salchicha, jamón, queso y peperoni. Para los amantes de la carne.', image: '/assets/pizza_generic.png' },
    { category: 'pizzas', name: 'Europea', description: 'Salchicha y tocino. Sabor intenso.', image: '/assets/pizza_generic.png' },
    { category: 'pizzas', name: 'Italiana', description: 'Salami, mortadela y champiñón.', image: '/assets/pizza_generic.png' },
    { category: 'pizzas', name: 'Peperoni', description: 'Jamón, queso y peperoni. Un favorito irresistible.', image: '/assets/pizza_generic.png', popular: true },

    // Snacks
    {
        category: 'snacks',
        name: 'Alitas',
        description: 'Habanero, BBQ o Búfalo.',
        image: '/assets/snacks_generic.png',
        variants: [
            { size: 'Orden (8pz)', price: 100 },
            { size: '1/2 Kg', price: 130 },
            { size: '1 Kg', price: 220 }
        ]
    },
    { category: 'snacks', name: 'Papas a la Francesa', description: 'Orden de papas fritas crujientes.', price: 60, image: '/assets/snacks_generic.png' },
    { category: 'snacks', name: 'Espagueti', description: 'Orden de espagueti delicioso.', price: 80, image: '/assets/snacks_generic.png' },

    // Bebidas
    { category: 'bebidas', name: 'Refresco', description: 'Pepsi, Mirinda, Manzanita, Agua Mineral.', price: 20, image: '/assets/drinks_generic.png' },
    { category: 'bebidas', name: 'Jarritos', description: 'Jarritos 600ml: Piña, Tutifruti, Tamarindo, Naranja.', price: 18, image: '/assets/drinks_generic.png' },

    // Frappés y Smoothies
    { category: 'frappes', name: 'Frappé', description: 'Delicioso y refrescante. Varios sabores.', price: 65, image: '/assets/frappe_generic.png' },
    { category: 'frappes', name: 'Smoothie', description: 'Batido de fruta natural. Refrescante.', price: 60, image: '/assets/frappe_generic.png' },
];

const MenuImage = ({ src, alt, className }) => {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div className={`relative overflow-hidden ${className}`}>
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-10">
                    <div className="w-8 h-8 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
                </div>
            )}
            <img
                src={src}
                alt={alt}
                className={`w-full h-full object-cover transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                onLoad={() => setIsLoading(false)}
            />
        </div>
    );
};

const MenuSection = ({ viewMode, setViewMode }) => {
    const [activeCategory, setActiveCategory] = useState('pizzas');
    const [selectedImage, setSelectedImage] = useState(null);
    const [selectedSize, setSelectedSize] = useState(null); // Track selected variant/size
    const [selectedCrust, setSelectedCrust] = useState('normal'); // Track selected crust
    const [isImageLoading, setIsImageLoading] = useState(true);
    const { addToCart } = useCart();

    const filteredItems = menuItems.filter(item => item.category === activeCategory);

    // Reset size/crust when opening new item
    const handleItemClick = (item) => {
        setIsImageLoading(true);
        setSelectedImage(item);

        if (item.category === 'pizzas') {
            setSelectedSize('Individual'); // Default size for pizzas
            setSelectedCrust('normal'); // Default crust
        } else if (item.variants) {
            setSelectedSize(item.variants[0]); // Default variant for snacks
            setSelectedCrust(null);
        } else {
            setSelectedSize(null);
            setSelectedCrust(null);
        }
    };

    const calculatePrice = (item, size, crust) => {
        if (item.category === 'pizzas' && size && crust) {
            return PIZZA_PRICING[crust][size] || 0;
        }
        if (item.variants && size) {
            return size.price;
        }
        return item.price;
    };

    const handleAddToCart = (item) => {
        let finalPrice = calculatePrice(item, selectedSize, selectedCrust);
        let finalName = item.name;

        if (item.category === 'pizzas') {
            finalName = `${item.name} (${selectedSize}, ${CRUST_TYPES.find(c => c.id === selectedCrust)?.name})`;
        } else if (item.variants && selectedSize) {
            finalName = `${item.name} (${selectedSize.size})`;
        }

        addToCart({
            name: finalName,
            price: finalPrice,
            image: item.image,
            description: item.description,
            category: item.category
        }, 1);
    };

    // Helper to get display price
    const getDisplayPrice = (item) => {
        if (item.category === 'pizzas') {
            // Display range from cheapest normal to most expensive special crust
            const min = PIZZA_PRICING['normal']['Individual'];
            const max = PIZZA_PRICING['queso']['Jumbo']; // Assuming queso/salchicha jumbo is max
            return `$${min} - $${max}`;
        }
        if (item.variants) {
            const minPrice = Math.min(...item.variants.map(v => v.price));
            const maxPrice = Math.max(...item.variants.map(v => v.price));
            return `$${minPrice} - $${maxPrice}`;
        }
        return `$${item.price}`;
    };

    return (
        <section id="menu" className="py-20 bg-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('/assets/pizza_pattern_dark.png')] bg-repeat"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-10">
                    <h2 className="text-4xl md:text-5xl font-display font-black text-brand-dark mb-4">
                        NUESTRO MENÚ
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto mb-8">
                        Descubre nuestra selección de platillos preparados con los ingredientes más frescos.
                    </p>

                    {/* View Toggle */}
                    <div className="inline-flex bg-gray-100 rounded-full p-1 mb-8">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${viewMode === 'grid'
                                ? 'bg-white text-brand-dark shadow-sm'
                                : 'text-gray-500 hover:text-brand-dark'
                                }`}
                        >
                            <Grid size={18} />
                            Tarjetas
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${viewMode === 'list'
                                ? 'bg-white text-brand-dark shadow-sm'
                                : 'text-gray-500 hover:text-brand-dark'
                                }`}
                        >
                            <List size={18} />
                            Clásica
                        </button>
                    </div>
                </div>

                {viewMode === 'grid' ? (
                    <>
                        {/* Categories (Grid Mode Only) */}
                        <div className="flex flex-wrap justify-center gap-3 mb-12">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveCategory(cat.id)}
                                    className={`px-5 py-2 rounded-full font-bold text-sm md:text-base transition-all whitespace-nowrap ${activeCategory === cat.id
                                        ? 'bg-brand-orange text-white shadow-lg scale-105'
                                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                        }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>

                        {/* Grid View */}
                        <motion.div
                            layout
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            <AnimatePresence mode='popLayout'>
                                {filteredItems.map((item) => (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.3 }}
                                        key={`${item.category}-${item.name}`}
                                        className="group bg-white rounded-3xl p-4 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 flex flex-col cursor-pointer"
                                        onClick={() => handleItemClick(item)}
                                    >
                                        <div className="rounded-2xl mb-4 h-48 shrink-0 overflow-hidden">
                                            <MenuImage
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full transform group-hover:scale-110 transition-transform duration-500"
                                            />
                                            {item.popular && (
                                                <span className="absolute top-3 right-3 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                                                    POPULAR
                                                </span>
                                            )}
                                        </div>
                                        <div className="px-2 flex flex-col flex-grow">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-xl font-bold text-brand-dark leading-tight">{item.name}</h3>
                                                <span className="text-lg font-bold text-brand-orange whitespace-nowrap ml-2">{getDisplayPrice(item)}</span>
                                            </div>
                                            <p className="text-gray-500 text-sm mb-4 line-clamp-3 flex-grow">
                                                {item.description}
                                            </p>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleItemClick(item); // Open modal instead of direct add for consistency
                                                }}
                                                className="w-full py-2 rounded-xl border border-gray-200 font-bold text-sm text-gray-600 hover:bg-brand-dark hover:text-white hover:border-brand-dark transition-colors mt-auto flex items-center justify-center gap-2"
                                            >
                                                <Plus size={16} />
                                                Ver Opciones
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    </>
                ) : (
                    /* List View (Classic) */
                    <div className="max-w-4xl mx-auto space-y-12">
                        {categories.map((cat) => {
                            const catItems = menuItems.filter(item => item.category === cat.id);
                            if (catItems.length === 0) return null;

                            return (
                                <div key={cat.id} className="scroll-mt-24" id={`cat-${cat.id}`}>
                                    <h3 className="text-2xl font-display font-black text-brand-dark mb-6 border-b-2 border-brand-orange/20 pb-2 inline-block">
                                        {cat.name}
                                    </h3>
                                    <div className="grid gap-6">
                                        {catItems.map((item) => (
                                            <div
                                                key={`${item.category}-${item.name}`}
                                                className="flex gap-4 md:gap-6 items-start group cursor-pointer"
                                                onClick={() => handleItemClick(item)}
                                            >
                                                {/* Optional: Small Image in List View */}
                                                <div className="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-xl overflow-hidden bg-gray-100">
                                                    <MenuImage
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                    />
                                                </div>
                                                <div className="flex-grow border-b border-gray-100 pb-6 group-last:border-0">
                                                    <div className="flex justify-between items-baseline mb-1">
                                                        <h4 className="text-lg md:text-xl font-bold text-brand-dark">{item.name}</h4>
                                                        <div className="flex items-center gap-4">
                                                            <span className="text-lg font-bold text-brand-orange">{getDisplayPrice(item)}</span>
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    handleItemClick(item);
                                                                }}
                                                                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-brand-dark hover:bg-brand-orange hover:text-white transition-colors"
                                                            >
                                                                <Plus size={18} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Floating Emojis (Ingredients) */}
                <motion.div
                    animate={{
                        y: [-15, 15, -15],
                        rotate: [0, 10, 0]
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-20 left-10 text-5xl opacity-10 pointer-events-none"
                >
                    🥓
                </motion.div>
                <motion.div
                    animate={{
                        y: [20, -20, 20],
                        rotate: [0, -15, 0]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute top-40 right-20 text-4xl opacity-10 pointer-events-none"
                >
                    🫑
                </motion.div>
                <motion.div
                    animate={{
                        y: [-10, 10, -10],
                        x: [-5, 5, -5]
                    }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute bottom-40 left-1/4 text-4xl opacity-10 pointer-events-none"
                >
                    🧅
                </motion.div>
                <div className="text-center mt-12">
                    <p className="text-gray-500 italic">
                        * Precios sujetos a cambio sin previo aviso. Pregunta por las promociones vigentes.
                    </p>
                </div>
            </div>

            {/* Image Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/90 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-[95vw] max-h-[90vh] w-full md:w-[800px] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
                        >
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors backdrop-blur-md"
                            >
                                <X size={24} />
                            </button>

                            <div className="w-full md:w-1/2 overflow-hidden bg-brand-gray/10 flex items-center justify-center relative min-h-[200px] md:min-h-full">
                                {isImageLoading && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
                                    </div>
                                )}
                                <img
                                    src={selectedImage.image}
                                    alt={selectedImage.name}
                                    className={`w-full h-full object-cover transition-opacity duration-300 ${isImageLoading ? 'opacity-0' : 'opacity-100'}`}
                                    onLoad={() => setIsImageLoading(false)}
                                    onError={(e) => {
                                        setIsImageLoading(false);
                                        e.target.style.display = 'none'; // Hide if fails
                                    }}
                                />
                                {/* Fallback if image hidden/error */}
                                <div className={`absolute inset-0 flex items-center justify-center -z-10 text-9xl opacity-20`}>
                                    🍕
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 p-6 bg-white flex flex-col overflow-y-auto max-h-[50vh] md:max-h-full">
                                <div className="flex justify-between items-start mb-2 md:pr-14">
                                    <h3 className="text-2xl font-display font-black text-brand-dark">
                                        {selectedImage.name}
                                    </h3>
                                    <span className="text-2xl font-bold text-brand-orange">
                                        ${calculatePrice(selectedImage, selectedSize, selectedCrust)}
                                    </span>
                                </div>
                                <p className="text-gray-500 mb-6">
                                    {selectedImage.description}
                                </p>

                                {/* Size Selector (Pizzas) */}
                                {selectedImage.category === 'pizzas' && (
                                    <>
                                        <div className="mb-4">
                                            <h4 className="font-bold text-gray-700 mb-2">Tamaño:</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {PIZZA_SIZES.map((size) => (
                                                    <button
                                                        key={size}
                                                        onClick={() => setSelectedSize(size)}
                                                        className={`px-3 py-2 rounded-lg text-sm font-bold border transition-all ${selectedSize === size
                                                            ? 'bg-brand-orange text-white border-brand-orange shadow-md scale-105'
                                                            : 'bg-white text-gray-600 border-gray-200 hover:border-brand-orange hover:text-brand-orange'
                                                            }`}
                                                    >
                                                        {size}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="mb-6">
                                            <h4 className="font-bold text-gray-700 mb-2">Orilla:</h4>
                                            <div className="flex flex-col gap-2">
                                                {CRUST_TYPES.map((crust) => (
                                                    <button
                                                        key={crust.id}
                                                        onClick={() => setSelectedCrust(crust.id)}
                                                        className={`px-4 py-3 rounded-xl text-left border transition-all flex justify-between items-center ${selectedCrust === crust.id
                                                            ? 'bg-brand-red text-white border-brand-red shadow-md'
                                                            : 'bg-white text-gray-600 border-gray-100 hover:bg-gray-50'
                                                            }`}
                                                    >
                                                        <span className="font-bold text-sm">{crust.name}</span>
                                                        {/* Optional: show (+ $X) next to crust name if desired */}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                )}

                                {/* Helper to show price diff if needed? Nah just update main price */}

                                {/* Size Selector (Snacks/Variants) */}
                                {selectedImage.variants && selectedImage.category !== 'pizzas' && (
                                    <div className="mb-6">
                                        <h4 className="font-bold text-gray-700 mb-2">Selecciona la porción:</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedImage.variants.map((variant) => (
                                                <button
                                                    key={variant.size}
                                                    onClick={() => setSelectedSize(variant)}
                                                    className={`px-3 py-2 rounded-lg text-sm font-bold border transition-all ${selectedSize?.size === variant.size
                                                        ? 'bg-brand-orange text-white border-brand-orange shadow-md scale-105'
                                                        : 'bg-white text-gray-600 border-gray-200 hover:border-brand-orange hover:text-brand-orange'
                                                        }`}
                                                >
                                                    {variant.size}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="mt-auto pt-4">
                                    <button
                                        onClick={() => {
                                            handleAddToCart(selectedImage);
                                            setSelectedImage(null);
                                        }}
                                        className="w-full py-4 rounded-xl bg-brand-red text-white font-bold hover:bg-brand-orange transition-colors flex items-center justify-center gap-2 shadow-lg"
                                    >
                                        <Plus size={20} />
                                        Agregar al pedido
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

// Helper for UI to just calculate price diff? Maybe too complex. Left clear logic above.
const sizePriceDiff = (size, crustId) => {
    // Optional: show (+ $X) next to crust name if desired
    return null;
};

export default MenuSection;
