import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Maximize } from 'lucide-react';
import { motion } from 'framer-motion';
import { trackEvent } from '../utils/analytics';

const PropertyCard = ({ property }) => {
    const handleCardClick = () => {
        trackEvent('view_item', {
            currency: 'THB',
            value: property.price,
            items: [{
                item_id: property.id,
                item_name: property.title,
                item_category: property.type
            }]
        });
    };

    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group"
            onClick={handleCardClick}
        >
            <Link to={`/property/${property.id}`} className="block relative h-64 overflow-hidden">
                <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-primary text-white text-sm font-bold px-3 py-1 rounded">
                    {property.type === 'rent' ? 'For Rent' : 'For Sale'}
                </div>
                <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded backdrop-blur-sm">
                    ฿ {property.formattedPrice}
                </div>
            </Link>

            <div className="p-5">
                <div className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">
                    {property.propertyType}
                </div>
                <Link to={`/property/${property.id}`}>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 truncate hover:text-primary transition-colors">
                        {property.title}
                    </h3>
                </Link>

                <div className="flex items-center text-gray-500 text-sm mb-4">
                    <MapPin size={16} className="mr-1" />
                    {property.location}
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4 text-gray-500 text-sm">
                    <div className="flex items-center" title="Bedrooms">
                        <Bed size={18} className="mr-2 text-primary" />
                        <span>{property.beds}</span>
                    </div>
                    <div className="flex items-center" title="Bathrooms">
                        <Bath size={18} className="mr-2 text-primary" />
                        <span>{property.baths}</span>
                    </div>
                    <div className="flex items-center" title="Area">
                        <Maximize size={18} className="mr-2 text-primary" />
                        <span>{property.area} m²</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default PropertyCard;
