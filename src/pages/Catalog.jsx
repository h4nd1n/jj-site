import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { PROPERTIES } from '../data/properties';
import { Filter, Search } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

const Catalog = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    // Начальное состояние из URL
    const initialMode = searchParams.get('mode') || 'buy';
    const initialType = searchParams.get('type') || '';
    const initialPrice = searchParams.get('price') || '';
    const initialDuration = searchParams.get('duration') || '';

    const [filters, setFilters] = useState({
        mode: initialMode,
        type: initialType,
        price: initialPrice,
        duration: initialDuration,
    });

    // Обновление фильтров при изменении URL (например, навигация из футера)
    useEffect(() => {
        setFilters({
            mode: searchParams.get('mode') || 'buy',
            type: searchParams.get('type') || '',
            price: searchParams.get('price') || '',
            duration: searchParams.get('duration') || '',
        });

        // Отслеживание просмотра каталога
        trackEvent('view_item_list', {
            item_list_name: 'catalog',
            item_list_id: searchParams.toString()
        });
    }, [searchParams]);

    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);

        // Обновление URL
        // Удаление пустых ключей для чистоты URL
        const params = {};
        if (newFilters.mode) params.mode = newFilters.mode;
        if (newFilters.type) params.type = newFilters.type;
        if (newFilters.price) params.price = newFilters.price;
        if (newFilters.duration && newFilters.mode === 'rent') params.duration = newFilters.duration;

        setSearchParams(params);
    };

    // Логика фильтрации
    const filteredProperties = useMemo(() => {
        return PROPERTIES.filter(p => {
            // Режим (Покупка/Аренда) - Точное совпадение, хотя наши данные используют 'sale' вместо 'buy'
            const modeMatch = filters.mode === 'buy' ? p.type === 'sale' : p.type === 'rent';
            if (!modeMatch) return false;

            // Тип (Вилла/Кондо/Земля) - Регистронезависимое совпадение
            if (filters.type && p.propertyType.toLowerCase() !== filters.type.toLowerCase()) return false;

            // Цена - Упрощённая логика для тестовых данных
            // Низкая: < 10М (Продажа) или < 50к (Аренда)
            // Средняя: 10М-30М (Продажа) или 50к-150к (Аренда)
            // Высокая: > 30М (Продажа) или > 150к (Аренда)
            if (filters.price) {
                if (filters.mode === 'buy') {
                    if (filters.price === 'low' && p.price >= 10000000) return false;
                    if (filters.price === 'mid' && (p.price < 10000000 || p.price > 30000000)) return false;
                    if (filters.price === 'high' && p.price <= 30000000) return false;
                } else {
                    if (filters.price === 'low' && p.price >= 50000) return false;
                    if (filters.price === 'mid' && (p.price < 50000 || p.price > 150000)) return false;
                    if (filters.price === 'high' && p.price <= 150000) return false;
                }
            }

            // Срок (Логика только для аренды - имитация, так как наши данные пока не хранят доступность сроков)
            // Пока предполагаем, что все объекты аренды доступны на все сроки, если не указано иное.
            if (filters.mode === 'rent' && filters.duration) {
                // В реальном приложении проверяйте p.availableDurations.includes(filters.duration)
                return true;
            }

            return true;
        });
    }, [filters]);

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            {/* Заголовок */}
            <div className="bg-primary text-white py-12">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">
                        {filters.mode === 'buy' ? 'Properties for Sale' : 'Properties for Rent'}
                    </h1>
                    <p className="text-gray-400">
                        {filteredProperties.length} properties found
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-8">
                <div className="bg-white rounded-lg shadow-xl p-6 mb-8">
                    {/* Элементы управления фильтрами */}
                    <div className="flex flex-wrap gap-4 items-center">

                        {/* Переключатель режима */}
                        <div className="flex bg-gray-100 rounded-md p-1">
                            <button
                                onClick={() => handleFilterChange('mode', 'buy')}
                                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${filters.mode === 'buy' ? 'bg-white shadow text-primary' : 'text-gray-500'}`}
                            >
                                Buy
                            </button>
                            <button
                                onClick={() => handleFilterChange('mode', 'rent')}
                                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${filters.mode === 'rent' ? 'bg-white shadow text-primary' : 'text-gray-500'}`}
                            >
                                Rent
                            </button>
                        </div>

                        {/* Фильтр по типу */}
                        <select
                            value={filters.type}
                            onChange={(e) => handleFilterChange('type', e.target.value)}
                            className="bg-gray-50 border border-gray-200 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        >
                            <option value="">All Types</option>
                            <option value="villa">Villa</option>
                            <option value="condo">Condo</option>
                            <option value="land">Land</option>
                        </select>

                        {/* Фильтр по цене */}
                        <select
                            value={filters.price}
                            onChange={(e) => handleFilterChange('price', e.target.value)}
                            className="bg-gray-50 border border-gray-200 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        >
                            <option value="">Any Price</option>
                            <option value="low">Low</option>
                            <option value="mid">Medium</option>
                            <option value="high">High</option>
                        </select>

                        {/* Фильтр по сроку (только для аренды) */}
                        {filters.mode === 'rent' && (
                            <select
                                value={filters.duration}
                                onChange={(e) => handleFilterChange('duration', e.target.value)}
                                className="bg-gray-50 border border-gray-200 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                            >
                                <option value="">Any Duration</option>
                                <option value="daily">Daily</option>
                                <option value="monthly">Monthly</option>
                                <option value="yearly">Yearly</option>
                            </select>
                        )}

                        <div className="ml-auto text-sm text-gray-500 flex items-center">
                            <Filter size={16} className="mr-2" />
                            Filters
                        </div>
                    </div>
                </div>

                {/* Сетка результатов */}
                {filteredProperties.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredProperties.map(property => (
                            <PropertyCard key={property.id} property={property} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <h3 className="text-xl font-bold text-gray-400 mb-2">No properties found</h3>
                        <p className="text-gray-400">Try adjusting your filters.</p>
                        <button
                            onClick={() => {
                                setFilters({ mode: 'buy', type: '', price: '', duration: '' });
                                setSearchParams({ mode: 'buy' });
                            }}
                            className="mt-4 text-primary underline"
                        >
                            Reset Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Catalog;
