// app/products/page.jsx
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Filter, Search, ChevronRight, Star, CheckCircle, Truck, Shield, Zap } from 'lucide-react';

export default function ProductsPage() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const categories = [
        { id: 'all', name: 'All Products' },
        { id: 'pumps', name: 'Pumps' },
        { id: 'filtration', name: 'Filtration' },
        { id: 'air-blowers', name: 'Air Blowers' },
        { id: 'cleaning', name: 'Pool Cleaning' },
        { id: 'automation', name: 'Automation' },
        { id: 'accessories', name: 'Accessories' }
    ];

    const products = [
        {
            id: 1,
            name: 'NN-VSP-PP Variable Speed Pump',
            category: 'pumps',
            description: 'Energy-efficient pump with smart speed adjustment technology',
            price: '$1,299',
            features: ['Variable Speed', 'Energy Saving', 'Smart Control'],
            rating: 4.8,
            imageColor: 'bg-blue-100'
        },
        {
            id: 2,
            name: 'NN-FC-TM Filtration System',
            category: 'filtration',
            description: 'High-performance filtration combo for domestic pools',
            price: '$899',
            features: ['Easy Setup', 'Excellent Filtration', 'Low Maintenance'],
            rating: 4.7,
            imageColor: 'bg-green-100'
        },
        {
            id: 3,
            name: 'Radial Flow Gas Pump',
            category: 'air-blowers',
            description: 'High-pressure airflow solution for industrial applications',
            price: '$2,499',
            features: ['High Pressure', 'Industrial Grade', 'Consistent Airflow'],
            rating: 4.9,
            imageColor: 'bg-purple-100'
        },
        {
            id: 4,
            name: 'Robotic Pool Cleaner Pro',
            category: 'cleaning',
            description: 'Smart robotic cleaner with intelligent navigation',
            price: '$1,599',
            features: ['Smart Navigation', 'Energy Efficient', 'Thorough Cleaning'],
            rating: 4.6,
            imageColor: 'bg-orange-100'
        },
        {
            id: 5,
            name: 'Smart Control Panel',
            category: 'automation',
            description: 'Central control system for pool automation',
            price: '$1,199',
            features: ['Mobile App', 'Scheduling', 'Remote Monitoring'],
            rating: 4.5,
            imageColor: 'bg-indigo-100'
        },
        {
            id: 6,
            name: 'UV Sterilizer System',
            category: 'filtration',
            description: 'Advanced UV water treatment system',
            price: '$799',
            features: ['UV Treatment', 'Chemical Free', 'Bacteria Removal'],
            rating: 4.7,
            imageColor: 'bg-cyan-100'
        },
        {
            id: 7,
            name: 'Heat Pump Pro',
            category: 'pumps',
            description: 'Efficient pool heating solution',
            price: '$2,199',
            features: ['Energy Efficient', 'Fast Heating', 'Quiet Operation'],
            rating: 4.8,
            imageColor: 'bg-red-100'
        },
        {
            id: 8,
            name: 'Pool Accessories Kit',
            category: 'accessories',
            description: 'Complete maintenance kit for pools',
            price: '$299',
            features: ['Complete Set', 'Durable Tools', 'Easy Storage'],
            rating: 4.4,
            imageColor: 'bg-gray-100'
        }
    ];

    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800">
                <div className="container mx-auto px-4 py-12 sm:py-16">
                    <div className="max-w-3xl">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                            Premium Pool Products
                        </h1>
                        <p className="text-lg text-blue-100 mb-8">
                            Explore our range of precision-engineered pool equipment and technology solutions
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-8">
                {/* Search and Filter Bar */}
                <div className="bg-white rounded-lg shadow-sm p-4 mb-8">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                        {/* Search Input */}
                        <div className="flex-1">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        {/* Category Filter */}
                        <div className="flex items-center gap-2">
                            <Filter className="text-gray-500 w-5 h-5" />
                            <div className="flex flex-wrap gap-2">
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => setSelectedCategory(category.id)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === category.id
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        {category.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden"
                        >
                            {/* Product Image */}
                            <div className={`h-48 ${product.imageColor} flex items-center justify-center`}>
                                <div className="text-center">
                                    <div className="text-4xl mb-2">💧</div>
                                    <p className="text-gray-600 font-medium">{product.category}</p>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="p-6">
                                {/* Category Badge */}
                                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full mb-3">
                                    {categories.find(c => c.id === product.category)?.name}
                                </span>

                                {/* Product Name */}
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    {product.name}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-600 text-sm mb-4">
                                    {product.description}
                                </p>

                                {/* Features */}
                                <div className="mb-4">
                                    <div className="flex flex-wrap gap-2">
                                        {product.features.map((feature, index) => (
                                            <span
                                                key={index}
                                                className="inline-flex items-center text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded"
                                            >
                                                <CheckCircle className="w-3 h-3 mr-1 text-green-500" />
                                                {feature}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Rating */}
                                <div className="flex items-center mb-4">
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`w-4 h-4 ${i < Math.floor(product.rating)
                                                        ? 'text-yellow-400 fill-yellow-400'
                                                        : 'text-gray-300'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <span className="ml-2 text-sm text-gray-600">
                                        {product.rating}
                                    </span>
                                </div>

                                {/* Price and CTA */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-2xl font-bold text-gray-900">{product.price}</span>
                                    </div>
                                    <Link
                                        href={`/products/${product.id}`}
                                        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        View Details
                                        <ChevronRight className="w-4 h-4 ml-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredProducts.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-gray-400 mb-4">🔍</div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                        <p className="text-gray-600">Try adjusting your search or filter criteria</p>
                    </div>
                )}
            </div>

            {/* Features Section */}
            <div className="bg-white border-t border-gray-200 mt-12">
                <div className="container mx-auto px-4 py-12">
                    <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
                        Why Choose Our Products
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Shield className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Premium Quality</h3>
                            <p className="text-gray-600">Built to last with highest quality materials</p>
                        </div>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Zap className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Energy Efficient</h3>
                            <p className="text-gray-600">Save up to 70% on energy costs</p>
                        </div>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Truck className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast Delivery</h3>
                            <p className="text-gray-600">Worldwide shipping & local support</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gray-50 border-t border-gray-200">
                <div className="container mx-auto px-4 py-12">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-8 text-center text-white">
                        <h2 className="text-2xl font-bold mb-4">Need Help Choosing?</h2>
                        <p className="mb-6 max-w-2xl mx-auto">
                            Our experts can help you select the right products for your specific needs
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            Contact Our Experts
                            <ChevronRight className="w-5 h-5 ml-2" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}