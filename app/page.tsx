// app/page.jsx
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, ChevronRight, Globe, Shield, Trophy, Users, Zap, 
  Sparkles, Award, Target, TrendingUp, CheckCircle, Cpu, Droplets, 
  Settings, Play, Pause, ArrowLeft, ArrowRight as ArrowRightIcon 
} from 'lucide-react';
import Image from 'next/image';

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const heroSlides = [
    {
      title: "Engineering the Future of Aquatic Infrastructure",
      subtitle: "From Olympic-sized pools to wellness retreats, NobleNautica delivers precision-engineered systems and exclusive products",
      gradient: "from-blue-950 to-gray-900",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop",
      overlay: "rgba(0, 47, 75, 0.85)"
    },
    {
      title: "Smart Pool Solutions for Modern Living",
      subtitle: "AI-powered systems for effortless maintenance and energy efficiency",
      gradient: "from-gray-900 to-blue-950",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
      overlay: "rgba(15, 23, 42, 0.85)"
    },
    {
      title: "Sustainable Water Management",
      subtitle: "Advanced technology for eco-friendly and energy-efficient solutions",
      gradient: "from-blue-950 to-cyan-900",
      image: "https://images.unsplash.com/photo-1601987077677-5346c0c57d3f?q=80&w=2070&auto=format&fit=crop",
      overlay: "rgba(8, 51, 68, 0.85)"
    },
    {
      title: "Premium Quality & Innovation",
      subtitle: "Defined by legacy of craftsmanship and trusted by professionals worldwide",
      gradient: "from-cyan-900 to-blue-950",
      image: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?q=80&w=2070&auto=format&fit=crop",
      overlay: "rgba(21, 94, 117, 0.85)"
    }
  ];

  const stats = [
    { value: "12,000+", label: "Projects Completed", icon: Trophy },
    { value: "80+", label: "Countries Served", icon: Globe },
    { value: "100+", label: "Global Partners", icon: Users },
    { value: "25", label: "Years Experience", icon: Award }
  ];

  const features = [
    {
      icon: Shield,
      title: "Premium Quality",
      description: "ISO certified manufacturing with extended warranty and superior craftsmanship",
      color: "bg-blue-600"
    },
    {
      icon: Zap,
      title: "Energy Efficient",
      description: "70% energy savings with smart technology and sustainable solutions",
      color: "bg-cyan-600"
    },
    {
      icon: Cpu,
      title: "Smart Automation",
      description: "IoT-enabled remote monitoring and AI-powered control systems",
      color: "bg-gray-800"
    },
    {
      icon: Droplets,
      title: "Advanced Filtration",
      description: "Crystal clear water quality with minimal maintenance requirements",
      color: "bg-blue-500"
    }
  ];

  const products = [
    {
      name: "Variable Speed Pumps",
      icon: Settings,
      description: "Energy-efficient pumps with smart control technology",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Filtration Systems",
      icon: Droplets,
      description: "Advanced filtration solutions for all pool types",
      image: "https://images.unsplash.com/photo-1591018422215-6b28d763d1cc?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Air Blowers",
      icon: Zap,
      description: "High-performance air moving and circulation solutions",
      image: "https://images.unsplash.com/photo-1621967299229-c6e7085a7b2b?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Pool Cleaners",
      icon: Sparkles,
      description: "Automated cleaning robots with smart navigation",
      image: "https://images.unsplash.com/photo-1601042879364-f3947d1f9fc9?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (autoPlay) {
      interval = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoPlay, currentSlide]);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Modern Slider */}
      <section className="relative h-screen overflow-hidden">
        {/* Slider Container */}
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0">
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${slide.image}')`,
                    filter: 'brightness(0.7)'
                  }}
                />
                <div 
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to bottom right, ${slide.overlay}, rgba(0,0,0,0.7))`
                  }}
                />
              </div>

              {/* Animated Wave Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50 Q 25 40, 50 50 T 100 50 L100 100 L0 100 Z' fill='white'/%3E%3C/svg%3E")`,
                  backgroundSize: '200px 100px',
                  animation: 'wave 20s linear infinite'
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* Slider Controls */}
        <div className="absolute top-1/2 left-4 right-4 transform -translate-y-1/2 flex justify-between items-center z-20">
          <button
            onClick={prevSlide}
            className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 group"
            aria-label="Previous slide"
          >
            <ArrowLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          </button>
          <button
            onClick={nextSlide}
            className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 group"
            aria-label="Next slide"
          >
            <ArrowRightIcon className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Auto-play Control */}
        <button
          onClick={() => setAutoPlay(!autoPlay)}
          className="absolute top-8 right-8 p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 z-20"
          aria-label={autoPlay ? "Pause slideshow" : "Play slideshow"}
        >
          {autoPlay ? (
            <Pause className="w-6 h-6 text-white" />
          ) : (
            <Play className="w-6 h-6 text-white" />
          )}
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white w-8' 
                  : 'bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="mb-8">
                <span className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-semibold mb-6 border border-white/20">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Global Leader Since 1998
                </span>

                <div className="space-y-4">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                    <span className="bg-gradient-to-r from-cyan-300 via-white to-blue-100 bg-clip-text text-transparent animate-gradient">
                      {heroSlides[currentSlide].title}
                    </span>
                  </h1>

                  <p className="text-lg sm:text-xl text-white/90 max-w-3xl leading-relaxed">
                    {heroSlides[currentSlide].subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/40 transition-all duration-300 hover:-translate-y-1 text-center"
                >
                  Explore Our Products
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/products"
                  className="group inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all duration-300 text-center"
                >
                  Start Your Project
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {stats.map((stat, index) => (
                  <div 
                    key={index} 
                    className="text-white bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <div className="flex items-center mb-2">
                      <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-cyan-300" />
                      <span className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white to-cyan-100 bg-clip-text text-transparent">
                        {stat.value}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-white/70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block z-20">
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center backdrop-blur-sm">
              <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Modern Black & White Design */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-semibold mb-4 border border-gray-700">
              ENGINEERING EXCELLENCE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Trusted by Professionals
              <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Worldwide
              </span>
            </h2>
            <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 leading-relaxed">
              Manufactured with precision engineering, trusted by professionals across every stage of the project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-20">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white p-6 sm:p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 hover:border-blue-200"
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">{feature.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                <Link
                  href="/about"
                  className="inline-flex items-center text-blue-600 font-semibold text-sm sm:text-base group-hover:text-blue-700"
                >
                  Learn more
                  <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section with Image Grid */}
      <section className="py-16 sm:py-24 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full text-sm font-semibold mb-4">
              OUR PRODUCTS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Premium Pool Solutions
            </h2>
            <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto px-4">
              Advanced technology for residential and commercial applications
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-gray-800 hover:bg-gray-700 transition-all duration-300 hover:-translate-y-2"
              >
                {/* Product Image */}
                <div className="h-48 overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${product.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
                </div>

                {/* Product Content */}
                <div className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <product.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">{product.name}</h3>
                  <p className="text-sm sm:text-base text-gray-300 mb-6">{product.description}</p>
                  <Link
                    href="/products"
                    className="inline-flex items-center text-cyan-300 font-semibold text-sm sm:text-base group-hover:text-white"
                  >
                    View details
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1"
            >
              View All Products
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Smart Benefits
              </h2>
              <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                Experience the advantages of modern aquatic technology
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[
                { title: "Energy savings up to 70%", desc: "Reduced operational costs with smart technology" },
                { title: "Remote monitoring & control", desc: "Manage your system from anywhere in the world" },
                { title: "Extended equipment lifespan", desc: "Premium materials and engineering for durability" },
                { title: "Crystal clear water quality", desc: "Advanced filtration for pristine water conditions" },
                { title: "Reduced maintenance costs", desc: "Automated systems minimize manual intervention" },
                { title: "Smart automation features", desc: "AI-powered optimization for peak performance" }
              ].map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900">{benefit.title}</h3>
                    <p className="text-sm sm:text-base text-gray-600 mt-1">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 overflow-hidden bg-gradient-to-br from-gray-900 to-black">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
              <Target className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 sm:mb-10 max-w-2xl mx-auto px-4">
              Let's discuss your project and find the perfect solutions tailored to your needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center"
              >
                Get Free Consultation
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/catalogue"
                className="group inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 text-center border border-gray-300"
              >
                Download Catalogue
                <TrendingUp className="ml-3 w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
            </div>

            {/* Contact Info */}
            <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              <div className="text-center">
                <div className="text-sm text-gray-400 mb-2">Email</div>
                <div className="font-semibold text-lg">contact@noblenautica.com</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-400 mb-2">Phone</div>
                <div className="font-semibold text-lg">+44 20 1234 5678</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-400 mb-2">Support</div>
                <div className="font-semibold text-lg">24/7 Global Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes wave {
          0% { transform: translateX(0) translateY(0); }
          100% { transform: translateX(-200px) translateY(-100px); }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  );
}