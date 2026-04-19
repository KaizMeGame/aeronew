import { motion } from 'motion/react';
import { useConfig } from '../context/ConfigContext';

export default function Features() {
  const { config } = useConfig();

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {config.features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="group p-8 rounded-[20px] glass transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-lg bg-brand-primary/10 flex items-center justify-center mb-4 text-xl">
              {feature.icon}
            </div>
            <h3 className="text-lg font-bold text-brand-primary mb-2 uppercase tracking-tight">
              {feature.title}
            </h3>
            <p className="text-text-dim leading-relaxed text-sm font-medium">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
