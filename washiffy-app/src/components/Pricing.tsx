import { motion } from "framer-motion";

const pricingItems = [
  { name: "Men - Shirt", price: 135 },
  { name: "Men - T Shirt", price: 135 },
  { name: "Men - Trouser/Pants", price: 145 },
  { name: "Mens - Jeans", price: 145 },
  { name: "Men - Undershirt", price: 40 },
  { name: "Men - Pyjama", price: 105 },
  { name: "Men - Shorts", price: 85 },
  { name: "Men - Under Wear", price: 40 },
  { name: "Men - Kurta Plain", price: 145 },
  { name: "Men - Coat", price: 345 },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Our <span className="text-primary">Pricing</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Affordable rates for all your laundry &amp; dry cleaning needs
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {pricingItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-xl border bg-card p-4 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-full aspect-square rounded-lg bg-muted/50 mb-3 flex items-center justify-center">
                <span className="text-4xl">👔</span>
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1 leading-tight">
                {item.name}
              </h3>
              <p className="text-primary font-bold text-lg">
                Rs. {item.price.toFixed(2)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
