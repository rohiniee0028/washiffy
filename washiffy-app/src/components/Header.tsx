import { useState } from "react";
import { Phone, MapPin, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="topbar text-center text-sm py-2 px-4 font-medium tracking-wide">
        Available All 7 Days | 10:30 a.m. - 08:30 p.m.
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b">
        <div className="container mx-auto flex items-center justify-between py-3 px-4">
          {/* Logo */}
          <a href="#" className="text-2xl md:text-3xl font-extrabold tracking-tight text-primary">
            Washiffy
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#pricing" className="text-sm font-semibold text-foreground hover:text-primary transition-colors">
              Pricing
            </a>
            <a href="#locate" className="text-sm font-semibold text-foreground hover:text-primary transition-colors">
              Locate Us
            </a>
            <a
              href="tel:+919599227152"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <Phone size={16} />
              Call Us
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t bg-background"
            >
              <nav className="flex flex-col gap-4 p-4">
                <a
                  href="#pricing"
                  className="text-sm font-semibold text-foreground hover:text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  Pricing
                </a>
                <a
                  href="#locate"
                  className="text-sm font-semibold text-foreground hover:text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  Locate Us
                </a>
                <a
                  href="tel:+919599227152"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground w-fit"
                >
                  <Phone size={16} />
                  Call Us
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
