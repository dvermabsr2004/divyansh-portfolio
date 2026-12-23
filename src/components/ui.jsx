import { motion } from "framer-motion";
export const Section = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-20 py-16">
    <h2 className="text-3xl mb-8">{title}</h2>{children}
  </section>
);
export const Card = ({ children, className = "" }) => (
  <motion.article whileHover={{ y: -4 }} className={`glass p-6 ${className}`}>{children}</motion.article>
);
