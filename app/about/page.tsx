// app/about/page.jsx
"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    Target,
    Users,
    Globe,
    Award,
    Shield,
    Zap,
    Sparkles,
    Clock,
    ChevronRight,
    CheckCircle,
    Building,
    Trophy,
    Heart,
    ArrowRight
} from 'lucide-react';

export default function AboutPage() {
    const [activeTab, setActiveTab] = useState('vision');

    const stats = [
        { value: '25+', label: 'Years Experience', icon: Clock },
        { value: '12,000+', label: 'Projects Completed', icon: Trophy },
        { value: '80+', label: 'Countries Served', icon: Globe },
        { value: '100+', label: 'Global Partners', icon: Users }
    ];

    const values = [
        {
            icon: Shield,
            title: 'Quality First',
            description: 'Uncompromising standards in every product we deliver',
            color: 'bg-blue-500'
        },
        {
            icon: Zap,
            title: 'Innovation',
            description: 'Pioneering new technologies in aquatic engineering',
            color: 'bg-green-500'
        },
        {
            icon: Heart,
            title: 'Sustainability',
            description: 'Eco-friendly solutions for a better tomorrow',
            color: 'bg-purple-500'
        },
        {
            icon: Users,
            title: 'Partnership',
            description: 'Building lasting relationships with our clients',
            color: 'bg-orange-500'
        }
    ];

    const milestones = [
        { year: '1998', title: 'Company Founded', description: 'Started with a vision to revolutionize pool technology' },
        { year: '2005', title: 'International Expansion', description: 'Began operations in Europe and North America' },
        { year: '2012', title: 'ISO Certification', description: 'Achieved ISO 9001 quality management certification' },
        { year: '2018', title: 'Smart Technology', description: 'Launched AI-powered pool management systems' },
        { year: '2023', title: 'Global Leadership', description: 'Recognized as industry leader in 80+ countries' }
    ];

    const leadership = [
        {
            name: 'Robert Chen',
            role: 'CEO & Founder',
            bio: '25+ years in aquatic engineering with multiple patents',
            imageColor: 'bg-blue-100'
        },
        {
            name: 'Sarah Johnson',
            role: 'Chief Technology Officer',
            bio: 'Expert in smart pool automation systems',
            imageColor: 'bg-green-100'
        },
        {
            name: 'Michael Rodriguez',
            role: 'Global Operations Director',
            bio: 'Manages worldwide manufacturing and distribution',
            imageColor: 'bg-purple-100'
        },
        {
            name: 'Emma Wilson',
            role: 'Head of Innovation',
            bio: 'Leading R&D for sustainable water solutions',
            imageColor: 'bg-orange-100'
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-blue-600 to-cyan-500">
                <div className="container mx-auto px-4 py-16 sm:py-24">
                    <div className="max-w-4xl mx-auto text-center text-white">
                        <span className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-6">
                            <Sparkles className="w-4 h-4 mr-2" />
                            Our Story Since 1998
                        </span>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                            Engineering the Future of
                            <span className="block">Aquatic Infrastructure</span>
                        </h1>

                        <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto">
                            For over two decades, we've been at the forefront of aquatic technology,
                            delivering precision-engineered solutions that transform water spaces worldwide.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
                            >
                                Contact Us
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                            <Link
                                href="/projects"
                                className="inline-flex items-center justify-center px-8 py-3 bg-transparent text-white font-semibold rounded-xl border-2 border-white hover:bg-white/10 transition-colors"
                            >
                                View Projects
                                <ChevronRight className="ml-2 w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="flex justify-center mb-4">
                                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                                        <stat.icon className="w-8 h-8 text-blue-600" />
                                    </div>
                                </div>
                                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                                <p className="text-gray-600">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Vision Tabs */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex flex-wrap justify-center gap-4 mb-12">
                            <button
                                onClick={() => setActiveTab('vision')}
                                className={`px-6 py-3 rounded-xl font-semibold transition-colors ${activeTab === 'vision'
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                Our Vision
                            </button>
                            <button
                                onClick={() => setActiveTab('mission')}
                                className={`px-6 py-3 rounded-xl font-semibold transition-colors ${activeTab === 'mission'
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                Our Mission
                            </button>
                            <button
                                onClick={() => setActiveTab('story')}
                                className={`px-6 py-3 rounded-xl font-semibold transition-colors ${activeTab === 'story'
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                Our Story
                            </button>
                        </div>

                        <div className="bg-white rounded-2xl shadow-lg p-8">
                            {activeTab === 'vision' && (
                                <div className="space-y-6">
                                    <div className="flex items-center space-x-4">
                                        <Target className="w-12 h-12 text-blue-600" />
                                        <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
                                    </div>
                                    <p className="text-gray-600 text-lg">
                                        To set the global standard in premium pool infrastructure — where innovation
                                        shapes possibility, elegance defines experience, and excellence is simply the baseline.
                                    </p>
                                    <div className="space-y-4">
                                        <p className="text-gray-700">
                                            We envision a world where every aquatic space, from residential pools to
                                            Olympic venues, operates with maximum efficiency, minimal environmental impact,
                                            and unparalleled user experience.
                                        </p>
                                        <p className="text-gray-700">
                                            Our commitment extends beyond products to shaping the future of water
                                            management through continuous innovation and sustainable practices.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'mission' && (
                                <div className="space-y-6">
                                    <div className="flex items-center space-x-4">
                                        <Building className="w-12 h-12 text-green-600" />
                                        <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
                                    </div>
                                    <p className="text-gray-600 text-lg">
                                        To empower contractors, architects, and developers with precision-engineered,
                                        visually striking, and future-ready aquatic equipment that performs beautifully
                                        for years to come.
                                    </p>
                                    <div className="space-y-4">
                                        <p className="text-gray-700">
                                            We're committed to simplifying complexity in aquatic infrastructure through
                                            intelligent design, advanced technology, and exceptional service.
                                        </p>
                                        <p className="text-gray-700">
                                            Our mission drives us to develop solutions that not only meet today's needs
                                            but anticipate tomorrow's challenges in water management and conservation.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'story' && (
                                <div className="space-y-6">
                                    <div className="flex items-center space-x-4">
                                        <Sparkles className="w-12 h-12 text-purple-600" />
                                        <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
                                    </div>
                                    <p className="text-gray-600 text-lg">
                                        Founded in 1998 with a single workshop in the UK, NobleNautica began as
                                        a passion project for creating better, more efficient pool systems.
                                    </p>
                                    <div className="space-y-4">
                                        <p className="text-gray-700">
                                            What started with innovative pump designs has grown into a global
                                            portfolio of over 5,600 solutions, from AI-enabled systems to
                                            seamless glass-edge pools.
                                        </p>
                                        <p className="text-gray-700">
                                            Today, trusted across Europe, the USA, and growing markets such as the
                                            Indian subcontinent, China, and Southeast Asia, we bring proven expertise
                                            and a commitment to excellence to every project.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 bg-gradient-to-br from-blue-50 to-cyan-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                            Our Core Values
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            The principles that guide everything we do
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                            >
                                <div className={`w-14 h-14 ${value.color} rounded-2xl flex items-center justify-center mb-6`}>
                                    <value.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Team */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                            Leadership Team
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Experienced professionals driving innovation and growth
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {leadership.map((person, index) => (
                            <div key={index} className="text-center">
                                <div className={`${person.imageColor} w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center`}>
                                    <div className="text-4xl">👤</div>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{person.name}</h3>
                                <p className="text-blue-600 font-semibold mb-3">{person.role}</p>
                                <p className="text-gray-600 text-sm">{person.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline/Milestones */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                            Our Journey
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Key milestones in our growth story
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <div className="relative">
                            {/* Timeline line */}
                            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200 hidden md:block"></div>

                            {milestones.map((milestone, index) => (
                                <div
                                    key={index}
                                    className={`flex flex-col md:flex-row items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                        }`}
                                >
                                    <div className="md:w-1/2 px-4 mb-4 md:mb-0">
                                        <div className={`bg-white p-6 rounded-2xl shadow-lg ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                                            }`}>
                                            <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                                            <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                                            <p className="text-gray-600">{milestone.description}</p>
                                        </div>
                                    </div>

                                    {/* Timeline dot */}
                                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white hidden md:block"></div>

                                    <div className="md:w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Global Presence */}
            <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-500">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center text-white">
                        <Globe className="w-16 h-16 mx-auto mb-6" />
                        <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                            Global Reach, Local Impact
                        </h2>
                        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                            Serving clients across 80+ countries with local support and global expertise
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div>
                                <div className="text-3xl font-bold mb-2">Europe</div>
                                <p className="text-blue-100">Established Markets</p>
                            </div>
                            <div>
                                <div className="text-3xl font-bold mb-2">North America</div>
                                <p className="text-blue-100">Major Presence</p>
                            </div>
                            <div>
                                <div className="text-3xl font-bold mb-2">Asia-Pacific</div>
                                <p className="text-blue-100">Rapid Growth</p>
                            </div>
                            <div>
                                <div className="text-3xl font-bold mb-2">Middle East</div>
                                <p className="text-blue-100">Luxury Projects</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                            Partner With Us
                        </h2>
                        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
                            Join thousands of satisfied clients who trust NobleNautica for their aquatic infrastructure needs
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                            >
                                Contact Our Team
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                            <Link
                                href="/products"
                                className="inline-flex items-center justify-center px-8 py-3 bg-gray-100 text-gray-900 font-semibold rounded-xl hover:bg-gray-200 transition-colors"
                            >
                                Explore Solutions
                                <ChevronRight className="ml-2 w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}