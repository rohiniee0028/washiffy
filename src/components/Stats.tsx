import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 100000, suffix: "+", label: "Happy Customers", prefix: "" },
  { value: 500000, suffix: "+", label: "Orders Delivered", prefix: "" },
  { value: 83215, suffix: "", label: "Liters Water Saved", prefix: "" },
  { value: 24, suffix: "+", label: "Stores & Growing", prefix: "" },
];

const formatNumber = (n: number) => {
  if (n >= 100000) return `${Math.floor(n / 1000)}K`;
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K`;
  return n.toString();
};

const AnimatedNumber = ({ value, suffix }: { value: number; suffix: string }) => {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCurrent(Math.min(Math.floor(increment * step), value));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-3xl md:text-5xl font-bold text-primary-foreground">
      {formatNumber(current)}{suffix}
    </span>
  );
};

const Stats = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="stat-gradient section-padding">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
        className="container mx-auto"
      >
        <h2 className="text-center text-xs font-bold uppercase tracking-widest text-primary-foreground/70 mb-2">
          Our Success Stories
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center space-y-2">
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              <p className="text-sm text-primary-foreground/80 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Stats;
