import { Phone, MessageCircle, MapPin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-extrabold text-primary-foreground tracking-tight">Washiffy</h3>
            <p className="text-sm leading-relaxed opacity-70">
              Premium Dry Cleaning & Laundry services with free pickup and delivery. Your clothes deserve the best care.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary-foreground">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <a href="#pricing" className="text-sm hover:text-primary transition-colors">Pricing</a>
              <a href="#locate" className="text-sm hover:text-primary transition-colors">Locate Us</a>
              <a href="#faqs" className="text-sm hover:text-primary transition-colors">FAQs</a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary-foreground">Contact Us</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:+919599227152" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                <Phone size={16} /> +91 9599 227 152
              </a>
              <a
                href="https://wa.me/919599227152?text=Hello,%20I%20Want%20To%20Know%20More"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-xs opacity-50">
          © {new Date().getFullYear()} Washiffy. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
