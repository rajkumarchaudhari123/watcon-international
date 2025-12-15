// app/contact/page.jsx
"use client";

import { useState } from 'react';
import Link from 'next/link';
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    MessageSquare,
    CheckCircle,
    Users,
    Globe,
    Building,
    ArrowRight,
    ExternalLink
} from 'lucide-react';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        enquiryType: 'general',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);

    const enquiryTypes = [
        { value: 'general', label: 'General Inquiry' },
        { value: 'sales', label: 'Sales & Products' },
        { value: 'support', label: 'Technical Support' },
        { value: 'partnership', label: 'Partnership' },
        { value: 'quote', label: 'Request Quote' },
        { value: 'career', label: 'Career Opportunity' }
    ];

    const offices = [
        {
            city: 'London, UK',
            address: '9 Hill Lane, Ruislip, HA4 7JJ, United Kingdom',
            phone: '+44 20 1234 5678',
            email: 'uk@noblenautica.com',
            hours: 'Mon-Fri: 9AM-6PM GMT'
        },
        {
            city: 'New York, USA',
            address: '123 Business Ave, Suite 500, NY 10001',
            phone: '+1 212 555 7890',
            email: 'usa@noblenautica.com',
            hours: 'Mon-Fri: 9AM-5PM EST'
        },
        {
            city: 'Dubai, UAE',
            address: 'Business Bay, Tower 2, Office 1204',
            phone: '+971 4 123 4567',
            email: 'uae@noblenautica.com',
            hours: 'Sun-Thu: 9AM-6PM GST'
        },
        {
            city: 'Singapore',
            address: 'One Raffles Place, Tower 2, #08-01',
            phone: '+65 6212 1234',
            email: 'sg@noblenautica.com',
            hours: 'Mon-Fri: 9AM-6PM SGT'
        }
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            setSubmitStatus('success');
            setFormData({
                name: '',
                email: '',
                phone: '',
                company: '',
                enquiryType: 'general',
                message: ''
            });
        } catch (error) {
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500">
                <div className="container mx-auto px-4 py-16 sm:py-24">
                    <div className="max-w-4xl mx-auto text-center text-white">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                            Get in Touch
                        </h1>
                        <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
                            Ready to transform your aquatic space? Let's discuss your project and find the perfect solutions.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="tel:+442012345678"
                                className="inline-flex items-center justify-center px-6 py-3 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/30 transition-colors"
                            >
                                <Phone className="w-5 h-5 mr-2" />
                                Call Now
                            </a>
                            <Link
                                href="#contact-form"
                                className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
                            >
                                <MessageSquare className="w-5 h-5 mr-2" />
                                Send Message
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl shadow-lg p-8" id="contact-form">
                            <div className="flex items-center space-x-3 mb-8">
                                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                    <Send className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">Send us a Message</h2>
                                    <p className="text-gray-600">We'll respond within 24 hours</p>
                                </div>
                            </div>

                            {submitStatus === 'success' && (
                                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                                    <div className="flex items-center">
                                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                                        <span className="text-green-700 font-medium">
                                            Thank you! Your message has been sent successfully.
                                        </span>
                                    </div>
                                </div>
                            )}

                            {submitStatus === 'error' && (
                                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                                    <div className="flex items-center">
                                        <span className="text-red-700 font-medium">
                                            Something went wrong. Please try again.
                                        </span>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="John Smith"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="+44 20 1234 5678"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Company/Organization
                                        </label>
                                        <input
                                            type="text"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Company Name"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Type of Enquiry *
                                    </label>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                        {enquiryTypes.map((type) => (
                                            <label
                                                key={type.value}
                                                className={`flex items-center p-4 border rounded-xl cursor-pointer transition-colors ${formData.enquiryType === type.value
                                                        ? 'border-blue-500 bg-blue-50'
                                                        : 'border-gray-300 hover:border-gray-400'
                                                    }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="enquiryType"
                                                    value={type.value}
                                                    checked={formData.enquiryType === type.value}
                                                    onChange={handleChange}
                                                    className="hidden"
                                                />
                                                <div className={`w-4 h-4 rounded-full border mr-3 flex items-center justify-center ${formData.enquiryType === type.value
                                                        ? 'border-blue-500'
                                                        : 'border-gray-400'
                                                    }`}>
                                                    {formData.enquiryType === type.value && (
                                                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                                    )}
                                                </div>
                                                <span className="text-sm font-medium">{type.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Your Message *
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={6}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Tell us about your project requirements..."
                                    />
                                </div>

                                <div className="flex items-center space-x-4">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                Send Message
                                                <ArrowRight className="ml-2 w-5 h-5" />
                                            </>
                                        )}
                                    </button>
                                    <p className="text-sm text-gray-500">
                                        * Required fields
                                    </p>
                                </div>
                            </form>
                        </div>

                        {/* Additional Support Options */}
                        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-blue-50 rounded-2xl p-6">
                                <div className="flex items-center space-x-3 mb-4">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <MessageSquare className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Technical Support</h3>
                                        <p className="text-sm text-gray-600">Get help with existing products</p>
                                    </div>
                                </div>
                                <a
                                    href="mailto:support@noblenautica.com"
                                    className="text-blue-600 font-medium hover:text-blue-700 inline-flex items-center"
                                >
                                    support@noblenautica.com
                                    <ExternalLink className="w-4 h-4 ml-1" />
                                </a>
                            </div>

                            <div className="bg-green-50 rounded-2xl p-6">
                                <div className="flex items-center space-x-3 mb-4">
                                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                        <Users className="w-5 h-5 text-green-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Partnership Inquiries</h3>
                                        <p className="text-sm text-gray-600">Become a dealer or distributor</p>
                                    </div>
                                </div>
                                <a
                                    href="mailto:partners@noblenautica.com"
                                    className="text-green-600 font-medium hover:text-green-700 inline-flex items-center"
                                >
                                    partners@noblenautica.com
                                    <ExternalLink className="w-4 h-4 ml-1" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Info Sidebar */}
                    <div className="space-y-8">
                        {/* Global Offices */}
                        <div className="bg-white rounded-2xl shadow-lg p-6">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <Globe className="w-5 h-5 text-blue-600" />
                                </div>
                                <h2 className="text-xl font-bold text-gray-900">Global Offices</h2>
                            </div>

                            <div className="space-y-6">
                                {offices.map((office, index) => (
                                    <div key={index} className="pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                                        <h3 className="font-semibold text-gray-900 mb-2">{office.city}</h3>
                                        <div className="space-y-2">
                                            <div className="flex items-start space-x-2">
                                                <MapPin className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                                                <p className="text-sm text-gray-600">{office.address}</p>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Phone className="w-4 h-4 text-gray-400" />
                                                <a href={`tel:${office.phone}`} className="text-sm text-blue-600 hover:text-blue-700">
                                                    {office.phone}
                                                </a>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Mail className="w-4 h-4 text-gray-400" />
                                                <a href={`mailto:${office.email}`} className="text-sm text-blue-600 hover:text-blue-700">
                                                    {office.email}
                                                </a>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Clock className="w-4 h-4 text-gray-400" />
                                                <p className="text-sm text-gray-600">{office.hours}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Contact */}
                        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-6 text-white">
                            <h2 className="text-xl font-bold mb-4">Quick Contact</h2>
                            <div className="space-y-4">
                                <a
                                    href="tel:+442012345678"
                                    className="flex items-center space-x-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
                                >
                                    <Phone className="w-5 h-5" />
                                    <div>
                                        <p className="font-medium">Call Us</p>
                                        <p className="text-sm text-blue-100">+44 20 1234 5678</p>
                                    </div>
                                </a>
                                <a
                                    href="mailto:contact@noblenautica.com"
                                    className="flex items-center space-x-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
                                >
                                    <Mail className="w-5 h-5" />
                                    <div>
                                        <p className="font-medium">Email Us</p>
                                        <p className="text-sm text-blue-100">contact@noblenautica.com</p>
                                    </div>
                                </a>
                                <Link
                                    href="/products"
                                    className="flex items-center space-x-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
                                >
                                    <Building className="w-5 h-5" />
                                    <div>
                                        <p className="font-medium">View Products</p>
                                        <p className="text-sm text-blue-100">Browse our catalog</p>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        {/* Response Time */}
                        <div className="bg-gray-50 rounded-2xl p-6">
                            <h3 className="font-semibold text-gray-900 mb-4">What to Expect</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start space-x-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-600">Response within 24 hours</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-600">Technical consultation available</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-600">Free project assessment</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-gray-600">Multi-language support</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-white border-t border-gray-200">
                <div className="container mx-auto px-4 py-12">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
                            Frequently Asked Questions
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                                {
                                    q: "What are your response times?",
                                    a: "We typically respond within 24 hours for general inquiries and within 4 hours for urgent technical support requests."
                                },
                                {
                                    q: "Do you offer installation services?",
                                    a: "Yes, we provide professional installation services through our network of certified partners worldwide."
                                },
                                {
                                    q: "What is your warranty policy?",
                                    a: "Our products come with a standard 2-5 year warranty, depending on the product line. Extended warranties are also available."
                                },
                                {
                                    q: "Do you ship internationally?",
                                    a: "Yes, we ship to over 80 countries worldwide with local distribution centers for faster delivery."
                                }
                            ].map((faq, index) => (
                                <div key={index} className="bg-gray-50 rounded-xl p-6">
                                    <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                                    <p className="text-gray-600 text-sm">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500">
                <div className="container mx-auto px-4 py-12">
                    <div className="max-w-4xl mx-auto text-center text-white">
                        <h2 className="text-3xl font-bold mb-6">
                            Ready to Start Your Project?
                        </h2>
                        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                            Contact us today for a free consultation and quote
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="tel:+442012345678"
                                className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
                            >
                                <Phone className="w-5 h-5 mr-2" />
                                Call Now
                            </a>
                            <Link
                                href="#contact-form"
                                className="inline-flex items-center justify-center px-8 py-3 bg-transparent text-white font-semibold rounded-xl border-2 border-white hover:bg-white/10 transition-colors"
                            >
                                <Send className="w-5 h-5 mr-2" />
                                Send Message
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}