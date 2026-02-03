import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { sendToTelegram } from '../api/telegram';
import { trackEvent } from '../utils/analytics';

const ContactForm = ({ propertyId, propertyTitle }) => {
    const [formData, setFormData] = useState({
        name: '',
        contact: '',
        message: '',
    });
    const [status, setStatus] = useState('idle'); // idle (ожидание), submitting (отправка), success (успех), error (ошибка)
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.contact.trim()) newErrors.contact = 'Contact info is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus('submitting');
        try {
            await sendToTelegram({ ...formData, propertyId, propertyTitle });
            setStatus('success');

            trackEvent('generate_lead', {
                currency: 'THB',
                value: 0, // значение неизвестно
                item_id: propertyId,
                item_name: propertyTitle
            });

            setFormData({ name: '', contact: '', message: '' });
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <div className="bg-green-50 p-6 rounded-lg text-center">
                <CheckCircle className="mx-auto text-green-500 mb-2" size={32} />
                <h3 className="text-lg font-bold text-green-700">Message Sent!</h3>
                <p className="text-sm text-green-600 mb-4">We will contact you shortly.</p>
                <button
                    onClick={() => setStatus('idle')}
                    className="text-sm text-green-700 underline hover:text-green-800"
                >
                    Send another message
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: null });
                    }}
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${errors.name ? 'border-red-500 bg-red-50' : 'border-gray-300'
                        }`}
                    placeholder="Your name"
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact (Phone or Email) *</label>
                <input
                    type="text"
                    value={formData.contact}
                    onChange={(e) => {
                        setFormData({ ...formData, contact: e.target.value });
                        if (errors.contact) setErrors({ ...errors, contact: null });
                    }}
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${errors.contact ? 'border-red-500 bg-red-50' : 'border-gray-300'
                        }`}
                    placeholder="Phone or Email"
                />
                {errors.contact && <p className="text-xs text-red-500 mt-1">{errors.contact}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="I'm interested in this property..."
                />
            </div>

            {status === 'error' && (
                <div className="flex items-center text-red-500 text-sm">
                    <AlertCircle size={16} className="mr-2" />
                    Something went wrong. Please try again.
                </div>
            )}

            <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-primary text-white font-bold py-3 rounded hover:bg-black transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
                {status === 'submitting' ? (
                    'Sending...'
                ) : (
                    <>
                        <Send size={18} className="mr-2" />
                        Send Request
                    </>
                )}
            </button>
        </form>
    );
};

export default ContactForm;
