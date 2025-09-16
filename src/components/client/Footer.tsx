import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-gold rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold">JMT</span>
              </div>
              <div>
                <h3 className="font-playfair font-bold text-xl">JMT Dubai</h3>
                <p className="text-sm opacity-80">Car Rentals & Tours</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Experience the best of Dubai with our premium car rental services and exclusive tour packages. 
              Your luxury journey starts here.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-gold transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/cars" className="block text-sm opacity-80 hover:text-gold transition-colors">
                Luxury Cars
              </Link>
              <Link to="/tours" className="block text-sm opacity-80 hover:text-gold transition-colors">
                Dubai Tours
              </Link>
              <Link to="/services" className="block text-sm opacity-80 hover:text-gold transition-colors">
                Our Services
              </Link>
              <Link to="/gallery" className="block text-sm opacity-80 hover:text-gold transition-colors">
                Photo Gallery
              </Link>
              <Link to="/about" className="block text-sm opacity-80 hover:text-gold transition-colors">
                About Us
              </Link>
              <Link to="/contact" className="block text-sm opacity-80 hover:text-gold transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Resources</h4>
            <div className="space-y-2">
              <Link to="/blog" className="block text-sm opacity-80 hover:text-gold transition-colors">
                Travel Blog
              </Link>
              <Link to="/testimonials" className="block text-sm opacity-80 hover:text-gold transition-colors">
                Customer Reviews
              </Link>
              <Link to="/faq" className="block text-sm opacity-80 hover:text-gold transition-colors">
                FAQ
              </Link>
              <Link to="/privacy" className="block text-sm opacity-80 hover:text-gold transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="block text-sm opacity-80 hover:text-gold transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <p className="text-sm opacity-80">
                  Dubai Marina, Dubai<br />
                  United Arab Emirates
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <p className="text-sm opacity-80">+971 50 123 4567</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <p className="text-sm opacity-80">info@jmtdubai.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-sm opacity-60">
            © 2024 JMT Dubai Car Rentals & Tours. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};