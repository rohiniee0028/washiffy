import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin } from "lucide-react";

const locations = {
  Delhi: [
    "Ashok Vihar", "Rajouri Garden", "Dwarka", "Okhla", "Dwarka Sector 11",
    "Janakpuri", "Rohini Sec 9", "Mayur Vihar", "Patel Nagar", "Preet Vihar",
    "Arjun Nagar (Safdarjung)", "Malviya Nagar",
  ],
  Noida: ["Sector 137", "Sector 75", "Sector 104", "Gaur City", "Greater Noida"],
  Gurgaon: ["Central Arcade", "Rodeo Drive", "Golf Course Road", "Sector 63", "Sector 90"],
  Ghaziabad: ["Indirapuram"],
  Faridabad: ["Sector 88"],
};

const StoreLocations = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="locate" ref={ref} className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Find Us Near You</span>
          <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mt-2">
            24+ Washiffy Stores Across
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {Object.entries(locations).map(([city, areas]) => (
            <div key={city} className="bg-card border rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={20} className="text-primary" />
                <h3 className="font-bold text-lg text-foreground">{city}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {areas.map((area) => (
                  <span
                    key={area}
                    className="text-xs bg-accent text-accent-foreground px-3 py-1.5 rounded-full font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StoreLocations;
