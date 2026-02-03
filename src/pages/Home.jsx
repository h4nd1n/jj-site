import React from 'react';
import Hero from '../components/Hero';
import PropertyCard from '../components/PropertyCard';
import { PROPERTIES } from '../data/properties';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-serif font-bold text-primary mb-2 text-center">Featured Properties</h2>
        <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
          Explore our hand-picked selection of the most exclusive properties in Phuket.
        </p>

        {/* Адаптивная сетка: Мобильные 1, Планшеты 2, Десктоп 3-4 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {PROPERTIES.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
