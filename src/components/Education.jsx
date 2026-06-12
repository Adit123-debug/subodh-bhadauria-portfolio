import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-28">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-center text-5xl md:text-6xl font-bold text-[#D4A843] mb-4">
          Education
        </h2>

        <p className="text-center text-slate-400 mb-16">
          Academic foundation supporting a successful professional journey.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">

        <motion.div
          whileHover={{ y: -8 }}
          className="
            bg-[#16233D]
            border border-[#D4A843]/30
            rounded-3xl
            p-8
          "
        >
          <GraduationCap
            size={50}
            className="text-[#D4A843] mb-6"
          />

          <h3 className="text-2xl font-bold mb-4">
            Higher Secondary
          </h3>

          <p className="text-slate-400">
            Bhopal Board
          </p>

          <p className="mt-3">
            Academic Year: 2001 - 2002
          </p>

          <span className="inline-block mt-5 px-4 py-2 rounded-full bg-[#D4A843]/10 text-[#D4A843]">
            Higher Second Class
          </span>
        </motion.div>

        <motion.div
          whileHover={{ y: -8 }}
          className="
            bg-[#16233D]
            border border-[#D4A843]/30
            rounded-3xl
            p-8
          "
        >
          <GraduationCap
            size={50}
            className="text-[#D4A843] mb-6"
          />

          <h3 className="text-2xl font-bold mb-4">
            High School
          </h3>

          <p className="text-slate-400">
            CBSE Board
          </p>

          <p className="mt-3">
            Academic Year: 1999 - 2000
          </p>

          <span className="inline-block mt-5 px-4 py-2 rounded-full bg-[#D4A843]/10 text-[#D4A843]">
            First Class
          </span>
        </motion.div>

      </div>
    </section>
  );
}
