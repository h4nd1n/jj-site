import React from 'react';

const Privacy = () => {
    return (
        <div className="pt-20 min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-16 max-w-4xl">
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-8">Privacy Policy</h1>

                <div className="bg-white p-8 md:p-12 rounded-lg shadow-sm space-y-6 text-gray-600 leading-relaxed">
                    <p className="text-sm text-gray-400">Last updated: January 2026</p>

                    <section>
                        <h2 className="text-xl font-bold text-primary mb-3">1. Introduction</h2>
                        <p>
                            Welcome to J-J Phuket. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-primary mb-3">2. Data We Collect</h2>
                        <p>
                            We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:
                        </p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li><strong>Identity Data:</strong> includes first name, last name.</li>
                            <li><strong>Contact Data:</strong> includes email address and telephone numbers.</li>
                            <li><strong>Technical Data:</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-primary mb-3">3. How We Use Your Data</h2>
                        <p>
                            We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                        </p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>To process your inquiries about properties.</li>
                            <li>To manage our relationship with you.</li>
                            <li>To improve our website and services.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-primary mb-3">4. Contact Us</h2>
                        <p>
                            If you have any questions about this privacy policy or our privacy practices, please contact us at: <a href="mailto:info@jj-phuket.com" className="text-primary hover:underline">info@jj-phuket.com</a>
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
