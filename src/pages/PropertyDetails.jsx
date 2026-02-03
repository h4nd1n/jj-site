import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Maximize, ArrowLeft, CheckCircle } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import ContactForm from '../components/ContactForm';
import SimilarProperties from '../components/SimilarProperties';

const PropertyDetails = () => {
    const { id } = useParams();
    const property = PROPERTIES.find(p => p.id === parseInt(id));

    // Прокрутка наверх при монтировании
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!property) {
        return <div className="p-20 text-center">Property not found.</div>;
    }

    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Галерея / Главное изображение */}
            <div className="relative h-[50vh] md:h-[60vh] bg-gray-200">
                <img
                    src={property.images?.[0] || property.image}
                    alt={property.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 z-10">
                    <Link to="/" className="flex items-center bg-white/90 px-4 py-2 rounded-full text-sm font-medium hover:bg-white transition-colors">
                        <ArrowLeft size={16} className="mr-2" /> Back to Search
                    </Link>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-6 -mt-20 relative z-10">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Основной контент */}
                    <div className="lg:w-2/3">
                        <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <span className="bg-primary text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-2 inline-block">
                                        {property.type === 'rent' ? 'For Rent' : 'For Sale'}
                                    </span>
                                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{property.title}</h1>
                                    <div className="flex items-center text-gray-500">
                                        <MapPin size={18} className="mr-2" />
                                        {property.location}
                                    </div>
                                </div>
                                <div className="text-right hidden md:block">
                                    <div className="text-3xl font-bold text-primary">฿ {property.formattedPrice}</div>
                                    <div className="text-sm text-gray-400">{property.type === 'rent' ? 'per month' : 'asking price'}</div>
                                </div>
                            </div>

                            {/* Отображение цены на мобильных */}
                            <div className="md:hidden border-t border-b border-gray-100 py-4 mb-6">
                                <div className="text-2xl font-bold text-primary">฿ {property.formattedPrice}</div>
                            </div>

                            {/* Ключевые характеристики */}
                            <div className="grid grid-cols-3 gap-4 py-6 border-b border-gray-100 mb-6">
                                <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg">
                                    <Bed size={24} className="text-secondary mb-2" />
                                    <span className="font-bold text-lg">{property.beds}</span>
                                    <span className="text-xs text-gray-500 uppercase">Bedrooms</span>
                                </div>
                                <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg">
                                    <Bath size={24} className="text-secondary mb-2" />
                                    <span className="font-bold text-lg">{property.baths}</span>
                                    <span className="text-xs text-gray-500 uppercase">Bathrooms</span>
                                </div>
                                <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg">
                                    <Maximize size={24} className="text-secondary mb-2" />
                                    <span className="font-bold text-lg">{property.area}</span>
                                    <span className="text-xs text-gray-500 uppercase">m² Area</span>
                                </div>
                            </div>

                            {/* Описание */}
                            <div className="mb-8">
                                <h2 className="text-xl font-bold mb-4">Description</h2>
                                <p className="text-gray-600 leading-relaxed">
                                    {property.description}
                                </p>
                            </div>

                            {/* Список особенностей */}
                            <div className="mb-8">
                                <h2 className="text-xl font-bold mb-4">Features & Amenities</h2>
                                <div className="grid grid-cols-2 is-grid-cols-3 gap-2">
                                    {property.features?.map((feature, idx) => (
                                        <div key={idx} className="flex items-center text-gray-600">
                                            <CheckCircle size={16} className="text-primary mr-2" />
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Заглушка карты */}
                            <div>
                                <h2 className="text-xl font-bold mb-4">Location</h2>
                                <div className="bg-gray-200 w-full h-64 rounded-lg flex items-center justify-center text-gray-500">
                                    <div className="text-center">
                                        <MapPin size={48} className="mx-auto mb-2 opacity-50" />
                                        <p>Interactive Map (Google Maps API)</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Боковая панель */}
                    <div className="lg:w-1/3">
                        <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
                            <h3 className="text-xl font-bold mb-4">Book a Viewing</h3>
                            <p className="text-sm text-gray-500 mb-6">
                                Interested in this property? Send us a message to schedule a viewing or request more info.
                            </p>

                            {/* Точка интеграции для ContactForm */}
                            <div id="contact-form-placeholder" className="mt-4">
                                <ContactForm propertyId={property.id} propertyTitle={property.title} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-6">
                <SimilarProperties currentId={property.id} currentType={property.type} />
            </div>
        </div>
    );
};

export default PropertyDetails;
