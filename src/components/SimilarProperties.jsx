import React from 'react';
import PropertyCard from './PropertyCard';
import { PROPERTIES } from '../data/properties';

const SimilarProperties = ({ currentId, currentType }) => {
    // Простая логика: тот же тип (продажа/аренда), но не текущий ID. Ограничение до 3.
    const similar = PROPERTIES
        .filter(p => p.type === currentType && p.id !== currentId)
        .slice(0, 3);

    if (similar.length === 0) return null;

    return (
        <div className="py-12 border-t border-gray-100">
            <h2 className="text-2xl font-bold mb-6">Also Worth Looking At</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {similar.map(property => (
                    <PropertyCard key={property.id} property={property} />
                ))}
            </div>
        </div>
    );
};

export default SimilarProperties;
