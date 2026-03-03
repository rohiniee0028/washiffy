import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What services does Ironout provide?",
    a: "We offer premium dry cleaning and laundry services, including free collection and delivery. Our cutting-edge machinery ensures your clothes are cleaned to perfection.",
  },
  {
    q: "How do I schedule a pickup?",
    a: "You can book online through our mobile app, WhatsApp, or give us a call. We'll pick up your laundry between 9 AM and 8 PM.",
  },
  {
    q: "What's the turnaround time for my laundry?",
    a: "We pick up, clean, and deliver your laundry right back to your doorstep within 47 hours.",
  },
  {
    q: "Are Ironout's cleaning methods eco-friendly?",
    a: "Absolutely! We use green chemicals and advanced machinery to ensure your clothes are professionally cleaned while also being kind to the environment.",
  },
  {
    q: "Is there a minimum order amount?",
    a: "We have a nominal delivery fee of ₹99, but our range of attractive offers include free pickup services! No strict minimum order required.",
  },
  {
    q: "Do you iron and fold the clothes?",
    a: "Yes! Not only do we clean your clothes, but we also iron them and match your socks for you.",
  },
];

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faqs" ref={ref} className="section-padding section-gradient">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Got Questions?</span>
          <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mt-2">FAQs</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-card rounded-xl border px-6 shadow-sm"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground text-sm md:text-base hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
