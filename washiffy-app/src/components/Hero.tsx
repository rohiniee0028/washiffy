import { motion } from "framer-motion";
import heroBanner from "@/assets/hero-banner.jpg";
import { Sparkles, Truck, Cog } from "lucide-react";

const uspItems = [
  { icon: Sparkles, label: "Premium Dry Cleaning" },
  { icon: Truck, label: "Free Collection & Delivery" },
  { icon: Cog, label: "Cutting-Edge Machinery" },
];

const Hero = () => {
  return (
    <section className="relative">
      {/* Hero Image */}
      <div className="relative h-[60vh] md:h-[80vh] overflow-hidden">
        <img
          src={heroBanner}
          alt="Professional laundry and dry cleaning service"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="hero-overlay absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center px-4 max-w-3xl"
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-tight mb-4">
              Stain Ke Stress Ko Dikhao Humara Address
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 font-light">
              Premium Laundry & Dry Cleaning at Your Doorstep
            </p>
          </motion.div>
        </div>
      </div>

      {/* USP Strip */}
      <div className="stat-gradient py-6">
        <div className="container mx-auto flex flex-wrap justify-center gap-8 md:gap-16 px-4">
          {uspItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.15 }}
              className="flex items-center gap-3 text-primary-foreground"
            >
              <item.icon size={28} strokeWidth={1.5} />
              <span className="text-sm md:text-base font-medium">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
