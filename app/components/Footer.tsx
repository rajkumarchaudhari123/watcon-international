"use client";

import Link from "next/link";
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Youtube,
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight,
  Shield,
  Award,
  Truck,
  Globe
} from "lucide-react";

/* ================= TYPES ================= */
type SocialIconProps = {
  href: string;
  icon: React.ReactNode;
  label: string;
};

type FooterLink = {
  title: string;
  links: { name: string; href: string; badge?: string }[];
};

/* ================= FOOTER ================= */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks: FooterLink[] = [
    {
      title: "Products",
      links: [
        { name: "Variable Speed Pumps", href: "/products/pumps", badge: "New" },
        { name: "Filtration Systems", href: "/products/filtration" },
        { name: "Air Blowers", href: "/products/air-blowers" },
        { name: "Robotic Cleaners", href: "/products/cleaning", badge: "Popular" },
        { name: "Smart Control Systems", href: "/products/automation" },
        { name: "Heating Solutions", href: "/products/heating" }
      ]
    },
    {
      title: "Solutions",
      links: [
        { name: "Residential Pools", href: "/solutions/residential" },
        { name: "Commercial Pools", href: "/solutions/commercial" },
        { name: "Wellness & Spa", href: "/solutions/wellness" },
        { name: "Olympic Venues", href: "/solutions/olympic" },
        { name: "Water Parks", href: "/solutions/water-parks" },
        { name: "Sustainable Solutions", href: "/solutions/sustainable" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Our Projects", href: "/projects" },
        { name: "Careers", href: "/careers", badge: "Hiring" },
        { name: "News & Media", href: "/news" },
        { name: "Sustainability", href: "/sustainability" },
        { name: "Partners", href: "/partners" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", href: "/contact" },
        { name: "Documentation", href: "/docs" },
        { name: "Installation Guides", href: "/guides" },
        { name: "Warranty", href: "/warranty" },
        { name: "Service Centers", href: "/service" },
        { name: "FAQ", href: "/faq" }
      ]
    }
  ];

  const socialLinks: SocialIconProps[] = [
    { href: "#", icon: <Facebook size={20} />, label: "Facebook" },
    { href: "#", icon: <Twitter size={20} />, label: "Twitter" },
    { href: "#", icon: <Linkedin size={20} />, label: "LinkedIn" },
    { href: "#", icon: <Instagram size={20} />, label: "Instagram" },
    { href: "#", icon: <Youtube size={20} />, label: "YouTube" }
  ];

  const certifications = [
    { icon: <Shield size={16} />, text: "ISO 9001 Certified" },
    { icon: <Award size={16} />, text: "CE Certified" },
    { icon: <Globe size={16} />, text: "Global Export" },
    { icon: <Truck size={16} />, text: "Fast Delivery" }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      {/* Top Section */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Company Logo & Tagline */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center">
                  <span className="text-2xl font-bold">N</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold">
                    Noble<span className="text-cyan-400">Nautica</span>
                  </h2>
                  <p className="text-sm text-gray-400">Engineering Aquatic Excellence</p>
                </div>
              </div>
              
              <p className="text-gray-300 text-sm leading-relaxed">
                Leading provider of premium aquatic infrastructure solutions with 
                over 25 years of innovation and excellence worldwide.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Headquarters</p>
                    <p className="text-sm text-gray-400">9 Hill Lane, Ruislip, HA4 7JJ, UK</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-cyan-400" />
                  <div>
                    <p className="font-medium">+44 20 1234 5678</p>
                    <p className="text-sm text-gray-400">24/7 Support Available</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-cyan-400" />
                  <div>
                    <p className="font-medium">contact@noblenautica.com</p>
                    <p className="text-sm text-gray-400">General Inquiries</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
                <p className="text-sm text-gray-400">
                  Subscribe to our newsletter for the latest innovations and offers
                </p>
              </div>
              
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center"
                >
                  Subscribe
                  <ChevronRight className="ml-2 w-4 h-4" />
                </button>
              </form>
              
              <p className="text-xs text-gray-500">
                By subscribing, you agree to our Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Links Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {footerLinks.map((section, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center">
                {section.title}
                <span className="ml-2 w-2 h-2 bg-cyan-400 rounded-full"></span>
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="flex items-center justify-between text-gray-300 hover:text-white group transition-colors"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">
                        {link.name}
                      </span>
                      {link.badge && (
                        <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded-full">
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm text-gray-400">
                <div className="text-cyan-400">
                  {cert.icon}
                </div>
                <span>{cert.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © {currentYear} NobleNautica. All rights reserved.
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors">
                Cookie Policy
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-white transition-colors">
                Sitemap
              </Link>
              <Link href="/accessibility" className="text-gray-400 hover:text-white transition-colors">
                Accessibility
              </Link>
            </div>

            {/* Global Presence */}
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Globe className="w-4 h-4" />
              <span>Serving 80+ countries worldwide</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Back to Top */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 z-50"
        aria-label="Back to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;