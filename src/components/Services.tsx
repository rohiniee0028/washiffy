import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import serviceImg from "@/assets/service-convenience.jpg";
import sustainImg from "@/assets/sustainability.jpg";
import { CalendarCheck, Truck, ShieldCheck, Leaf, Droplets, Zap } from "lucide-react";

const useAnimateOnView = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return { ref, isInView };
};

const ServiceSection = ({
  tag,
  title,
  description,
  image,
  imageAlt,
  reverse,
  features,
}: {
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
  features?: { icon: React.ElementType; label: string }[];
}) => {
  const { ref, isInView } = useAnimateOnView();

  return (
    <section ref={ref} className="section-padding">
      <div
        className={`container mx-auto flex flex-col ${
          reverse ? "lg:flex-row-reverse" : "lg:flex-row"
        } items-center gap-12`}
      >
        <motion.div
          initial={{ opacity: 0, x: reverse ? 50 : -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex-1"
        >
          <img
            src={image}
            alt={imageAlt}
            className="rounded-2xl shadow-xl w-full object-cover max-h-[400px]"
            loading="lazy"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: reverse ? -50 : 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-1 space-y-5"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary">{tag}</span>
          <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground leading-tight">{title}</h2>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
          {features && (
            <div className="grid grid-cols-2 gap-4 pt-2">
              {features.map((f) => (
                <div key={f.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                    <f.icon size={20} className="text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{f.label}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <>
      <ServiceSection
        tag="Freedom From Stains"
        title="A Service Designed For You"
        description="Never worry about staining your favorite shirt. We offer laundry, dry cleaning and ironing at a schedule that fits your lifestyle."
        image={serviceImg}
        imageAlt="Convenient laundry service on your phone"
        features={[
          { icon: CalendarCheck, label: "Schedule Pickup" },
          { icon: Truck, label: "Free Doorstep Delivery" },
        ]}
      />
      <div className="section-gradient">
        <ServiceSection
          tag="Go Green, Live Clean"
          title="A Safer, Skin-friendly Choice"
          description="Our skin-friendly green chemicals are designed exclusively to ensure a gentle and effective clean for your garments without compromising your skin's well-being."
          image={sustainImg}
          imageAlt="Eco-friendly sustainable cleaning"
          reverse
          features={[
            { icon: ShieldCheck, label: "Skin-friendly" },
            { icon: Leaf, label: "Green Chemicals" },
            { icon: Droplets, label: "Water Smart" },
            { icon: Zap, label: "Energy Efficient" },
          ]}
        />
      </div>
    </>
  );
};

export default Services;
