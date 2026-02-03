import React, { useState } from 'react';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';

const Hero = () => {
    const [activeTab, setActiveTab] = useState('buy');
    const navigate = useNavigate();

    return (
        <div className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center">
            {/* Фоновое изображение */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                    alt="Phuket Luxury Real Estate"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40" /> {/* Затемнение */}
            </div>

            {/* Контейнер контента */}
            <div className="relative z-10 container mx-auto px-4 md:px-6 flex flex-col items-center">

                {/* Главный заголовок */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-10"
                >
                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 shadow-sm">
                        Discover Premium Living in Phuket
                    </h1>
                    <p className="text-white/90 text-lg md:text-xl font-light max-w-2xl mx-auto">
                        Curated villas, condominiums, and land for sale and rent.
                    </p>
                </motion.div>

                {/* Модуль поиска */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="bg-white rounded-lg shadow-xl overflow-hidden w-full max-w-4xl"
                >
                    {/* Вкладки */}
                    <div className="flex border-b border-gray-100">
                        <button
                            onClick={() => setActiveTab('buy')}
                            className={`flex-1 py-4 text-center font-medium transition-colors ${activeTab === 'buy'
                                ? 'bg-white text-primary border-b-2 border-primary'
                                : 'bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-primary'
                                }`}
                        >
                            Buy
                        </button>
                        <button
                            onClick={() => setActiveTab('rent')}
                            className={`flex-1 py-4 text-center font-medium transition-colors ${activeTab === 'rent'
                                ? 'bg-white text-primary border-b-2 border-primary'
                                : 'bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-primary'
                                }`}
                        >
                            Rent
                        </button>
                    </div>

                    {/* Форма фильтров */}
                    <div className="p-6 md:p-8">
                        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${activeTab === 'rent' ? '5' : '4'} gap-4`}>

                            {/* Тип недвижимости */}
                            <div className="relative">
                                <label className="block text-xs uppercase text-gray-400 font-bold tracking-wider mb-1">
                                    Type
                                </label>
                                <div className="flex items-center border border-gray-200 rounded-md p-2">
                                    <Home size={18} className="text-gray-400 mr-2" />
                                    <select className="w-full bg-transparent outline-none text-sm text-gray-700">
                                        <option value="">Any Type</option>
                                        <option value="villa">Villa</option>
                                        <option value="condo">Condominium</option>
                                        <option value="land">Land</option>
                                    </select>
                                </div>
                            </div>

                            {/* Местоположение */}
                            <div className="relative">
                                <label className="block text-xs uppercase text-gray-400 font-bold tracking-wider mb-1">
                                    Location
                                </label>
                                <div className="flex items-center border border-gray-200 rounded-md p-2">
                                    <MapPin size={18} className="text-gray-400 mr-2" />
                                    <select className="w-full bg-transparent outline-none text-sm text-gray-700">
                                        <option value="">Any Area</option>
                                        <option value="bangtao">Bang Tao</option>
                                        <option value="kamala">Kamala</option>
                                        <option value="rawai">Rawai</option>
                                        <option value="patong">Patong</option>
                                    </select>
                                </div>
                            </div>

                            {/* Диапазон цен */}
                            <div className="relative">
                                <label className="block text-xs uppercase text-gray-400 font-bold tracking-wider mb-1">
                                    Price
                                </label>
                                <div className="flex items-center border border-gray-200 rounded-md p-2">
                                    <DollarSign size={18} className="text-gray-400 mr-2" />
                                    <select className="w-full bg-transparent outline-none text-sm text-gray-700">
                                        <option value="">Any Price</option>
                                        <option value="low">Low</option>
                                        <option value="mid">Medium</option>
                                        <option value="high">High</option>
                                    </select>
                                </div>
                            </div>

                            {/* Срок аренды (отображается только для аренды) */}
                            {activeTab === 'rent' && (
                                <div className="relative">
                                    <label className="block text-xs uppercase text-gray-400 font-bold tracking-wider mb-1">
                                        Duration
                                    </label>
                                    <div className="flex items-center border border-gray-200 rounded-md p-2">
                                        <select className="w-full bg-transparent outline-none text-sm text-gray-700">
                                            <option value="">Any Duration</option>
                                            <option value="daily">Daily</option>
                                            <option value="monthly">Monthly</option>
                                            <option value="yearly">Yearly</option>
                                        </select>
                                    </div>
                                </div>
                            )}

                            {/* Кнопка поиска */}
                            <div className={`flex items-end ${activeTab === 'buy' ? 'md:col-span-1' : 'md:col-span-4 lg:col-span-1'}`}>
                                <button
                                    onClick={() => {
                                        trackEvent('search', { search_term: activeTab });
                                        navigate(`/catalog?mode=${activeTab}`);
                                    }}
                                    className="w-full bg-primary text-white py-3 rounded-md font-medium hover:bg-black transition-colors flex items-center justify-center"
                                >
                                    <Search size={18} className="mr-2" />
                                    Find {activeTab === 'buy' ? 'Properties' : 'Rentals'}
                                </button>
                            </div>

                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
