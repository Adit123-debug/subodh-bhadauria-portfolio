import { motion } from "framer-motion";

const stats = [
  {
    value: "20+",
    label: "Years Experience",
  },
  {
    value: "4",
    label: "Awards Won",
  },
  {
    value: "3",
    label: "Industries",
  },
];

export default function Stats() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-24">
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ y: -8 }}
            className="border border-[#D4A843] rounded-2xl p-8 bg-[#16233D]"
          >
            <h3 className="text-5xl font-bold text-[#D4A843]">
              {stat.value}
            </h3>

            <p className="mt-3 text-slate-300">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}