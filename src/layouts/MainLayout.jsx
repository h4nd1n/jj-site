import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const MainLayout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow pt-20"> {/* pt-20 для компенсации высоты фиксированного заголовка */}
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
