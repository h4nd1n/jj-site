import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
    return (
        <div className="pt-20 min-h-screen bg-gray-50">
            {/* Заголовок */}
            <div className="bg-primary text-white py-16 text-center">
                <h1 className="text-4xl font-serif font-bold mb-4">Contact Us</h1>
                <p className="text-gray-400">We are here to help you find your dream home.</p>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Контактная информация и карта */}
                    <div>
                        <div className="bg-white p-8 rounded-lg shadow-sm mb-8">
                            <h2 className="text-2xl font-bold text-primary mb-6">Get in Touch</h2>

                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <MapPin className="text-primary mt-1 mr-4" size={24} />
                                    <div>
                                        <h3 className="font-bold mb-1">Office Location</h3>
                                        <p className="text-gray-600">123 Boat Avenue, Bang Tao Beach<br />Phuket, Thailand 83110</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <Phone className="text-primary mt-1 mr-4" size={24} />
                                    <div>
                                        <h3 className="font-bold mb-1">Phone</h3>
                                        <p className="text-gray-600">
                                            <a href="tel:+66123456789" className="hover:text-primary transition-colors">+66 12 345 6789</a>
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <Mail className="text-primary mt-1 mr-4" size={24} />
                                    <div>
                                        <h3 className="font-bold mb-1">Email</h3>
                                        <p className="text-gray-600">
                                            <a href="mailto:info@jj-phuket.com" className="hover:text-primary transition-colors">info@jj-phuket.com</a>
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <Clock className="text-primary mt-1 mr-4" size={24} />
                                    <div>
                                        <h3 className="font-bold mb-1">Hours</h3>
                                        <p className="text-gray-600">Mon - Fri: 9:00 AM - 6:00 PM<br />Sat: 10:00 AM - 4:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Заглушка карты */}
                        <div className="bg-gray-200 w-full h-64 rounded-lg flex items-center justify-center text-gray-400">
                            <div className="text-center">
                                <MapPin size={48} className="mx-auto mb-2 opacity-50" />
                                <p>Google Maps Integration Placeholder</p>
                            </div>
                        </div>
                    </div>

                    {/* Форма обратной связи */}
                    <div className="bg-white p-8 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold text-primary mb-6">Send us a Message</h2>
                        <ContactForm />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
