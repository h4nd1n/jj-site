import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
            <h1 className="text-9xl font-serif font-bold text-primary opacity-10">404</h1>
            <div className="-mt-12">
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Page Not Found</h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>
                <Link
                    to="/"
                    className="inline-block bg-primary text-white px-8 py-3 rounded-md font-medium hover:bg-black transition-colors"
                >
                    Back to Home
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
