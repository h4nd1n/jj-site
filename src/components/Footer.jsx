import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary text-white pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-1">
                        <h3 className="text-2xl font-serif font-bold mb-4">J-J Phuket</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Your trusted partner for premium real estate in Phuket. Villas, condominiums, and land.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-medium mb-4">Properties</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link to="/catalog?mode=buy&type=villa" className="hover:text-white transition-colors">Villas for Sale</Link></li>
                            <li><Link to="/catalog?mode=buy&type=condo" className="hover:text-white transition-colors">Condos for Sale</Link></li>
                            <li><Link to="/catalog?mode=rent" className="hover:text-white transition-colors">Rentals</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-medium mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-medium mb-4">Contact</h4>
                        <p className="text-gray-400 text-sm mb-2">Phuket, Thailand</p>
                        <p className="mb-2">
                            <a href="tel:+66123456789" className="text-gray-400 text-sm hover:text-white transition-colors">
                                +66 12 345 6789
                            </a>
                        </p>
                        <p>
                            <a href="mailto:info@jj-phuket.com" className="text-gray-400 text-sm hover:text-white transition-colors">
                                info@jj-phuket.com
                            </a>
                        </p>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
                    &copy; {currentYear} J-J Phuket Real Estate. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
